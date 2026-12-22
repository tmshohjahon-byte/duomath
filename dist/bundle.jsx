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
  GREEN: '#2563eb',
  GREEN_DARK: '#1d4ed8',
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
// Module: src/data/trophyCatalog.js
// ==========================================
// Automatic 25 Uzbek Trophy Tiers (unlocked automatically by Gems), Avatars & Competition Constants

const DEFAULT_AVATARS = ['🦊', '🦁', '🦉', '🐼', '🐨', '🐯', '🚀', '⭐', '🧠', '⚡', '🧙', '🦅', '👑', '🌌'];

const TROPHY_TIERS = {
  mis: {
    key: 'mis',
    label: "Copper Cups",
    badgeBg: 'bg-orange-50 border-orange-300 text-orange-800',
    cardAccent: 'border-orange-200 hover:border-orange-400',
    glow: 'from-orange-100 to-amber-50',
    primary: '#c87533',
    secondary: '#9c4f19',
    highlight: '#f7b983'
  },
  bronza: {
    key: 'bronza',
    label: "Bronze Cups",
    badgeBg: 'bg-amber-100 border-amber-400 text-amber-900',
    cardAccent: 'border-amber-200 hover:border-amber-400',
    glow: 'from-amber-100 to-orange-50',
    primary: '#b4692c',
    secondary: '#783f12',
    highlight: '#e6a56b'
  },
  kumush: {
    key: 'kumush',
    label: "Silver Cups",
    badgeBg: 'bg-slate-100 border-slate-400 text-slate-800',
    cardAccent: 'border-slate-300 hover:border-slate-500',
    glow: 'from-slate-100 to-gray-50',
    primary: '#94a3b8',
    secondary: '#475569',
    highlight: '#f1f5f9'
  },
  oltin: {
    key: 'oltin',
    label: "Gold Cups",
    badgeBg: 'bg-yellow-100 border-yellow-400 text-yellow-900',
    cardAccent: 'border-yellow-300 hover:border-yellow-500',
    glow: 'from-yellow-100 to-amber-50',
    primary: '#f59e0b',
    secondary: '#b45309',
    highlight: '#fef08a'
  },
  yoqut: {
    key: 'yoqut',
    label: "Ruby Cups",
    badgeBg: 'bg-rose-100 border-rose-400 text-rose-900',
    cardAccent: 'border-rose-200 hover:border-rose-400',
    glow: 'from-rose-100 to-red-50',
    primary: '#e11d48',
    secondary: '#881337',
    highlight: '#fda4af'
  },
  zumrad: {
    key: 'zumrad',
    label: "Emerald Cups",
    badgeBg: 'bg-blue-100 border-blue-400 text-blue-900',
    cardAccent: 'border-blue-200 hover:border-blue-400',
    glow: 'from-blue-100 to-blue-50',
    primary: '#0ea5e9',
    secondary: '#1e40af',
    highlight: '#bfdbfe'
  },
  feruza: {
    key: 'feruza',
    label: "Feruza Cup",
    badgeBg: 'bg-cyan-100 border-cyan-400 text-cyan-900',
    cardAccent: 'border-cyan-200 hover:border-cyan-400',
    glow: 'from-cyan-100 to-sky-50',
    primary: '#06b6d4',
    secondary: '#155e75',
    highlight: '#a5f3fc'
  },
  olmos: {
    key: 'olmos',
    label: "Diamond Cups",
    badgeBg: 'bg-sky-100 border-sky-400 text-sky-900',
    cardAccent: 'border-sky-300 hover:border-sky-500',
    glow: 'from-sky-100 to-indigo-50',
    primary: '#0ea5e9',
    secondary: '#1e40af',
    highlight: '#bae6fd'
  },
  afsona: {
    key: 'afsona',
    label: "Legendary Trophies",
    badgeBg: 'bg-purple-100 border-purple-400 text-purple-900',
    cardAccent: 'border-purple-300 hover:border-purple-500',
    glow: 'from-purple-100 via-fuchsia-50 to-amber-50',
    primary: '#9333ea',
    secondary: '#581c87',
    highlight: '#f5d0fe'
  }
};

const TROPHIES_CATALOG = [
  // 1. Mis Darajasi (4 ta)
  {
    id: 'mis_boshlangich',
    rankIndex: 1,
    name: 'Oddiy Mis kubogi',
    tierKey: 'mis',
    shape: 'cup',
    emoji: '🥉',
    requiredGems: 60,
    desc: "60 💎 The first copper trophy that is automatically awarded when collecting diamonds"
  },
  {
    id: 'mis_sayqal',
    rankIndex: 2,
    name: 'Sayqallangan Mis',
    tierKey: 'mis',
    shape: 'star',
    emoji: '🪙',
    requiredGems: 140,
    desc: "A shiny badge of diligence"
  },
  {
    id: 'mis_qalqon',
    rankIndex: 3,
    name: 'Mis Qalqon kubogi',
    tierKey: 'mis',
    shape: 'shield',
    emoji: '🛡️',
    requiredGems: 240,
    desc: "A shield for the student who is not afraid of difficult examples"
  },
  {
    id: 'mis_usta',
    rankIndex: 4,
    name: "Large Copper Cup",
    tierKey: 'mis',
    shape: 'chalice',
    emoji: '🏺',
    requiredGems: 360,
    desc: "A symbol of perseverance and patience in mathematics"
  },

  // 2. Bronza Darajasi (4 ta)
  {
    id: 'bronza_kichik',
    rankIndex: 5,
    name: "Small Bronze Cup",
    tierKey: 'bronza',
    shape: 'cup',
    emoji: '🥉',
    requiredGems: 500,
    desc: "The first bronze achievement of the owner of solid algebra foundation"
  },
  {
    id: 'bronza_jangchi',
    rankIndex: 6,
    name: "Enthusiastic Bronze",
    tierKey: 'bronza',
    shape: 'shield',
    emoji: '⚔️',
    requiredGems: 700,
    desc: "Badge of an active student who exercises regularly every day"
  },
  {
    id: 'bronza_yulduz',
    rankIndex: 7,
    name: 'Bronza Yulduzi',
    tierKey: 'bronza',
    shape: 'star',
    emoji: '🌟',
    requiredGems: 950,
    desc: "A bright badge that stands out among classmates"
  },
  {
    id: 'bronza_oliy',
    rankIndex: 8,
    name: 'Usta Bronza kubogi',
    tierKey: 'bronza',
    shape: 'crown',
    emoji: '🏅',
    requiredGems: 1250,
    desc: "A bronze trophy for the master who conquered the main subjects"
  },

  // 3. Kumush Darajasi (4 ta — asosiy Kumush kubok = 2,000 💎)
  {
    id: 'kumush_yulduz',
    rankIndex: 9,
    name: 'Kumush Yulduz kubogi',
    tierKey: 'kumush',
    shape: 'star',
    emoji: '🥈',
    requiredGems: 1600,
    desc: "A scholar mark that has risen to the silver level"
  },
  {
    id: 'kumush_asosiy',
    rankIndex: 10,
    name: "Shiny Silver Cup",
    tierKey: 'kumush',
    shape: 'cup',
    emoji: '🥈',
    requiredGems: 2000,
    desc: "2,000 💎 Diamonds, the famous Silver Cup!"
  },
  {
    id: 'kumush_qadah',
    rankIndex: 11,
    name: 'Kumush Qadah',
    tierKey: 'kumush',
    shape: 'chalice',
    emoji: '🍸',
    requiredGems: 2500,
    desc: "A symbol of high accuracy and quick thinking skills"
  },
  {
    id: 'kumush_oliy',
    rankIndex: 12,
    name: 'Oliy Kumush kubogi',
    tierKey: 'kumush',
    shape: 'crown',
    emoji: '🩶',
    requiredGems: 3100,
    desc: "Badge of a student who joined the ranks of class leaders"
  },

  // 4. Oltin Darajasi (4 ta)
  {
    id: 'oltin_kichik',
    rankIndex: 13,
    name: "Small Gold Cup",
    tierKey: 'oltin',
    shape: 'cup',
    emoji: '🥇',
    requiredGems: 3800,
    desc: "The first royal step to the gold level"
  },
  {
    id: 'oltin_toj',
    rankIndex: 14,
    name: 'Sof Oltin toji',
    tierKey: 'oltin',
    shape: 'crown',
    emoji: '👑',
    requiredGems: 4800,
    desc: "The pure gold crown of the field of mathematics"
  },
  {
    id: 'oltin_zafar',
    rankIndex: 15,
    name: 'Zafarli Oltin kubogi',
    tierKey: 'oltin',
    shape: 'shield',
    emoji: '🏆',
    requiredGems: 6000,
    desc: "The symbol of the winner who showed a high result in all chapters"
  },
  {
    id: 'oltin_buyuk',
    rankIndex: 16,
    name: 'Buyuk Oltin qadahi',
    tierKey: 'oltin',
    shape: 'chalice',
    emoji: '✨',
    requiredGems: 7500,
    desc: "The highest trophy that shines among the strongest students"
  },

  // 5. Yoqut va Zumrad Darajasi (4 ta)
  {
    id: 'yoqut_nishon',
    rankIndex: 17,
    name: 'Qizil Yoqut kubogi',
    tierKey: 'yoqut',
    shape: 'diamond',
    emoji: '♦️',
    requiredGems: 9200,
    desc: "A symbol of fiery desire and inexhaustible perseverance"
  },
  {
    id: 'yoqut_shohona',
    rankIndex: 18,
    name: 'Shohona Yoqut qadahi',
    tierKey: 'yoqut',
    shape: 'chalice',
    emoji: '❤️‍🔥',
    requiredGems: 11500,
    desc: "A unique trophy for the champion of weekly and monthly competitions"
  },
  {
    id: 'zumrad_yulduz',
    rankIndex: 19,
    name: 'Yashil Zumrad kubogi',
    tierKey: 'zumrad',
    shape: 'star',
    emoji: '❇️',
    requiredGems: 14000,
    desc: "A true gem of knowledge and a badge of wisdom"
  },
  {
    id: 'zumrad_ziyo',
    rankIndex: 20,
    name: 'Ziyoli Zumrad qadahi',
    tierKey: 'zumrad',
    shape: 'cup',
    emoji: '💚',
    requiredGems: 17000,
    desc: "Algebra and SAT problems expert title"
  },

  // 6. Feruza, Olmos va Afsonaviy Daraja (5 ta)
  {
    id: 'feruza_osmon',
    rankIndex: 21,
    name: 'Moviy Feruza kubogi',
    tierKey: 'feruza',
    shape: 'shield',
    emoji: '💠',
    requiredGems: 20500,
    desc: "A special cup for the owners of deep thought and clear logic"
  },
  {
    id: 'olmos_tiniq',
    rankIndex: 22,
    name: 'Tiniq Olmos kubogi',
    tierKey: 'olmos',
    shape: 'diamond',
    emoji: '💎',
    requiredGems: 25000,
    desc: "A symbol of perfect clarity and brilliant intelligence"
  },
  {
    id: 'olmos_xorazmiy',
    rankIndex: 23,
    name: 'Al-Xorazmiy Kubogi',
    tierKey: 'olmos',
    shape: 'crown',
    emoji: '📜',
    requiredGems: 32000,
    desc: "The highest award named after the founder of algebra"
  },
  {
    id: 'afsona_toj',
    rankIndex: 24,
    name: 'Cheksizlik Oltin Toji',
    tierKey: 'afsona',
    shape: 'crown',
    emoji: '🔱',
    requiredGems: 42000,
    desc: "The brightest record mark in the history of DuoMath"
  },
  {
    id: 'afsona_mutlaq',
    rankIndex: 25,
    name: 'Matematika Afsonasi Kubogi',
    tierKey: 'afsona',
    shape: 'chalice',
    emoji: '🌠',
    requiredGems: 55000,
    desc: "The ultimate, unique and absolute champions trophy!"
  }
];

const COMPETITION_PRIZES = {
  weekly: [
    { rank: 1, medal: '🥇', gems: 60, hearts: 0, label: '+60 💎' },
    { rank: 2, medal: '🥈', gems: 40, hearts: 0, label: '+40 💎' },
    { rank: 3, medal: '🥉', gems: 20, hearts: 0, label: '+20 💎' },
    { rank: 4, medal: '💖', gems: 0, hearts: 20, label: '+20 ❤️' },
    { rank: 5, medal: '💖', gems: 0, hearts: 20, label: '+20 ❤️' }
  ],
  monthly: [
    { rank: 1, medal: '🥇', gems: 200, hearts: 0, label: '+200 💎' },
    { rank: 2, medal: '🥈', gems: 140, hearts: 0, label: '+140 💎' },
    { rank: 3, medal: '🥉', gems: 100, hearts: 0, label: '+100 💎' },
    { rank: 4, medal: '🏅', gems: 60, hearts: 0, label: '+60 💎' },
    { rank: 5, medal: '🏅', gems: 60, hearts: 0, label: '+60 💎' }
  ]
};

function findTrophyById(trophyId) {
  if (!trophyId) return null;
  return TROPHIES_CATALOG.find(t => t.id === trophyId) || null;
}

// Automatically compute the highest unlocked Trophy Rank from accumulated gems (NO buying needed)
function getCurrentTrophyForGems(gems = 0) {
  const g = Math.max(0, Number(gems || 0));
  let best = null;
  for (const t of TROPHIES_CATALOG) {
    if (g >= t.requiredGems) {
      best = t;
    } else {
      break;
    }
  }
  return best;
}

function getNextTrophyForGems(gems = 0) {
  const g = Math.max(0, Number(gems || 0));
  return TROPHIES_CATALOG.find(t => g < t.requiredGems) || null;
}

function getUnlockedTrophiesCount(gems = 0) {
  const g = Math.max(0, Number(gems || 0));
  return TROPHIES_CATALOG.filter(t => g >= t.requiredGems).length;
}

// O'zbekiston vaqti (UTC+5, yozgi/qishki vaqt o'zgarmaydi) bo'yicha hafta va oy hisoblagichlari
const UZ_OFFSET_MS = 5 * 60 * 60 * 1000;

function getTashkentDateParts(nowMs = Date.now()) {
  const uz = new Date(nowMs + UZ_OFFSET_MS);
  const year = uz.getUTCFullYear();
  const month = uz.getUTCMonth();
  const date = uz.getUTCDate();
  const dayOfWeek = uz.getUTCDay();

  const isoDate = new Date(Date.UTC(year, month, date));
  const isoDay = dayOfWeek === 0 ? 7 : dayOfWeek;
  isoDate.setUTCDate(isoDate.getUTCDate() + 4 - isoDay);
  const isoYear = isoDate.getUTCFullYear();
  const yearStart = new Date(Date.UTC(isoYear, 0, 1));
  const weekNo = Math.ceil((((isoDate - yearStart) / 86400000) + 1) / 7);

  const isoDateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;
  const weekKey = `${isoYear}-W${String(weekNo).padStart(2, '0')}`;
  const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`;

  return { year, month, date, dayOfWeek, isoDay, isoDateStr, weekKey, monthKey, uzMs: nowMs + UZ_OFFSET_MS };
}

function formatCountdownMs(ms) {
  const safe = Math.max(0, ms);
  const totalMinutes = Math.floor(safe / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const mins = totalMinutes % 60;
  if (days > 0) return `${days} day ${hours} hour`;
  if (hours > 0) return `${hours} hour ${mins} minute`;
  return `${Math.max(1, mins)} minute`;
}

function getCompetitionCountdowns(nowMs = Date.now()) {
  const { year, month, date, isoDay, uzMs } = getTashkentDateParts(nowMs);
  const daysUntilNextMonday = 8 - isoDay;
  const nextMondayUzMs = Date.UTC(year, month, date + daysUntilNextMonday, 0, 0, 0);
  const nextMonthUzMs = Date.UTC(year, month + 1, 1, 0, 0, 0);

  return {
    weeklyRemaining: formatCountdownMs(nextMondayUzMs - uzMs),
    monthlyRemaining: formatCountdownMs(nextMonthUzMs - uzMs)
  };
}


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

  // Urgent warning alarm for unresolved Review mistakes
  playWarningAlarm() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const beeps = [
      { freq: 880, offset: 0, dur: 0.14 },
      { freq: 620, offset: 0.17, dur: 0.14 },
      { freq: 880, offset: 0.34, dur: 0.18 }
    ];
    beeps.forEach(({ freq, offset, dur }) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, now + offset);
      gain.gain.setValueAtTime(0.08, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.02);
    });
  }

  // Purchase / coin chime
  playPurchase() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [659.25, 987.77, 1318.51];
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      gain.gain.setValueAtTime(0.16, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.25);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.28);
    });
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
// Cloud Backend Service (Supabase Auth + PostgreSQL) — Shared Real-Time Student Database

let supabaseClientCache = null;
let cloudSchemaUpdatePending = false;

// Mehmon (akkauntsiz) rejim: profil shu brauzerda saqlanadi.
const GUEST_SESSION_KEY = 'duomath:guest-session';
const guestProfileKey = (id) => `duomath:guest-profile:${id}`;

function readStoredJson(key) {
  try {
    const raw = typeof localStorage === 'undefined' ? null : localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

function writeStoredJson(key, value) {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error("Save failed:", err);
  }
}

function isGuestProfileId(id) {
  return String(id || '').startsWith('guest-');
}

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
  return getTashkentDateParts().isoDateStr;
}

function getYesterdayISODate() {
  return getTashkentDateParts(Date.now() - 86400000).isoDateStr;
}

function computeClientStreak(lastActiveDate, currentStreak) {
  const today = getTodayISODate();
  const yesterday = getYesterdayISODate();
  if (!lastActiveDate) return Math.max(1, Number(currentStreak || 1));
  if (lastActiveDate >= today) return Math.max(1, Number(currentStreak || 1));
  if (lastActiveDate === yesterday) return Math.max(1, Number(currentStreak || 0)) + 1;
  return 1;
}

function normalizeProfile(raw, emailFallback = '') {
  if (!raw) return null;
  const baseXp = Number(raw.xp ?? 0);
  const gems = Number(raw.gems ?? 50);
  const autoTrophy = getCurrentTrophyForGems(gems);

  return {
    id: raw.id,
    name: raw.name || "A student",
    email: emailFallback || raw.email || '',
    avatar: raw.avatar || '🦊',
    xp: baseXp,
    weeklyXp: Number(raw.weekly_xp ?? raw.weeklyXp ?? baseXp),
    monthlyXp: Number(raw.monthly_xp ?? raw.monthlyXp ?? baseXp),
    gems,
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
      : [],
    activeTrophy: autoTrophy?.id || raw.active_trophy || null,
    pendingRewards: Array.isArray(raw.pending_rewards)
      ? raw.pending_rewards
      : Array.isArray(raw.pendingRewards)
      ? raw.pendingRewards
      : []
  };
}

function toDbFields(patch) {
  const db = {};
  if (patch.name !== undefined) db.name = patch.name;
  if (patch.avatar !== undefined) db.avatar = patch.avatar;
  if (patch.xp !== undefined) db.xp = Math.max(0, Number(patch.xp));
  if (patch.gems !== undefined) db.gems = Math.max(0, Number(patch.gems));
  if (patch.hearts !== undefined) db.hearts = Math.min(999, Math.max(0, Number(patch.hearts)));
  if (patch.streak !== undefined) db.streak = Math.max(0, Number(patch.streak));
  if (patch.lastActiveDate !== undefined) db.last_active_date = patch.lastActiveDate;
  if (patch.unlockedLessons !== undefined) db.unlocked_lessons = patch.unlockedLessons;
  if (patch.completedLessons !== undefined) db.completed_lessons = patch.completedLessons;
  if (patch.recentQuestions !== undefined) db.recent_questions = patch.recentQuestions;
  if (patch.mistakesBank !== undefined) db.mistakes_bank = patch.mistakesBank;
  return db;
}

const AUTH_TIMEOUT_MS = 15000;

function withTimeout(promise, ms = AUTH_TIMEOUT_MS, message = "The server did not respond (timed out). Check the internet and try again.") {
  let timerId = null;
  const timeoutPromise = new Promise((_, reject) => {
    timerId = setTimeout(() => reject(new Error(message)), ms);
  });
  return Promise.race([promise, timeoutPromise]).finally(() => {
    if (timerId) clearTimeout(timerId);
  });
}

function isMissingSchemaObjectError(err) {
  const code = String(err?.code || '').toUpperCase();
  const msg = String(err?.message || '').toLowerCase();
  return (
    code === 'PGRST202' ||
    code === 'PGRST204' ||
    code === 'PGRST205' ||
    code === '42703' ||
    code === '42883' ||
    code === '42P01' ||
    msg.includes('could not find the function') ||
    msg.includes('could not find') ||
    msg.includes('does not exist')
  );
}

function translateAuthError(err) {
  const status = Number(err?.status || err?.statusCode || 0);
  const code = String(err?.code || '').toLowerCase();
  const msg = String(err?.message || err || '');
  const lower = msg.toLowerCase();

  if (
    status === 429 ||
    code.includes('rate_limit') ||
    lower.includes('rate limit') ||
    lower.includes('too many requests') ||
    lower.includes('for security purposes') ||
    lower.includes('only request this after')
  ) {
    if (code.includes('email') || lower.includes('email rate limit')) {
      return "The email limit is temporarily full (limit of 2 emails per hour). If the admin disables 'Confirm email' in Supabase, everyone can login without restrictions!";
    }
    const secMatch = lower.match(/after\s+(\d+)\s+second/);
    if (secMatch) {
      return `Too many attempts (429). please ${secMatch[1]}  seconds and try again.`;
    }
    return "Too many attempts (429). Please wait 1 minute and try again.";
  }

  if (
    lower.includes('failed to fetch') ||
    lower.includes('networkerror') ||
    lower.includes('network request failed') ||
    lower.includes('load failed') ||
    lower.includes("time is up") ||
    lower.includes('timeout') ||
    lower.includes('timed out') ||
    err?.name === 'AbortError'
  ) {
    return "The Internet connection is lost or the server could not be connected. Check the connection and try again.";
  }

  if (lower.includes('invalid login credentials') || code === 'invalid_credentials') {
    return "Invalid Gmail or password.";
  }
  if (lower.includes('email not confirmed') || code === 'email_not_confirmed') {
    return "Your Gmail address has not been verified yet. Check your mail or let admin enable/disable verification.";
  }
  if (
    lower.includes('already registered') ||
    lower.includes('user already exists') ||
    code === 'user_already_exists' ||
    code === 'email_exists'
  ) {
    return "This Gmail address is already registered. Sign in from the 'Login' section.";
  }
  if (lower.includes('password should be at least') || code === 'weak_password') {
    return "Password must be at least 6 characters long.";
  }
  if (
    code === 'email_address_invalid' ||
    code === 'email_address_not_authorized' ||
    lower.includes('unable to validate email') ||
    lower.includes('invalid email') ||
    /email\s+address.*invalid/i.test(msg)
  ) {
    return "This Gmail address was not accepted by the system (test/fake or error address). Enter your real working Gmail address!";
  }
  if (lower.includes('signup is disabled') || code === 'signup_disabled') {
    return "New registrations are currently temporarily disabled.";
  }
  if (code === 'validation_failed') {
    return "The input data format is incorrect. Check your Gmail and password.";
  }
  return "A system error has occurred. Please try again later.";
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

function requireCloudClient() {
  const client = getSupabaseClient();
  if (!client) {
    throw new Error("Cloud base (Supabase) is not configured. Admin must connect SUPABASE_URL and SUPABASE_ANON_KEY.");
  }
  return client;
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
    (user.email ? user.email.split('@')[0] : "A student");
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
    cloudSchemaUpdatePending = rpcRow.weekly_xp === undefined || rpcRow.pending_rewards === undefined;
    return normalizeProfile(rpcRow, user.email || '');
  }

  const row = await ensureSupabaseProfileRow(client, user);
  cloudSchemaUpdatePending = row.weekly_xp === undefined || row.pending_rewards === undefined;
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

function buildGuestProfile({ name = '', avatar = '🦊' } = {}) {
  const id = `guest-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const cleanName = String(name || '').trim();
  return {
    id,
    name: cleanName || "Guest reader",
    email: '',
    avatar: avatar || '🦊',
    xp: 0,
    weeklyXp: 0,
    monthlyXp: 0,
    gems: 50,
    hearts: 5,
    streak: 1,
    lastActiveDate: getTodayISODate(),
    unlockedLessons: ['1-1'],
    completedLessons: [],
    recentQuestions: {},
    mistakesBank: [],
    activeTrophy: getCurrentTrophyForGems(50)?.id || null,
    pendingRewards: [],
    isGuest: true
  };
}

function applyGuestStreak(profile) {
  if (!profile) return profile;
  const today = getTodayISODate();
  if (profile.lastActiveDate === today) return profile;
  const next = {
    ...profile,
    streak: computeClientStreak(profile.lastActiveDate, profile.streak),
    lastActiveDate: today
  };
  writeStoredJson(guestProfileKey(next.id), next);
  return next;
}

const BackendService = {
  isCloudConfigured() {
    return Boolean(getSupabaseClient());
  },

  isGuest(profile) {
    return Boolean(profile?.isGuest) || isGuestProfileId(profile?.id);
  },

  // Akkauntsiz boshlash: barcha natijalar shu brauzerda saqlanadi.
  createGuestProfile(options) {
    const profile = buildGuestProfile(options || {});
    writeStoredJson(guestProfileKey(profile.id), profile);
    writeStoredJson(GUEST_SESSION_KEY, { id: profile.id });
    return profile;
  },

  loadGuestProfile() {
    const session = readStoredJson(GUEST_SESSION_KEY);
    if (!session?.id) return null;
    const profile = readStoredJson(guestProfileKey(session.id));
    if (!profile || !profile.id) return null;
    return applyGuestStreak({ ...profile, isGuest: true });
  },

  isSchemaUpdatePending() {
    return Boolean(getSupabaseClient()) && cloudSchemaUpdatePending;
  },

  async getCurrentSessionProfile() {
    const guest = this.loadGuestProfile();
    if (guest) return guest;

    const client = getSupabaseClient();
    if (!client) return null;
    const { data: { session }, error } = await withTimeout(client.auth.getSession());
    if (error || !session?.user) return null;
    return await withTimeout(syncSupabaseDailyStreak(client, session.user));
  },

  async refreshActiveProfile(currentProfile) {
    if (!currentProfile?.id) return currentProfile;
    const updated = await this.getCurrentSessionProfile();
    return updated || currentProfile;
  },

  async register({ name, email, password, avatar = '🦊' }) {
    const cleanName = String(name || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();

    if (cleanName.length < 2) {
      throw new Error("The name must contain at least 2 letters.");
    }
    if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      throw new Error("Please enter a valid Gmail/email address.");
    }
    if (!password || password.length < 6) {
      throw new Error("Password must be at least 6 characters long.");
    }

    const client = requireCloudClient();
    let signUpRes;
    try {
      signUpRes = await withTimeout(
        client.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            emailRedirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
            data: { name: cleanName, avatar }
          }
        })
      );
    } catch (networkOrTimeoutErr) {
      throw new Error(translateAuthError(networkOrTimeoutErr));
    }

    const { data, error } = signUpRes || {};
    if (error) throw new Error(translateAuthError(error));
    if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      throw new Error("This Gmail address is already registered.");
    }
    if (!data?.session || !data?.user) {
      return { needsEmailConfirmation: true, email: cleanEmail, profile: null };
    }

    try {
      await withTimeout(ensureSupabaseProfileRow(client, data.user, { name: cleanName, avatar }));
      const profile = await withTimeout(syncSupabaseDailyStreak(client, data.user));
      return { needsEmailConfirmation: false, profile };
    } catch (profileErr) {
      throw new Error(translateAuthError(profileErr));
    }
  },

  async login({ email, password }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      throw new Error("Enter your Gmail address.");
    }
    if (!password) {
      throw new Error("Enter the password.");
    }

    const client = requireCloudClient();
    let signInRes;
    try {
      signInRes = await withTimeout(
        client.auth.signInWithPassword({ email: cleanEmail, password })
      );
    } catch (networkOrTimeoutErr) {
      throw new Error(translateAuthError(networkOrTimeoutErr));
    }

    const { data, error } = signInRes || {};
    if (error) throw new Error(translateAuthError(error));
    if (!data?.user) throw new Error("There was an error logging in.");

    try {
      return await withTimeout(syncSupabaseDailyStreak(client, data.user));
    } catch (profileErr) {
      throw new Error(translateAuthError(profileErr));
    }
  },

  async logout() {
    try {
      if (typeof localStorage !== 'undefined') localStorage.removeItem(GUEST_SESSION_KEY);
    } catch (err) {
      console.error("Guest session failed to clear:", err);
    }
    const client = getSupabaseClient();
    if (!client) return;
    try {
      await withTimeout(client.auth.signOut(), 8000);
    } catch (err) {
      console.warn('Supabase signOut warning:', err);
    }
  },

  async updateProfile(profileId, patch) {
    if (!profileId) return null;

    if (isGuestProfileId(profileId)) {
      const current = readStoredJson(guestProfileKey(profileId)) || buildGuestProfile();
      const next = { ...current, ...patch, id: profileId, isGuest: true };
      writeStoredJson(guestProfileKey(profileId), next);
      return next;
    }

    const client = getSupabaseClient();
    if (!client) return null;

    const { data: { session } } = await client.auth.getSession();
    const authUserId = session?.user?.id;
    if (!authUserId || authUserId !== profileId) {
      console.warn('Blocked profile update: session mismatch');
      return null;
    }

    const { data, error } = await client
      .from('profiles')
      .update(toDbFields(patch))
      .eq('id', authUserId)
      .select('*')
      .single();
    if (error) {
      console.error('Supabase profile update failed:', error);
      return null;
    }
    return normalizeProfile(data);
  },

  async updateAvatar(currentProfile, avatar) {
    if (!currentProfile?.id || !DEFAULT_AVATARS.includes(avatar)) return currentProfile;
    const updated = await this.updateProfile(currentProfile.id, { avatar });
    return updated || { ...currentProfile, avatar };
  },

  async completeLessonProgress(currentProfile, { xpEarned = 0, gemsEarned = 0, unlockedLessons, completedLessons, recentQuestions }) {
    if (!currentProfile?.id) return null;
    const safeXp = Math.max(0, Number(xpEarned || 0));
    const safeGems = Math.max(0, Number(gemsEarned || 0));

    if (isGuestProfileId(currentProfile.id)) {
      return await this.updateProfile(currentProfile.id, {
        xp: Number(currentProfile.xp || 0) + safeXp,
        weeklyXp: Number(currentProfile.weeklyXp ?? currentProfile.xp ?? 0) + safeXp,
        monthlyXp: Number(currentProfile.monthlyXp ?? currentProfile.xp ?? 0) + safeXp,
        gems: Number(currentProfile.gems || 0) + safeGems,
        ...(unlockedLessons !== undefined ? { unlockedLessons } : {}),
        ...(completedLessons !== undefined ? { completedLessons } : {}),
        ...(recentQuestions !== undefined ? { recentQuestions } : {})
      });
    }

    const client = requireCloudClient();

    if (!cloudSchemaUpdatePending) {
      const { data, error } = await withTimeout(
        client.rpc('award_lesson_progress', {
          p_xp_delta: safeXp,
          p_gems_delta: safeGems,
          p_unlocked_lessons: unlockedLessons ?? null,
          p_completed_lessons: completedLessons ?? null,
          p_recent_questions: recentQuestions ?? null
        })
      );

      if (!error && data) {
        return normalizeProfile(data, currentProfile.email);
      }
      if (!isMissingSchemaObjectError(error)) {
        throw new Error(translateAuthError(error));
      }
      cloudSchemaUpdatePending = true;
    }

    const fallbackPatch = {
      xp: currentProfile.xp + safeXp,
      gems: currentProfile.gems + safeGems
    };
    if (unlockedLessons !== undefined) fallbackPatch.unlockedLessons = unlockedLessons;
    if (completedLessons !== undefined) fallbackPatch.completedLessons = completedLessons;
    if (recentQuestions !== undefined) fallbackPatch.recentQuestions = recentQuestions;
    return await this.updateProfile(currentProfile.id, fallbackPatch);
  },

  // Free heart recovery so student gems/trophies never decrease mid-lesson
  async emergencyRefillHearts(currentProfile) {
    if (!currentProfile?.id) return null;
    return await this.updateProfile(currentProfile.id, {
      hearts: Math.max(Number(currentProfile.hearts ?? 0), 5)
    });
  },

  async acknowledgePendingRewards(currentProfile) {
    if (!currentProfile?.id) return currentProfile;
    if (isGuestProfileId(currentProfile.id)) return { ...currentProfile, pendingRewards: [] };
    const client = getSupabaseClient();
    if (!client) return { ...currentProfile, pendingRewards: [] };

    if (!cloudSchemaUpdatePending) {
      const { data, error } = await withTimeout(client.rpc('acknowledge_pending_rewards'));
      if (!error && data) return normalizeProfile(data, currentProfile.email);
    }
    return { ...currentProfile, pendingRewards: [] };
  },

  async recordMistake(currentProfile, question, lessonId, extra = {}) {
    if (!currentProfile?.id || !question?.id) return currentProfile?.mistakesBank || [];
    const currentList = Array.isArray(currentProfile.mistakesBank) ? currentProfile.mistakesBank : [];

    const missedPair = extra?.missedPair || null;
    const mistakeKey = missedPair
      ? `gl::${String(missedPair.en || '').toLowerCase().replace(/[^a-z0-9]+/g, '_')}`
      : (question.reviewKey || question.id);

    const existing = currentList.find(item => item.questionId === mistakeKey);
    const filtered = currentList.filter(item => item.questionId !== mistakeKey);

    const updatedItem = missedPair
      ? {
          questionId: mistakeKey,
          lessonId,
          type: 'glossary_term',
          question: `Vocabulary: «${missedPair.en}» — ${missedPair.uz}`,
          missedPair: { en: missedPair.en, uz: missedPair.uz },
          sourceQuestionId: question.id,
          count: (existing?.count || 0) + 1,
          lastWrongAt: new Date().toISOString()
        }
      : {
          questionId: mistakeKey,
          lessonId,
          type: question.type,
          question: question.question || question.prompt || '',
          missedPair: existing?.missedPair || null,
          count: (existing?.count || 0) + 1,
          lastWrongAt: new Date().toISOString()
        };

    const nextBank = [updatedItem, ...filtered].slice(0, 100);
    await this.updateProfile(currentProfile.id, { mistakesBank: nextBank });
    return nextBank;
  },

  async clearMistake(currentProfile, questionOrKey) {
    if (!currentProfile?.id) return currentProfile?.mistakesBank || [];
    const key =
      typeof questionOrKey === 'string'
        ? questionOrKey
        : questionOrKey?.reviewKey || questionOrKey?.questionId || questionOrKey?.id;
    if (!key) return currentProfile?.mistakesBank || [];

    const currentList = Array.isArray(currentProfile.mistakesBank) ? currentProfile.mistakesBank : [];
    const nextBank = currentList.filter(item => item.questionId !== key);
    if (nextBank.length === currentList.length) return currentList;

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
    // Mehmon rejimida bulut yo‘q — reyting faqat raqiblar bilan ko‘rinadi.
    if (!client) return [];
    let res;
    try {
      if (!cloudSchemaUpdatePending) {
        res = await withTimeout(
          client
            .from('profiles')
            .select('id, name, avatar, xp, weekly_xp, monthly_xp, gems, streak, completed_lessons')
            .order('xp', { ascending: false })
            .limit(200)
        );
      }
    } catch (networkErr) {
      throw new Error(translateAuthError(networkErr));
    }

    let { data, error } = res || {};
    if (cloudSchemaUpdatePending || (error && isMissingSchemaObjectError(error))) {
      cloudSchemaUpdatePending = true;
      const legacyRes = await withTimeout(
        client
          .from('profiles')
          .select('id, name, avatar, xp, gems, streak, completed_lessons')
          .order('xp', { ascending: false })
          .limit(200)
      );
      data = legacyRes?.data;
      error = legacyRes?.error;
    }

    if (error) throw new Error(translateAuthError(error));
    return (data || []).map(row => {
      const gems = Number(row.gems ?? 50);
      const trophy = getCurrentTrophyForGems(gems);
      return {
        id: row.id,
        name: row.name || "A student",
        avatar: row.avatar || '🦊',
        xp: Number(row.xp ?? 0),
        weeklyXp: Number(row.weekly_xp ?? row.xp ?? 0),
        monthlyXp: Number(row.monthly_xp ?? row.xp ?? 0),
        gems,
        streak: Number(row.streak ?? 1),
        completedCount: Array.isArray(row.completed_lessons) ? row.completed_lessons.length : 0,
        activeTrophy: trophy?.id || null
      };
    });
  },

  async getCompetitionWinners() {
    const client = getSupabaseClient();
    if (!client || cloudSchemaUpdatePending) return [];
    try {
      const { data, error } = await withTimeout(
        client
          .from('competition_winners')
          .select('id, period_type, period_key, user_id, winner_name, winner_avatar, rank, score_xp, reward_gems, reward_hearts, awarded_at')
          .order('awarded_at', { ascending: false })
          .order('rank', { ascending: true })
          .limit(20)
      );
      if (error) {
        if (isMissingSchemaObjectError(error)) {
          cloudSchemaUpdatePending = true;
        }
        return [];
      }
      return data || [];
    } catch {
      return [];
    }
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

  // Lookup a question and its unit/lesson metadata across all units
  findQuestionById(allUnits, questionId) {
    for (const unit of allUnits || []) {
      for (const lesson of unit.lessons || []) {
        const found = (lesson.questions || []).find(q => q.id === questionId);
        if (found) {
          return { question: found, lesson, unit };
        }
      }
    }
    return null;
  },

  // Collect all unique glossary pairs for generating Review distractor choices
  getAllGlossaryPairs(allUnits) {
    const map = new Map();
    for (const unit of allUnits || []) {
      for (const lesson of unit.lessons || []) {
        for (const q of lesson.questions || []) {
          if (Array.isArray(q.pairs)) {
            q.pairs.forEach(p => {
              const key = String(p.en || '').toLowerCase();
              if (key && !map.has(key)) {
                map.set(key, { en: p.en, uz: p.uz });
              }
            });
          }
        }
      }
    }
    return Array.from(map.values());
  },

  // Build randomized Review quiz questions from mistakesBank (math + glossary mistakes)
  buildReviewSession(mistakesBank = [], allUnits = [], maxQuestions = 10) {
    const allGlossary = this.getAllGlossaryPairs(allUnits);
    const ordered = [...mistakesBank].slice(0, maxQuestions);
    const questions = [];

    ordered.forEach((item) => {
      if (item.type === 'glossary_term' && item.missedPair?.en && item.missedPair?.uz) {
        const distractors = shuffleArray(
          allGlossary.filter(p => p.en.toLowerCase() !== item.missedPair.en.toLowerCase())
        )
          .slice(0, 3)
          .map(p => p.uz);

        const rawOpts = [
          { id: 'opt_a', text: item.missedPair.uz, correct: true, isPlainText: true },
          ...distractors.map((uz, idx) => ({
            id: `opt_${idx}`,
            text: uz,
            correct: false,
            isPlainText: true
          }))
        ];
        const shuffledOpts = shuffleArray(rawOpts).map((opt, idx) => ({
          ...opt,
          label: OPTION_LABELS[idx] || String(idx + 1)
        }));

        questions.push({
          id: item.questionId,
          reviewKey: item.questionId,
          lessonId: item.lessonId || 'glossary',
          mistakeCount: item.count || 1,
          isReview: true,
          type: EXERCISE_TYPES.SAT_MC,
          question: `Vocabulary Review: «${item.missedPair.en}» — what does this term mean?`,
          math: null,
          options: shuffledOpts,
          explanation: `«${item.missedPair.en}» means «${item.missedPair.uz}" means`
        });
        return;
      }

      const found = this.findQuestionById(allUnits, item.questionId);
      if (!found) return;
      const q = found.question;

      if (q.type === EXERCISE_TYPES.SAT_MC && Array.isArray(q.options)) {
        const shuffledOpts = shuffleArray(q.options).map((opt, idx) => ({
          ...opt,
          label: OPTION_LABELS[idx] || String(idx + 1)
        }));
        questions.push({
          ...q,
          options: shuffledOpts,
          reviewKey: item.questionId,
          lessonId: item.lessonId || found.lesson?.id,
          mistakeCount: item.count || 1,
          isReview: true
        });
      } else if (q.type === EXERCISE_TYPES.FORMULA_BUILDER && Array.isArray(q.tokens)) {
        questions.push({
          ...q,
          tokens: shuffleArray(q.tokens),
          reviewKey: item.questionId,
          lessonId: item.lessonId || found.lesson?.id,
          mistakeCount: item.count || 1,
          isReview: true
        });
      } else if (q.type === EXERCISE_TYPES.GLOSSARY_MATCH && Array.isArray(q.pairs)) {
        questions.push({
          ...q,
          pairs: shuffleArray(q.pairs),
          reviewKey: item.questionId,
          lessonId: item.lessonId || found.lesson?.id,
          mistakeCount: item.count || 1,
          isReview: true
        });
      }
    });

    return shuffleArray(questions);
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
// Module: src/services/glossaryQuizService.js
// ==========================================

// Lug‘at testi: har bir to‘g‘ri javob uchun shu miqdorda XP beriladi.
const GLOSSARY_XP_PER_TERM = 2;
const GLOSSARY_QUIZ_SIZE = 10;

const GLOSSARY_OPTION_LABELS = ["A", "B", "C", "D"];

// Barcha darslardagi lug‘at juftliklarini yig‘adi (takrorlanmas en bo‘yicha).
function collectGlossaryItems(units = []) {
  const seen = new Map();
  (units || []).forEach((unit) => {
    (unit?.lessons || []).forEach((lesson) => {
      (lesson?.questions || []).forEach((q) => {
        (q?.pairs || []).forEach((p) => {
          const key = String(p.en || '').trim().toLowerCase();
          if (!key || !p.uz) return;
          if (!seen.has(key)) {
            seen.set(key, {
              en: String(p.en).trim(),
              uz: String(p.uz).trim(),
              unit: unit.unitLabel || `Unit ${unit.id}`
            });
          }
        });
      });
    });
  });
  return Array.from(seen.values());
}

function makeOptions(correctText, distractorTexts) {
  const raw = [
    { id: 'opt_a', text: correctText, correct: true, isPlainText: true },
    ...distractorTexts.map((text, idx) => ({
      id: `opt_${idx}`,
      text,
      correct: false,
      isPlainText: true
    }))
  ];
  return shuffleArray(raw).map((opt, idx) => ({
    ...opt,
    label: GLOSSARY_OPTION_LABELS[idx] || String(idx + 1)
  }));
}

// Tasodifiy 10 ta lug‘at so‘zidan test sessiyasi tuzadi.
function buildGlossaryQuizSession(units = [], size = GLOSSARY_QUIZ_SIZE) {
  const items = collectGlossaryItems(units);
  const picked = shuffleArray(items).slice(0, Math.min(size, items.length));

  const questions = picked.map((item, idx) => {
    const askUzbek = Math.random() < 0.5;

    if (askUzbek) {
      const distractors = shuffleArray(items.filter((p) => p.uz !== item.uz))
        .slice(0, 3)
        .map((p) => p.uz);
      return {
        id: `gloss_${idx}_${item.en.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
        type: EXERCISE_TYPES.SAT_MC,
        lessonId: 'glossary-quiz',
        question: `Choose the correct meaning of «${item.en}»:`,
        mathPlain: true,
        math: null,
        options: makeOptions(item.uz, distractors),
        explanation: `«${item.en}» means «${item.uz}».`,
        missedPair: { en: item.en, uz: item.uz }
      };
    }

    const distractors = shuffleArray(items.filter((p) => p.en !== item.en))
      .slice(0, 3)
      .map((p) => p.en);
    return {
      id: `gloss_${idx}_${item.en.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
      type: EXERCISE_TYPES.SAT_MC,
      lessonId: 'glossary-quiz',
      question: `Choose the English term for «${item.uz}»:`,
      mathPlain: true,
      math: null,
      options: makeOptions(item.en, distractors),
      explanation: `«${item.uz}» means «${item.en}» in English.`,
      missedPair: { en: item.en, uz: item.uz }
    };
  });

  return {
    questions,
    totalTerms: items.length,
    xp: questions.length * GLOSSARY_XP_PER_TERM
  };
}

const GlossaryQuizService = {
  GLOSSARY_XP_PER_TERM,
  GLOSSARY_QUIZ_SIZE,
  collectGlossaryItems,
  buildGlossaryQuizSession
};


// ==========================================
// Module: src/services/rivalService.js
// ==========================================
// AI Rivals & Classmates Race Simulation Service
// Runs purely locally without writing dummy data into Supabase `profiles`.

const SETTINGS_STORAGE_KEY = 'duomath_rivals_settings_v1';

const PACE_OPTIONS = {
  easy: {
    key: 'easy',
    label: "🐢 Easy",
    shortLabel: "Easy",
    factor: 0.72,
    description: "1–2 lessons per day (15–35 XP/day)"
  },
  medium: {
    key: 'medium',
    label: "⚡ Average",
    shortLabel: "Average",
    factor: 1.0,
    description: "5 heart rates (20-55 XP/day)"
  },
  hard: {
    key: 'hard',
    label: "🔥 It's hard",
    shortLabel: "It's difficult",
    factor: 1.45,
    description: "Tempo of Champions (40–85 XP/day)"
  }
};

const AI_RIVAL_PROFILES = [
  {
    id: 'rival_jasur',
    name: 'Jasur Raximov',
    avatar: '🦅',
    title: "Quick lead",
    dailyWindows: [[8, 10], [14, 25], [20, 15]],
    extraHardWindow: [17, 30],
    baseSkill: 0.90,
    baseStreak: 9,
    historicXp: 410,
    historicGems: 360,
    historicLessons: 20,
    skipDayMod: 0
  },
  {
    id: 'rival_malika',
    name: 'Malika Karimova',
    avatar: '🦉',
    title: "Stable excellent",
    dailyWindows: [[7, 45], [19, 15]],
    extraHardWindow: [13, 20],
    baseSkill: 0.87,
    baseStreak: 14,
    historicXp: 330,
    historicGems: 295,
    historicLessons: 16,
    skipDayMod: 0
  },
  {
    id: 'rival_sardor',
    name: 'Sardorbek Tursunov',
    avatar: '🦁',
    title: "Evening racer",
    dailyWindows: [[18, 10], [21, 30]],
    extraHardWindow: [12, 40],
    baseSkill: 0.79,
    baseStreak: 6,
    historicXp: 240,
    historicGems: 215,
    historicLessons: 12,
    skipDayMod: 9
  },
  {
    id: 'rival_bekzod',
    name: 'Bekzod Alimov',
    avatar: '🚀',
    title: "Recreation champion",
    dailyWindows: [[10, 20], [17, 10]],
    weekendBonusWindow: [13, 35],
    extraHardWindow: [20, 45],
    baseSkill: 0.76,
    baseStreak: 5,
    historicXp: 185,
    historicGems: 170,
    historicLessons: 10,
    skipDayMod: 7
  },
  {
    id: 'rival_zilola',
    name: 'Zilola Azimova',
    avatar: '🐼',
    title: "Chasing",
    dailyWindows: [[11, 35], [16, 15]],
    extraHardWindow: [20, 5],
    baseSkill: 0.73,
    baseStreak: 3,
    historicXp: 115,
    historicGems: 110,
    historicLessons: 6,
    skipDayMod: 6
  },
  {
    id: 'rival_laylo',
    name: 'Laylo Nurmatova',
    avatar: '🐯',
    title: "Night mathematician",
    dailyWindows: [[13, 15], [21, 45]],
    extraHardWindow: [18, 30],
    baseSkill: 0.69,
    baseStreak: 4,
    historicXp: 70,
    historicGems: 75,
    historicLessons: 4,
    skipDayMod: 5
  }
];

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededUnit(seedStr) {
  return (hashString(seedStr) % 10000) / 10000;
}

function formatUzDateFromUtcMs(uzMs) {
  const d = new Date(uzMs);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return {
    dateStr: `${y}-${m}-${day}`,
    dayOfWeek: d.getUTCDay(),
    dayNumber: d.getUTCDate()
  };
}

function simulateRivalDay(rival, dateStr, dayOfWeek, options = {}) {
  const {
    isToday = false,
    nowMinutesOfDay = 24 * 60,
    pace = 'medium'
  } = options;

  const paceCfg = PACE_OPTIONS[pace] || PACE_OPTIONS.medium;
  const factor = paceCfg.factor;

  // Some rivals rest occasionally (unless hard pace is selected)
  const daySeed = hashString(`${rival.id}:${dateStr}`);
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  const shouldRest =
    rival.skipDayMod > 0 &&
    pace !== 'hard' &&
    !isWeekend &&
    (daySeed % rival.skipDayMod === 0);

  if (shouldRest) {
    return {
      xp: 0,
      gems: 0,
      lessonsDone: 0,
      heartsLeft: 5,
      isActiveNow: false,
      rested: true
    };
  }

  // Build lesson time slots for this day
  const slots = rival.dailyWindows.map(([h, m]) => [h, m]);
  if (isWeekend && rival.weekendBonusWindow) {
    slots.push(rival.weekendBonusWindow);
  }
  if (pace === 'hard' && rival.extraHardWindow) {
    slots.push(rival.extraHardWindow);
  }

  let hearts = 5;
  let xp = 0;
  let gems = 0;
  let lessonsDone = 0;
  let isActiveNow = false;

  slots.forEach(([baseHour, baseMin], slotIdx) => {
    const jitter = Math.round((seededUnit(`${rival.id}:${dateStr}:j:${slotIdx}`) - 0.35) * 26);
    const slotMinute = Math.max(420, Math.min(23 * 60 + 45, baseHour * 60 + baseMin + jitter));

    if (isToday && Math.abs(nowMinutesOfDay - slotMinute) <= 18 && hearts > 0) {
      isActiveNow = true;
    }

    if (isToday && nowMinutesOfDay < slotMinute) {
      return;
    }

    if (hearts <= 0) {
      return;
    }

    // Simulate mistakes inside a 7-10 question lesson (draining the 5-heart pool)
    const mistakeRoll = seededUnit(`${rival.id}:${dateStr}:err:${slotIdx}`);
    const mistakes =
      mistakeRoll < rival.baseSkill * 0.45
        ? 0
        : mistakeRoll < rival.baseSkill * 0.85
        ? 1
        : mistakeRoll < 0.95
        ? 2
        : 3;

    if (mistakes > hearts) {
      // Ran out of hearts mid-lesson! Stops for the day without full lesson XP.
      hearts = 0;
      return;
    }

    hearts = Math.max(0, hearts - mistakes);
    const xpRoll = seededUnit(`${rival.id}:${dateStr}:xp:${slotIdx}`);
    const rawLessonXp = 15 + Math.round(xpRoll * 6);
    const earnedXp = Math.max(10, Math.round(rawLessonXp * factor));
    const earnedGems = 15 + (mistakes === 0 ? 5 : 0);

    xp += earnedXp;
    gems += earnedGems;
    lessonsDone += 1;
  });

  return {
    xp,
    gems,
    lessonsDone,
    heartsLeft: hearts,
    isActiveNow,
    rested: false
  };
}

const RivalService = {
  loadSettings() {
    const defaults = { enabled: true, pace: 'medium' };
    try {
      if (typeof window === 'undefined' || !window.localStorage) return defaults;
      const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return {
        enabled: parsed?.enabled !== undefined ? Boolean(parsed.enabled) : true,
        pace: PACE_OPTIONS[parsed?.pace] ? parsed.pace : 'medium'
      };
    } catch {
      return defaults;
    }
  },

  saveSettings(settings) {
    const normalized = {
      enabled: settings?.enabled !== undefined ? Boolean(settings.enabled) : true,
      pace: PACE_OPTIONS[settings?.pace] ? settings.pace : 'medium'
    };
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(normalized));
      }
    } catch {
      // Ignore storage quota errors
    }
    return normalized;
  },

  getRivalsSnapshot(settings = {}, nowMs = Date.now()) {
    const enabled = settings?.enabled !== undefined ? Boolean(settings.enabled) : true;
    if (!enabled) return [];

    const pace = PACE_OPTIONS[settings?.pace] ? settings.pace : 'medium';
    const paceCfg = PACE_OPTIONS[pace];
    const uzParts = getTashkentDateParts(nowMs);
    const uzNow = new Date(uzParts.uzMs);
    const nowMinutesOfDay = uzNow.getUTCHours() * 60 + uzNow.getUTCMinutes();
    const todayMidnightUzMs = Date.UTC(uzParts.year, uzParts.month, uzParts.date, 0, 0, 0);

    return AI_RIVAL_PROFILES.map((rival) => {
      // 1. Weekly XP (Monday through today)
      let weeklyXp = 0;
      let weeklyGems = 0;
      let weeklyLessons = 0;
      let todayStats = null;

      for (let d = 0; d < uzParts.isoDay; d += 1) {
        const dayOffset = uzParts.isoDay - 1 - d;
        const targetUzMs = todayMidnightUzMs - dayOffset * 86400000;
        const { dateStr, dayOfWeek } = formatUzDateFromUtcMs(targetUzMs);
        const isToday = dayOffset === 0;
        const sim = simulateRivalDay(rival, dateStr, dayOfWeek, {
          isToday,
          nowMinutesOfDay,
          pace
        });
        weeklyXp += sim.xp;
        weeklyGems += sim.gems;
        weeklyLessons += sim.lessonsDone;
        if (isToday) {
          todayStats = sim;
        }
      }

      // 2. Monthly XP (1st of current month through today)
      let monthlyXp = 0;
      let monthlyGems = 0;
      let monthlyLessons = 0;

      for (let dayNum = 1; dayNum <= uzParts.date; dayNum += 1) {
        const targetUzMs = Date.UTC(uzParts.year, uzParts.month, dayNum, 0, 0, 0);
        const { dateStr, dayOfWeek } = formatUzDateFromUtcMs(targetUzMs);
        const isToday = dayNum === uzParts.date;
        const sim = simulateRivalDay(rival, dateStr, dayOfWeek, {
          isToday,
          nowMinutesOfDay,
          pace
        });
        monthlyXp += sim.xp;
        monthlyGems += sim.gems;
        monthlyLessons += sim.lessonsDone;
      }

      const historicScale = paceCfg.factor;
      const totalXp = Math.round(rival.historicXp * historicScale) + Math.max(monthlyXp, weeklyXp);
      const totalGems = Math.round(rival.historicGems * historicScale) + Math.max(monthlyGems, weeklyGems);
      const completedCount = Math.min(
        45,
        Math.round(rival.historicLessons * Math.min(1.2, historicScale)) + Math.max(monthlyLessons, weeklyLessons)
      );
      const trophy = getCurrentTrophyForGems(totalGems);
      const streakBoost = todayStats && todayStats.lessonsDone > 0 ? 1 : 0;

      return {
        id: rival.id,
        name: rival.name,
        avatar: rival.avatar,
        title: rival.title,
        xp: totalXp,
        weeklyXp,
        monthlyXp,
        gems: totalGems,
        streak: Math.max(1, rival.baseStreak + uzParts.isoDay - 1 + streakBoost),
        completedCount,
        activeTrophy: trophy?.id || null,
        isRival: true,
        todayXp: todayStats?.xp || 0,
        heartsLeft: todayStats?.heartsLeft ?? 5,
        lessonsToday: todayStats?.lessonsDone || 0,
        isActiveNow: Boolean(todayStats?.isActiveNow),
        restedToday: Boolean(todayStats?.rested),
        paceLabel: paceCfg.shortLabel
      };
    });
  },

  mergeLeaderboard(realEntries = [], currentProfile = null, settings = {}, nowMs = Date.now()) {
    const realList = Array.isArray(realEntries) ? realEntries.map(e => ({ ...e, isRival: false })) : [];

    // Ensure active user reflects live optimistic stats immediately
    if (currentProfile?.id) {
      const myGems = Number(currentProfile.gems ?? 50);
      const myTrophy = getCurrentTrophyForGems(myGems);
      const myLiveEntry = {
        id: currentProfile.id,
        name: currentProfile.name || "A student",
        avatar: currentProfile.avatar || '🦊',
        xp: Number(currentProfile.xp ?? 0),
        weeklyXp: Number(currentProfile.weeklyXp ?? currentProfile.xp ?? 0),
        monthlyXp: Number(currentProfile.monthlyXp ?? currentProfile.xp ?? 0),
        gems: myGems,
        streak: Number(currentProfile.streak ?? 1),
        completedCount: Array.isArray(currentProfile.completedLessons)
          ? currentProfile.completedLessons.length
          : 0,
        activeTrophy: myTrophy?.id || currentProfile.activeTrophy || null,
        isRival: false
      };

      const existingIdx = realList.findIndex(item => item.id === currentProfile.id);
      if (existingIdx >= 0) {
        realList[existingIdx] = {
          ...realList[existingIdx],
          ...myLiveEntry
        };
      } else {
        realList.push(myLiveEntry);
      }
    }

    const rivals = this.getRivalsSnapshot(settings, nowMs);
    return [...realList, ...rivals];
  },

  sortByLeague(entries = [], leagueTab = 'weekly') {
    const list = [...entries];
    if (leagueTab === 'weekly') {
      list.sort((a, b) => (b.weeklyXp - a.weeklyXp) || (b.xp - a.xp));
    } else if (leagueTab === 'monthly') {
      list.sort((a, b) => (b.monthlyXp - a.monthlyXp) || (b.xp - a.xp));
    } else {
      list.sort((a, b) => b.xp - a.xp);
    }
    return list;
  },

  getXpForLeague(entry, leagueTab = 'weekly') {
    if (!entry) return 0;
    if (leagueTab === 'weekly') return Number(entry.weeklyXp ?? entry.xp ?? 0);
    if (leagueTab === 'monthly') return Number(entry.monthlyXp ?? entry.xp ?? 0);
    return Number(entry.xp ?? 0);
  },

  getRaceStandingsInsight(sortedEntries = [], currentUserId, leagueTab = 'weekly') {
    if (!currentUserId || sortedEntries.length === 0) return null;
    const myIdx = sortedEntries.findIndex(u => u.id === currentUserId);
    if (myIdx < 0) return null;

    const myEntry = sortedEntries[myIdx];
    const myXp = this.getXpForLeague(myEntry, leagueTab);
    const aboveEntry = myIdx > 0 ? sortedEntries[myIdx - 1] : null;
    const belowEntry = myIdx < sortedEntries.length - 1 ? sortedEntries[myIdx + 1] : null;

    const aboveXp = aboveEntry ? this.getXpForLeague(aboveEntry, leagueTab) : null;
    const belowXp = belowEntry ? this.getXpForLeague(belowEntry, leagueTab) : null;
    const canBeatOnTie = aboveEntry && Number(myEntry.xp ?? 0) > Number(aboveEntry.xp ?? 0);
    const xpToOvertake = aboveEntry
      ? Math.max(1, (aboveXp - myXp) + (canBeatOnTie ? 0 : 1))
      : 0;

    return {
      myRank: myIdx + 1,
      totalCount: sortedEntries.length,
      myXp,
      aboveEntry,
      aboveXp,
      aboveRank: aboveEntry ? myIdx : null,
      xpToOvertake,
      xpGapToTie: aboveEntry ? Math.max(0, aboveXp - myXp) : 0,
      belowEntry,
      xpLeadOverBelow: belowEntry ? Math.max(0, myXp - belowXp) : null
    };
  },

  evaluateLessonRaceOutcome({
    realEntries = [],
    prevProfile,
    nextProfile,
    settings = {},
    leagueTab = 'weekly',
    nowMs = Date.now()
  }) {
    if (!prevProfile?.id || !nextProfile?.id) return null;

    const beforeMerged = this.mergeLeaderboard(realEntries, prevProfile, settings, nowMs);
    const afterMerged = this.mergeLeaderboard(realEntries, nextProfile, settings, nowMs);

    const beforeSorted = this.sortByLeague(beforeMerged, leagueTab);
    const afterSorted = this.sortByLeague(afterMerged, leagueTab);

    const prevIdx = beforeSorted.findIndex(u => u.id === prevProfile.id);
    const newIdx = afterSorted.findIndex(u => u.id === nextProfile.id);
    if (prevIdx < 0 || newIdx < 0) return null;

    // Anyone who was ranked above prevProfile before, and is now ranked below nextProfile
    const beforeAboveIds = new Set(beforeSorted.slice(0, prevIdx).map(u => u.id));
    const overtaken = afterSorted
      .slice(newIdx + 1)
      .filter(u => beforeAboveIds.has(u.id))
      .map(u => ({ id: u.id, name: u.name, avatar: u.avatar, isRival: Boolean(u.isRival) }));

    const afterInsight = this.getRaceStandingsInsight(afterSorted, nextProfile.id, leagueTab);

    return {
      leagueTab,
      prevRank: prevIdx + 1,
      newRank: newIdx + 1,
      totalCount: afterSorted.length,
      overtaken,
      nextTarget: afterInsight?.aboveEntry
        ? {
            rank: afterInsight.aboveRank,
            name: afterInsight.aboveEntry.name,
            avatar: afterInsight.aboveEntry.avatar,
            xpNeeded: afterInsight.xpToOvertake
          }
        : null,
      secondPlace: afterInsight?.belowEntry
        ? {
            name: afterInsight.belowEntry.name,
            avatar: afterInsight.belowEntry.avatar,
            xpLead: afterInsight.xpLeadOverBelow
          }
        : null
    };
  }
};


// ==========================================
// Module: src/services/worldService.js
// ==========================================
// Multi-World Progression, Gate/Jump Exam Builder & Lazy Bundle Loader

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
  if (days > 0) return `${days} day ${hours} hour ${mins} minute`;
  if (hours > 0) return `${hours} hour ${mins} minute`;
  return `${Math.max(1, mins)} minute`;
}

const WORLD1_INFO = {
  id: 1,
  badge: "MAIN SECTION",
  title: "Fundamentals of Algebra",
  subtitle: "Brackets, equations, powers and polynomials",
  totalLessons: 45
};

const WORLD2_INFO = {
  id: 2,
  badge: "ADVANCED SECTION",
  title: "Deep Algebra & SAT Pro",
  subtitle: "Cubes, difference of squares, grouping and fractions",
  totalLessons: 30,
  firstLessonId: '8-1',
  unitsPreview: [
    "Unit 8: Cube of Binomial (a ± b)³",
    "Unit 9: Difference of Squares a² - b²",
    "Unit 10: Sum & Difference of Cubes a³ ± b³",
    "Unit 11: Advanced Simplification & Grouping",
    "Unit 12: Operations with Algebraic Fractions"
  ]
};

const PRO30_INFO = {
  id: 3,
  badge: "WEEKLY • 5 HOURS",
  title: "9 AB Pro Weekly Exam",
  subtitle: "Every Sunday 19:00–00:00 (5 hours) • Anti-Cheat is active",
  totalLessons: 4
};

const EXAM_OPTION_LABELS = ['A', 'B', 'C', 'D'];

const WorldService = {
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
      windowLabel: "Every Sunday 19:00 – 00:00 (Tashkent time • 5 hours)",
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
      return { status: 'kicked', reason: "Banned for leaving the site/tab" };
    }
    if (completed.includes(this.getWeeklyExamMarkerId(weekKey, lessonId, 'done'))) {
      return { status: 'completed', reason: "Submitted this week" };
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
          reject(new Error("Pro test file timed out. Hit again."));
        }, 15000);

        script.onload = () => {
          clearTimeout(timer);
          if (Array.isArray(window.__DUOMATH_PRO30_UNITS__)) {
            resolve(window.__DUOMATH_PRO30_UNITS__);
          } else {
            pro30LoadPromise = null;
            reject(new Error("Pro test data not found."));
          }
        };

        script.onerror = () => {
          clearTimeout(timer);
          pro30LoadPromise = null;
          script.remove();
          reject(new Error("Pro test file (dist/pro30.js) failed to load."));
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
          reject(new Error("Timed out to load partition file. Check the internet and try again."));
        }, 15000);

        script.onload = () => {
          clearTimeout(timer);
          if (Array.isArray(window.__DUOMATH_WORLD2_UNITS__)) {
            resolve(window.__DUOMATH_WORLD2_UNITS__);
          } else {
            world2LoadPromise = null;
            reject(new Error("Section information not found."));
          }
        };

        script.onerror = () => {
          clearTimeout(timer);
          world2LoadPromise = null;
          script.remove();
          reject(new Error("The partition file (dist/world2.js) could not be loaded. Try again."));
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
        ? "Quick Jump Test (10/10)"
        : "Fundamentals of Algebra Final Exam",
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


// ==========================================
// Module: src/services/schoolService.js
// ==========================================
// Maktab rejimi uchun ma'lumot xizmati: baholar, uy ishlari, fanlar.
// Hammasi brauzerda (localStorage) saqlanadi: duomath:school:<userId>

const schoolKey = (userId) => `duomath:school:${userId}`;

function pad(n) {
  return String(n).padStart(2, '0');
}

function toISODate(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function todayISO() {
  return toISODate(new Date());
}

function emptyState() {
  return { subjects: DEFAULT_SCHOOL_SUBJECTS.map((s) => ({ ...s })), grades: [], homework: [] };
}

function loadSchool(userId) {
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

function saveSchool(userId, data) {
  if (!userId) return;
  try {
    localStorage.setItem(schoolKey(userId), JSON.stringify(data));
  } catch (err) {
    console.error("School information not saved:", err);
  }
}

function average(list) {
  if (!Array.isArray(list) || list.length === 0) return 0;
  return list.reduce((sum, n) => sum + Number(n || 0), 0) / list.length;
}

// Bir kunda bir fandan bitta baho: eski baho almashtiriladi.
function setGrade(data, { date, subjectId, grade }) {
  const day = date || todayISO();
  const value = Math.max(2, Math.min(5, Number(grade)));
  const rest = data.grades.filter((g) => !(g.date === day && g.subjectId === subjectId));
  return {
    ...data,
    grades: [...rest, { id: `${day}_${subjectId}`, date: day, subjectId, grade: value }]
  };
}

function removeGrade(data, id) {
  return { ...data, grades: data.grades.filter((g) => g.id !== id) };
}

function addHomework(data, { subjectId, title, due }) {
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

function toggleHomework(data, id) {
  return {
    ...data,
    homework: data.homework.map((h) => (h.id === id ? { ...h, done: !h.done } : h))
  };
}

function removeHomework(data, id) {
  return { ...data, homework: data.homework.filter((h) => h.id !== id) };
}

function addSubject(data, name) {
  const name2 = String(name || '').trim();
  if (!name2) return data;
  const same = data.subjects.some((s) => normalizeSubjectName(s.name) === normalizeSubjectName(name2));
  if (same) return data;
  let id = makeSubjectId(name2);
  if (data.subjects.some((s) => s.id === id)) id = `${id}-${Date.now()}`;
  return { ...data, subjects: [...data.subjects, { id, name: name2 }] };
}

// Fan o'chiriladi; eski baholar va uy ishlari ro'yxatda qoladi.
function removeSubject(data, id) {
  return { ...data, subjects: data.subjects.filter((s) => s.id !== id) };
}

function monthRange(date = new Date()) {
  const from = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-01`;
  const to = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-31`;
  return { from, to };
}

// O'quv choragi: sent–noy, dek–fev, mar–may, iyun–avg.
function quarterRange(date = new Date()) {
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

function gpaForRange(data, range) {
  return average(gradesInRange(data.grades, range).map((g) => g.grade));
}

// Har fan bo'yicha o'rtacha baho. Sust fan birinchi turadi.
function subjectStats(data, range = null) {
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

const SchoolService = {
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
// Module: src/data/catalog.js
// ==========================================
// Fan va Mavzu katalogi.
// `available: false` bo‘lgan mavzular hozircha «Tez orada» sifatida ko‘rinadi —
// kitob qo‘shilganda faqat shu faylga yangi yozuv qo‘shiladi.
const SUBJECTS = [
  {
    id: 'math',
    name: 'Mathematics',
    short: 'Math',
    icon: '📐',
    color: 'green',
    accent: 'text-[#1d4ed8]',
    chipBg: 'bg-[#eff6ff]',
    chipBorder: 'border-[#2563eb]',
    topics: [
      {
        id: 'math-algebra',
        name: 'Algebra (Registon)',
        subtitle: "School algebra book • Part 1",
        available: true
      },
      {
        id: 'math-sat-math',
        name: 'Sattashkent — Algebra',
        subtitle: "SAT Math • subject tests",
        available: true
      },
      {
        id: 'en-sat-vocab',
        name: 'Sattashkent — Vocab',
        subtitle: "SAT words • chapters, theory + test",
        available: true
      },
      {
        id: 'math-sat-verb',
        name: 'Sattashkent — Verb',
        subtitle: "SAT verb questions",
        available: false
      },
      {
        id: 'math-sat-reading',
        name: 'Sattashkent — Reading',
        subtitle: "SAT Reading Comprehension",
        available: false
      },
      {
        id: 'math-geometry',
        name: 'Registon — Geometry',
        subtitle: "Geometry book",
        available: true
      }
    ]
  },
  {
    id: 'english',
    name: 'Ingliz tili',
    short: 'English',
    icon: '🇬🇧',
    color: 'blue',
    accent: 'text-[#1899d6]',
    chipBg: 'bg-[#ddf4ff]',
    chipBorder: 'border-[#1cb0f6]',
    topics: [
      {
        id: 'en-a2-registon',
        name: "A2 — Registon book",
        subtitle: "10 units + starter • vocabulary, grammar, tests",
        available: true
      },
      {
        id: 'en-a1',
        name: 'A1',
        subtitle: "Elementary level",
        available: false
      },
      {
        id: 'en-b1',
        name: 'B1',
        subtitle: "Middle level",
        available: false
      }
    ]
  },
  {
    id: 'biology',
    name: 'Biologiya',
    short: 'Biology',
    icon: '🧬',
    color: 'green',
    accent: 'text-[#1d4ed8]',
    chipBg: 'bg-[#eff6ff]',
    chipBorder: 'border-[#2563eb]',
    topics: [
      {
        id: 'bio-9-sinf',
        name: "9th grade Biology (2014)",
        subtitle: "Cytology and genetics • 6 sections, theory + tests",
        available: true
      },
      { id: 'bio-soon', name: "Coming soon", subtitle: "More books will be added", available: false }
    ]
  },
  {
    id: 'chemistry',
    name: 'Kimyo',
    short: 'Chemistry',
    icon: '🧪',
    color: 'purple',
    accent: 'text-[#a559d9]',
    chipBg: 'bg-[#f3e4ff]',
    chipBorder: 'border-[#ce82ff]',
    topics: [{ id: 'chem-soon', name: "Coming soon", subtitle: "It opens when the book is added", available: false }]
  }
];

const DEFAULT_SUBJECT_ID = 'math';
const DEFAULT_TOPIC_ID = 'math-algebra';

function getSubject(subjectId) {
  return SUBJECTS.find(s => s.id === subjectId) || SUBJECTS[0];
}

function getTopic(subjectId, topicId) {
  const subject = getSubject(subjectId);
  return subject.topics.find(t => t.id === topicId) || subject.topics[0];
}


// ==========================================
// Module: src/data/schoolSubjects.js
// ==========================================
// Maktab rejimi: standart fanlar ro'yxati va fan -> ilova mavzusi bog'lanishi.
// O'quvchi o'zi fan qo'shishi va o'chirishi mumkin (SchoolService).

const DEFAULT_SCHOOL_SUBJECTS = [
  { id: 'tarix', name: 'Tarix' },
  { id: 'tarbiya', name: 'Tarbiya' },
  { id: 'rus-tili', name: 'Rus tili' },
  { id: 'ona-tili', name: 'Ona tili' },
  { id: 'matematika', name: 'Mathematics' },
  { id: 'kimyo', name: 'Kimyo' },
  { id: 'kamondan-oq-otish', name: "Archery" },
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

function normalizeSubjectName(name) {
  return String(name || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

// Fan uchun ilovadagi mavzuni topadi. Topilmasa null.
function getSubjectLink(name) {
  return LINKS[normalizeSubjectName(name)] || null;
}

function makeSubjectId(name) {
  const base = normalizeSubjectName(name)
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
  return base || `fan-${Date.now()}`;
}


// ==========================================
// Module: src/data/promptEnglish.js
// ==========================================
// Algebra misollarining o‘zbekcha topshiriq matnini inglizcha buyruq fe’liga aylantiradi.
// Masalan: «Soddalashtiring» -> «Simplify», «Tenglamani yeching» -> «Solve the equation».
// Mos keladigan ibora topilmasa, matn o‘zgartirilmaydi.

const PHRASES = [
  ["Qavslarni ochib soddalashtiring", "Expand the brackets and simplify"],
  ["Qavs oldidagi minus ishorasi qoidasini to‘ldiring", "Fill in the rule for the minus sign before a bracket"],
  ["Qavs ochish qoidasini to‘ldiring", "Fill in the bracket expansion rule"],
  ["O‘xshash hadlarni ixchamlang", "Combine like terms"],
  ["O‘xshash hadlarni ixchamlash", "Combine like terms"],
  ["O‘xshash hadlarni qo‘shing", "Add like terms"],
  ["O‘xshash hadlar yig‘indisini yozing", "Write the sum of like terms"],
  ["O‘nlik koeffitsiyentli qavslarni oching", "Expand the brackets with decimal coefficients"],
  ["O‘nlik hadlarni ixchamlang", "Combine the decimal terms"],
  ["O‘nlik hadlarni soddalashtiring", "Simplify the decimal terms"],
  ["Qavslarni oching", "Expand the brackets"],
  ["Qavsni oching", "Expand the brackets"],
  ["Ichki qavslarni oching", "Expand the inner brackets"],
  ["Tenglamani ajratib yeching", "Solve by factoring"],
  ["Tenglamaning barcha ildizlarini toping", "Find all roots of the equation"],
  ["Tenglamani yeching", "Solve the equation"],
  ["Ko‘paytuvchilarga ajratib yeching", "Solve by factoring"],
  ["To‘liq kvadrat bo‘lishi uchun bo‘sh hadni toping", "Find the term that completes the square"],
  ["To‘liq kvadratga ajrating", "Write as a perfect square"],
  ["To‘liq ajrating", "Factor completely"],
  ["Ko‘paytuvchilarga ajrating", "Factor"],
  ["Ifodani ko‘paytuvchilarga ajrating", "Factor the expression"],
  ["Umumiy ko‘paytuvchini qavsdan chiqaring", "Factor out the common factor"],
  ["Umumiy ko‘paytuvchini chiqaring", "Factor out the common factor"],
  ["Umumiy ko‘paytuvchini toping", "Find the common factor"],
  ["Umumiy qavsni chiqaring", "Factor out the common bracket"],
  ["Kvadratlar ayirmasini ajrating", "Factor the difference of squares"],
  ["Kublar ayirmasini ajrating", "Factor the difference of cubes"],
  ["Kublar yig‘indisini hisoblang", "Calculate the sum of cubes"],
  ["Kublar yig‘indisini toping", "Find the sum of cubes"],
  ["Guruhlash usuli bilan ajrating", "Factor by grouping"],
  ["Guruhlash orqali ajrating", "Factor by grouping"],
  ["Kublar yig‘indisi formulasidagi ishorani qo‘ying", "Put the correct sign in the sum of cubes formula"],
  ["Kublar ayirmasi formulasini to‘ldiring", "Fill in the difference of cubes formula"],
  ["Yig‘indining kubi formulasini to‘ldiring", "Fill in the sum of cubes formula"],
  ["Ayirmaning kubi formulasini to‘ldiring", "Fill in the difference of cubes formula"],
  ["Ayirma kvadrati formulasini to‘ldiring", "Fill in the difference of squares formula"],
  ["Kvadratlar ayirmasi formulasini to‘ldiring", "Fill in the difference of squares formula"],
  ["Taqsimot qonuni formulasini to‘ldiring", "Fill in the distributive law"],
  ["Ikkihad kubi ko‘rinishida yozing", "Write as a cube of a binomial"],
  ["Yig‘indining kubini yoying", "Expand the cube of the sum"],
  ["Ayirmaning kubini yoying", "Expand the cube of the difference"],
  ["Ko‘phad shaklida yozing", "Write as a polynomial"],
  ["Ko‘phadga aylantiring", "Write as a polynomial"],
  ["Bo‘sh birhadni qo‘ying", "Fill in the missing monomial"],
  ["Bo‘sh joyni to‘ldiring", "Fill in the blank"],
  ["Atamalarni o‘zbekcha tarjimasi bilan juftlang", "Match each term with its Uzbek meaning"],
  ["Amallarni tarjimasi bilan juftlang", "Match the operations with their translations"],
  ["Tushunchalarni juftlang", "Match the concepts"],
  ["Atamalarni juftlang", "Match the terms"],
  ["Formula bilan hisoblang", "Use the formula to calculate"],
  ["Kasrni qisqartiring", "Reduce the fraction"],
  ["Kasrni soddalashtiring", "Simplify the fraction"],
  ["Ayirmani hisoblang", "Calculate the difference"],
  ["Qiymatini toping", "Evaluate"],
  ["Ixchamlang", "Simplify"],
  ["Soddalashtiring", "Simplify"],
  ["Ifodani yoying", "Expand the expression"],
  ["Yig‘indini hisoblang", "Calculate the sum"],
  ["Quyidagi yig‘indi qaysi songa qoldiqsiz bo‘linadi?", "Which number divides this sum without a remainder?"],
  ["Quyidagi ayirma qaysi songa bo‘linadi?", "Which number divides this difference?"],
  ["Quyidagi ifoda qaysi songa bo‘linadi?", "Which number divides this expression?"],
  ["Isbot masalasi", "Prove"],
  ["Guruhlang", "Factor by grouping"],
  ["Yeching", "Solve"],
  ["Ajrating", "Factor"],
  ["Yoying", "Expand"],
  ["Hisoblang", "Calculate"],
  ["Toping", "Find"],
  ["Juftlang", "Match"],
  ["Isbotlang", "Prove"]
];

function toEnglishPrompt(text) {
  if (!text || typeof text !== 'string') return '';
  let out = text;
  PHRASES.forEach(([uz, en]) => {
    if (out.includes(uz)) out = out.split(uz).join(en);
  });
  return out === text ? '' : out;
}

// Sessiya savollariga inglizcha topshiriq qo‘shadi (faqat matematika uchun).
function withEnglishPrompts(questions = []) {
  return (questions || []).map((q) => {
    const promptEn = toEnglishPrompt(q?.question);
    return promptEn ? { ...q, promptEn } : q;
  });
}


// ==========================================
// Module: src/data/english/enHelpers.js
// ==========================================

// Ingliz tili uchun test savoli: matn KaTeX'siz, oddiy matn sifatida chiqadi.
// sentence — katta harflar bilan ko‘rsatiladigan gap (bo‘sh joy ___ bilan).
const en = (id, prompt, sentence, correct, distractors, explanation) => ({
  id,
  type: EXERCISE_TYPES.SAT_MC,
  question: prompt,
  math: sentence,
  mathPlain: true,
  options: [
    { id: 'opt_a', label: 'A', text: correct, correct: true, isPlainText: true },
    { id: 'opt_b', label: 'B', text: distractors[0], isPlainText: true },
    { id: 'opt_c', label: 'C', text: distractors[1], isPlainText: true },
    { id: 'opt_d', label: 'D', text: distractors[2], isPlainText: true }
  ],
  explanation
});

// Ingliz tili lug‘ati: so‘z -> o‘zbekcha tarjima juftlash
const enGl = (id, prompt, pairs, explanation) => ({
  id,
  type: EXERCISE_TYPES.GLOSSARY_MATCH,
  question: prompt,
  pairs,
  explanation
});


// ==========================================
// Module: src/data/english/units12.js
// ==========================================

// ============================================================
// Registon A2 — Starter Unit + Unit 1 + Unit 2
// ============================================================

const enStarterUnit = {
  id: 'es',
  unitLabel: 'Starter',
  emoji: '📖',
  title: 'Starter Unit: First Steps',
  titleUz: "Getting Started: First Steps",
  desc: "Classroom equipment, states and nations, family, verb to be, have got (Book pages 6–13)",
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'es-1',
      title: "Vocabulary: Class and world",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_es_1_q1', "Match the classroom words with their meaning:", [
          { en: 'whiteboard', uz: "white board" },
          { en: 'desk', uz: "desk" },
          { en: 'rubber', uz: "switch off" },
          { en: 'ruler', uz: "ruler" }
        ], "whiteboard — white board, desk — table, rubber — eraser, ruler — ruler."),
        enGl('en_es_1_q2', "Match the states:", [
          { en: 'the UK', uz: "Great Britain" },
          { en: 'Canada', uz: "Canada" },
          { en: 'Australia', uz: "Australia" },
          { en: 'Japan', uz: "Japan" }
        ], "the UK — United Kingdom. Country names are capitalized in English."),
        enGl('en_es_1_q3', "Pair the family members:", [
          { en: 'cousin', uz: "cousin" },
          { en: 'aunt', uz: "but / aunt" },
          { en: 'grandmother', uz: "grandmother" },
          { en: 'parents', uz: "parents" }
        ], "parents - parents (plural), aunt - aunt."),
        en('en_es_1_q4', "What is the English word for \"switch\"?", "I erased the error on the board: I need a ______ .", 'rubber', ['ruler', 'notebook', 'sharpener'], "rubber (American: eraser) - eraser."),
        en('en_es_1_q5', "Select the correct country:", 'Anna is from Canada. She is ______ .', 'Canadian', ['Canadan', 'Canada', 'Canadese'], "Country + -ian/-an: Canada -> Canadian."),
        en('en_es_1_q6', "Find a family member:", 'My mother’s brother is my ______ .', 'uncle', ['aunt', 'cousin', 'grandfather'], "Mother's brother is uncle."),
        en('en_es_1_q7', "Find a school subject:", "______ is my favorite subject. I love numbers and problems.", 'Maths', ['Art', 'PE', 'Geography'], "Maths — numbers and problems. PE is physical education."),
        en('en_es_1_q8', "Fill in the description:", 'My sister has got long ______ hair.', 'curly', ['curls', 'curling', 'curled'], "The adjective does not change before the noun: long curly hair.")
      ]
    },
    {
      id: 'es-2',
      title: "To be and possessive pronouns",
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_es_2_q1', "Choose the correct form:", 'I ______ a student at School No. 12.', 'am', ['is', 'are', 'be'], 'I + am, he/she/it + is, we/you/they + are.'),
        en('en_es_2_q2', "Choose the correct form:", 'My brother ______ ten years old.', 'is', ['am', 'are', 'be'], 'My brother = he -> is.'),
        en('en_es_2_q3', "Choose the correct form:", 'We ______ from Uzbekistan.', 'are', ['is', 'am', 'be'], 'We + are.'),
        en('en_es_2_q4', "Choose a pronoun:", '______ is my teacher. She is very kind.', 'She', ['He', 'It', 'They'], "About a woman - she."),
        en('en_es_2_q5', "Choose a pronoun:", 'Tom and I are friends. ______ are in Class 8.', 'We', ['They', 'You', 'He'], 'Tom and I = we.'),
        en('en_es_2_q6', "Choose a pronoun:", 'This is my bag. ______ is blue.', 'It', ['He', 'She', 'They'], "A thing (bag) is a dog."),
        en('en_es_2_q7', "Complete the short answer:", '— Are you from Tashkent? — Yes, I ______ .', 'am', ['is', 'are', 'be'], "Are you...? - Yes, I am. (pronoun + to be in short answer)"),
        en('en_es_2_q8', "Choose the correct form:", 'My parents ______ teachers.', 'are', ['is', 'am', 'be'], "parents is plural, so are.")
      ]
    },
    {
      id: 'es-3',
      title: "Have got & demonstrative pronouns",
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_es_3_q1', "The correct form of have got is:", 'I ______ got two sisters.', 'have', ['has', 'am', 'is'], 'I/you/we/they + have got; he/she/it + has got.'),
        en('en_es_3_q2', "The correct form of have got is:", 'She ______ got a new bike.', 'has', ['have', 'is', 'are'], "She (3rd person singular) + has got."),
        en('en_es_3_q3', "Choose a demonstrative pronoun:", "______ books are mine. (nearby, plural)", 'These', ['This', 'That', 'Those'], "This/these is close; that/those is long. Plural: these / those."),
        en('en_es_3_q4', "Choose a demonstrative pronoun:", "______ is my pen. (distant, singular)", 'That', ['This', 'These', 'Those'], "Unit + long = that."),
        en('en_es_3_q5', "Complete the negative sentence:", "We haven't ______ a car.", 'got', ['get', 'have', 'has'], "negation of have got: haven't got."),
        en('en_es_3_q6', "Choose a command:", '______ your books on the desk, please!', 'Put', ['To put', 'Putting', 'Puts'], "The imperative begins with the initial form of the verb: Put!"),
        en('en_es_3_q7', "Tell the time correctly:", "It's 7:15. How do you say it in English?", 'It’s quarter past seven.', ['It’s quarter to seven.', 'It’s half past seven.', 'It’s half to seven.'], "quarter past — past 15 minutes; quarter to — 15 minutes remaining."),
        en('en_es_3_q8', "Choose a possessive pronoun:", "My father's car is new. ______ color is black.", 'Its', ['It’s', 'It', 'Their'], "Possessive: dog (without apostrophe). It's = it is.")
      ]
    },
    {
      id: 'es-4',
      title: "Starter Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 30,
      questions: [
        en('en_es_4_q1', "Choose a possessive pronoun:", "______ name is Aziza. (mine)", 'My', ['I', 'Me', 'Mine'], "Possessive adjective before a noun: my name."),
        en('en_es_4_q2', "Choose a possessive pronoun:", 'This is my friend. ______ name is Bekzod.', 'His', ['Her', 'Him', 'He'], "Bekzod is a boy, that's why."),
        en('en_es_4_q3', "Choose a possessive pronoun:", "Are these ______ pence? (yours)", 'your', ['you', 'yours', 'your’s'], "Before a noun: your pence."),
        en('en_es_4_q4', "Choose the correct translation:", "\"This is my book.\"", 'This is my book.', ['This is book my.', 'This my is book.', 'This is mine book.'], "Order in English: possessive + verb + possessive + noun."),
        en('en_es_4_q5', "Choose the form to be:", 'The children ______ in the classroom.', 'are', ['is', 'am', 'be'], "children — plural -> are."),
        en('en_es_4_q6', "Choose a possessive pronoun:", 'I have got a cat. ______ name is Tom.', 'Its', ['It’s', 'His', 'Hers'], "For an animal — dog."),
        en('en_es_4_q7', "Choose the correct translation:", "\"There are twenty students in the class.\"", 'There are twenty students in the classroom.', ['There is twenty students in the classroom.', 'It has twenty students in classroom.', 'The classroom are twenty students.'], "In plural: There are + plural noun."),
        en('en_es_4_q8', "Choose the correct translation:", "\"My name is Brave.\"", 'My name is Jasur.', ["My name is Jasur.", "My name is Jasur.", "My name is Jasur."], "My name is ... — «my name is ...».")
      ]
    }
  ]
};

const enUnit1 = {
  id: 'e1',
  unitLabel: 'A2 • Unit 1',
  emoji: '⏰',
  title: 'Unit 1: From Day to Day',
  titleUz: "Day by day: Everyday life",
  desc: "Daily activities, leisure activities, places in the city; Present Simple, frequency patterns, and time prepositions (Book pages 14–29)",
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]',
  lessons: [
    {
      id: 'e1-1',
      title: "Vocabulary: Everyday affairs",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u1_1_q1', "Pair daily activities:", [
          { en: 'get up', uz: "get up" },
          { en: 'have breakfast', uz: "have breakfast" },
          { en: 'do homework', uz: "do homework" },
          { en: 'go to bed', uz: "go to sleep" }
        ], "get up - get up. Attention: go to bed, go to sleep."),
        enGl('en_u1_1_q2', "Pair leisure activities:", [
          { en: 'play football', uz: "to play football" },
          { en: 'go swimming', uz: "go swimming" },
          { en: 'ride a bike', uz: "ride a bike" },
          { en: 'listen to music', uz: "listen to music" }
        ], 'go + -ing: go swimming, go shopping, go fishing.'),
        enGl('en_u1_1_q3', "Match the places in the city:", [
          { en: 'library', uz: "library" },
          { en: 'cinema', uz: "cinema" },
          { en: 'shopping centre', uz: "the mall" },
          { en: 'museum', uz: "museum" }
        ], "library — library, shopping center — shopping center."),
        en('en_u1_1_q4', "Choose the correct verb:", "I ______ up at seven o'clock every morning.", 'get', ['gets', 'getting', 'got'], "Verbs with I do not take -s: I get up."),
        en('en_u1_1_q5', "Choose the correct verb:", 'She ______ her homework in the evening.', 'does', ['do', 'doing', 'did'], "do homework — she does homework (3rd person: does)."),
        en('en_u1_1_q6', "Choose a template:", "We go to the sports center ______ Saturday.", 'on', ['in', 'at', 'by'], "With days of the week — on: on Saturday."),
        en('en_u1_1_q7', "How do you say \"have lunch\"?", "We usually ______ at one o'clock.", 'have lunch', ['have breakfast', 'have dinner', 'have a shower'], "have breakfast / lunch / dinner — breakfast / lunch / dinner."),
        en('en_u1_1_q8', "Choose a word:", "My favorite place is the ______ — I love reading books there.", 'library', ['cinema', 'museum', 'café'], "A place to read a book is a library.")
      ]
    },
    {
      id: 'e1-2',
      title: 'Present Simple: +, –, ?',
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u1_2_q1', "Choose the correct form of the verb:", 'She ______ to school by bus.', 'goes', ['go', 'going', 'goed'], "he/she/it + verb + -s: she goes."),
        en('en_u1_2_q2', "Choose the correct form of the verb:", 'They ______ football every Sunday.', 'play', ['plays', 'playing', 'is play'], "they is plural, the verb does not take -s."),
        en('en_u1_2_q3', "Choose the negative form:", 'He ______ like fish.', 'doesn’t', ['don’t', 'isn’t', 'not'], "Negative for he/she/it: doesn't + verb."),
        en('en_u1_2_q4', "Choose a question form:", '— ______ you live in Tashkent? — Yes, I do.', 'Do', ['Does', 'Are', 'Is'], "question with you: Do you ...?"),
        en('en_u1_2_q5', "Choose the correct form of the verb:", 'My sister ______ TV in the evening.', 'watches', ['watch', 'watching', 'watchs'], "If it ends with -ch, -sh, -s, -x, -o: -es: watch -> watches."),
        en('en_u1_2_q6', "Choose the negative form:", 'We ______ get up early on Sundays.', 'don’t', ['doesn’t', 'aren’t', 'not'], "negative with we: don't + verb."),
        en('en_u1_2_q7', "Choose a question form:", '______ your brother play tennis?', 'Does', ['Do', 'Is', 'Are'], 'your brother = he -> Does ...?'),
        en('en_u1_2_q8', "Choose the correct form of the verb:", 'I ______ breakfast at 7:00.', 'have', ['has', 'having', 'haves'], 'I have; he/she has.')
      ]
    },
    {
      id: 'e1-3',
      title: "Frequency patterns & time prepositions",
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u1_3_q1', "Choose the correct sentence:", "always (always) is correctly located in which sentence?", 'I usually go to bed at ten.', ['I go usually to bed at ten.', 'I go to bed usually at ten.', 'Usually I go at ten to bed.'], "The adverb of frequency precedes the main verb: I usually go ..."),
        en('en_u1_3_q2', "Choose the correct form:", "She ______ late for school. (never)", 'is never', ['never is', 'never', 'is not never'], "after the verb to be: is never."),
        en('en_u1_3_q3', "English for \"always\":", 'I ______ do my homework after school.', 'always', ['usually', 'sometimes', 'never'], "always, usually, sometimes, never."),
        en('en_u1_3_q4', "Choose a template:", 'My birthday is ______ May.', 'in', ['on', 'at', 'by'], "By month and year — in: in May, in 2026."),
        en('en_u1_3_q5', "Choose a template:", "The lesson starts ______ 9 o'clock.", 'at', ['in', 'on', 'by'], "With exact time — at: at 9 o'clock."),
        en('en_u1_3_q6', "Choose a template:", 'We play football ______ Friday.', 'on', ['in', 'at', 'by'], "With the day of the week — on: on Friday."),
        en('en_u1_3_q7', "Complete the question:", '— ______ do you get up? — At half past six.', 'What time', ['How time', 'When time', 'What hour'], "When asking the time: What time ...?"),
        en('en_u1_3_q8', "Choose a template:", 'I go to the swimming pool ______ the afternoon.', 'in', ['on', 'at', 'by'], "in the morning / in the afternoon / in the evening, but at night.")
      ]
    },
    {
      id: 'e1-4',
      title: "Unit 1 Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u1_4_q1', "Choose the correct form of the verb:", "My mother ______ up at five o'clock.", 'gets', ['get', 'getting', 'getted'], 'my mother = she -> gets.'),
        en('en_u1_4_q2', "Choose the short answer:", '— Do you like tea? — No, I ______ .', 'don’t', ['doesn’t', 'am not', 'not'], "Do ...? short answer to the question: Yes, I do / No, I don't."),
        en('en_u1_4_q3', "Choose the correct form of the verb:", 'He ______ his homework after dinner.', 'does', ['do', 'doing', 'dos'], 'he -> does.'),
        en('en_u1_4_q4', "Choose the correct form of the verb:", 'We ______ to the cinema on Sundays.', 'go', ['goes', 'going', 'are go'], 'we -> go.'),
        en('en_u1_4_q5', "Choose the correct translation:", "\"I'm never late.\"", 'I am never late.', ['I never am late.', 'I am not never late.', 'Never I am late.'], "after the verb never to be: am never."),
        en('en_u1_4_q6', "Choose a template:", 'The film starts ______ 8 p.m.', 'at', ['in', 'on', 'of'], "By the clock — at."),
        en('en_u1_4_q7', "Choose the correct form of the verb:", 'She ______ English very well.', 'speaks', ['speak', 'speaking', 'is speak'], 'she -> speaks.'),
        en('en_u1_4_q8', "Choose a question form:", '______ your parents work in an office?', 'Do', ['Does', 'Are', 'Is'], 'your parents = they -> Do ...?')
      ]
    }
  ]
};

const enUnit2 = {
  id: 'e2',
  unitLabel: 'A2 • Unit 2',
  emoji: '🏠',
  title: 'Unit 2: Welcome Home',
  titleUz: "Welcome Home: Home and Furnishings",
  desc: "House rooms, furniture and housework; there is/are, prepositions of place, Present Continuous (Book pages 30–45)",
  color: 'purple',
  bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#8b3fd1]',
  lessons: [
    {
      id: 'e2-1',
      title: "Vocabulary: Rooms and furniture",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u2_1_q1', "Pair house rooms:", [
          { en: 'living room', uz: "hotel" },
          { en: 'bedroom', uz: "bedroom" },
          { en: 'kitchen', uz: "kitchen" },
          { en: 'bathroom', uz: "bathroom" }
        ], "living room — hotel, kitchen — kitchen."),
        enGl('en_u2_1_q2', "Pair furniture and appliances:", [
          { en: 'sofa', uz: 'divan' },
          { en: 'wardrobe', uz: "wardrobe" },
          { en: 'fridge', uz: "refrigerator" },
          { en: 'carpet', uz: "carpet" }
        ], "wardrobe — wardrobe, cupboard — kitchen shelf."),
        enGl('en_u2_1_q3', "Pair the chores:", [
          { en: 'do the washing-up', uz: "wash the dishes" },
          { en: 'make the bed', uz: "to make the bed" },
          { en: 'sweep the floor', uz: "sweep the floor" },
          { en: 'take out the rubbish', uz: "take out the trash" }
        ], "washing-up — dishes; rubbish - garbage."),
        en('en_u2_1_q4', "Choose a word:", 'We cook and eat in the ______ .', 'kitchen', ['bedroom', 'bathroom', 'garage'], "The place where food is cooked is the kitchen."),
        en('en_u2_1_q5', "Choose a word:", 'I keep my clothes in the ______ .', 'wardrobe', ['fridge', 'sink', 'mirror'], "Clothes — wardrobe."),
        en('en_u2_1_q6', "Choose a word:", 'The plates are dirty. Let’s do the ______ .', 'washing-up', ['shopping', 'beds', 'floor'], "Do the washing-up."),
        en('en_u2_1_q7', "Choose a word:", 'There is a big ______ on the floor in the living room.', 'carpet', ['curtain', 'cupboard', 'cooker'], "The carpet on the floor is carpet."),
        en('en_u2_1_q8', "How do you say \"do the laundry\"?", 'On Saturdays my mother ______ .', 'does the washing', ['does the washing-up', 'makes the bed', 'tidies up'], "do the washing do the washing-up")
      ]
    },
    {
      id: 'e2-2',
      title: "There is / There are + prepositions of place",
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u2_2_q1', "Choose the correct form:", '______ a book on the table.', 'There is', ['There are', 'It is', 'There have'], "Singular noun: There is."),
        en('en_u2_2_q2', "Choose the correct form:", '______ four chairs in the kitchen.', 'There are', ['There is', 'It is', 'There have'], "With a plural noun: There are."),
        en('en_u2_2_q3', "Choose a word:", "There aren't ______ pictures on the wall.", 'any', ['some', 'a', 'much'], "In negative and question - any."),
        en('en_u2_2_q4', "Choose a template:", "The cat is ______ the table. (under the table)", 'under', ['on', 'in', 'between'], "under — under."),
        en('en_u2_2_q5', "Choose a template:", 'The bank is ______ the shop and the café.', 'between', ['next', 'opposite', 'behind'], "between A and B — between A and B."),
        en('en_u2_2_q6', "Choose the correct form:", 'There ______ some milk in the fridge.', 'is', ['are', 'have', 'be'], "milk is an uncountable noun, so is."),
        en('en_u2_2_q7', "Choose a template:", "The lamp is ______ the bed. (by the bed)", 'next to', ['between', 'under', 'on'], "next to — next to."),
        en('en_u2_2_q8', "Choose a question form:", '______ there a TV in your room?', 'Is', ['Are', 'Have', 'Do'], "a TV — unit -> Is there ...?")
      ]
    },
    {
      id: 'e2-3',
      title: 'Present Continuous',
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u2_3_q1', "Choose the correct form:", 'Look! The baby ______ .', 'is sleeping', ['sleeps', 'sleep', 'are sleeping'], "Current action: am/is/are + verb."),
        en('en_u2_3_q2', "Choose the correct form:", 'I ______ TV now.', 'am watching', ['watch', 'watches', 'is watching'], 'I + am + watching.'),
        en('en_u2_3_q3', "Choose the correct form:", 'They ______ football at the moment.', 'are playing', ['play', 'is playing', 'plays'], 'they + are + playing.'),
        en('en_u2_3_q4', "Choose the correct form:", 'She ______ a shower right now.', 'is having', ['has', 'have', 'are having'], 'she + is + having.'),
        en('en_u2_3_q5', "Choose the negative form:", 'We ______ dinner now — we are waiting for dad.', "aren't having", ["don't have", 'not having', "isn't having"], "Present Continuous negation: aren't + verb-ing."),
        en('en_u2_3_q6', "Complete the answer:", '— What are you doing? — I ______ my homework.', 'am doing', ['do', 'does', 'are doing'], 'you -> I am doing.'),
        en('en_u2_3_q7', "Choose the correct form:", 'The children ______ in the garden now.', 'are playing', ['is playing', 'play', 'plays'], "children — plural -> are."),
        en('en_u2_3_q8', "Choose the correct form:", 'It ______ outside. Take an umbrella!', 'is raining', ['rains', 'rain', 'are raining'], "Present tense: It is raining.")
      ]
    },
    {
      id: 'e2-4',
      title: "Simple vs Continuous + Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u2_4_q1', "Fill in both blanks correctly:", 'I usually ______ tea, but today I ______ coffee.', 'drink / am drinking', ['am drinking / drink', 'drinks / am drinking', 'drink / drink'], "Habit — Present Simple, Present Time — Continuous."),
        en('en_u2_4_q2', "Choose the correct form:", 'She ______ to school every day.', 'walks', ['is walking', 'walk', 'walking'], "every day — habit, Present Simple."),
        en('en_u2_4_q3', "Choose the correct form:", 'Be quiet! The baby ______ .', 'is sleeping', ['sleeps', 'sleep', 'are sleeping'], "Now — Continuous."),
        en('en_u2_4_q4', "Choose the correct form:", "My father ______ work at 8 o'clock every morning.", 'starts', ['is starting', 'start', 'starting'], "every morning is a habit."),
        en('en_u2_4_q5', "Choose the correct form:", 'They ______ TV at the moment.', 'are watching', ['watch', 'watches', 'is watching'], 'at the moment — Continuous.'),
        en('en_u2_4_q6', "Choose the correct form:", 'We ______ to the park on Sundays.', 'go', ['are going', 'goes', 'going'], "on Sundays — custom, Present Simple."),
        en('en_u2_4_q7', "Choose the correct form:", 'Look! It ______ .', 'is snowing', ['snows', 'snow', 'are snowing'], "Look! — the present time."),
        en('en_u2_4_q8', "Choose the correct form:", 'He never ______ meat.', 'eats', ['is eating', 'eat', 'eating'], "never — habit, Present Simple; he -> eats.")
      ]
    }
  ]
};


// ==========================================
// Module: src/data/english/units35.js
// ==========================================

// ============================================================
// Registon A2 — Unit 3, Unit 4, Unit 5
// ============================================================

const enUnit3 = {
  id: 'e3',
  unitLabel: 'A2 • Unit 3',
  emoji: '🏃',
  title: 'Unit 3: Active Living',
  titleUz: "Active Life: Body and Sports",
  desc: "Body parts, physical training and sports; can/can't, style, have to and must (Book pages 46-61)",
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'e3-1',
      title: "Vocabulary: Body parts",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u3_1_q1', "Match the body parts:", [
          { en: 'shoulder', uz: "shoulder" },
          { en: 'knee', uz: "the knee" },
          { en: 'finger', uz: "finger (hand)" },
          { en: 'back', uz: "back, waist" }
        ], "shoulder — shoulder, knee — knee. Finger: finger (hand), toe (foot)."),
        enGl('en_u3_1_q2', "Match the verbs of sport and action:", [
          { en: 'run', uz: "to run" },
          { en: 'jump', uz: "to jump" },
          { en: 'climb', uz: "to scramble out" },
          { en: 'swim', uz: "to swim" }
        ], "climb — climb, for example climb a mountain."),
        enGl('en_u3_1_q3', "Pair sports:", [
          { en: 'play basketball', uz: "to play basketball" },
          { en: 'do exercise', uz: "to practice" },
          { en: 'ride a bike', uz: "ride a bike" },
          { en: 'go running', uz: "go for a run" }
        ], "Game sports: play; exercises: do; go + -ing: go running."),
        en('en_u3_1_q4', "Choose a word:", 'I have five ______ on each hand.', 'fingers', ['knees', 'shoulders', 'toes'], "Five fingers on the hand."),
        en('en_u3_1_q5', "Choose a word:", 'You have 32 ______ in your mouth.', 'teeth', ['tooths', 'toothes', 'teeths'], "tooth — singular, teeth — plural."),
        en('en_u3_1_q6', "Choose a verb:", "My brother can ______ 100 meters in 12 seconds.", 'run', ['runs', 'running', 'ran'], "can + the initial form of the verb."),
        en('en_u3_1_q7', "Choose a word:", 'Football, tennis and swimming are all ______ .', 'sports', ['hobbies', 'homeworks', 'houseworks'], "types of sports - sports."),
        en('en_u3_1_q8', "Choose a word:", 'After running I can feel my heart in my ______ .', 'chest', ['finger', 'toe', 'hair'], "Chest - chest.")
      ]
    },
    {
      id: 'e3-2',
      title: "can / can't + manner of speaking",
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u3_2_q1', "Choose the correct form:", 'I ______ swim very well.', 'can', ['can to', 'cans', 'canning'], "The verb can't take -to after can: can swim."),
        en('en_u3_2_q2', "Choose the negative form:", 'He ______ play the piano.', 'can’t', ["don't can", 'not can', 'can not to'], "Negation: can't (cannot) + verb."),
        en('en_u3_2_q3', "Choose a question form:", '______ you ride a bike?', 'Can', ['Do can', 'Are', 'Have'], "can question comes to mind: Can you ...?"),
        en('en_u3_2_q4', "Choose the short answer:", '— Can she dance? — Yes, she ______ .', 'can', ['does', 'is', 'cans'], "can: Yes, she can."),
        en('en_u3_2_q5', "Choose a recipe:", 'He speaks English very ______ .', 'well', ['good', 'goodly', 'better'], "The verb is determined by the verb: speaks well."),
        en('en_u3_2_q6', "Choose a recipe:", 'The turtle moves ______ .', 'slowly', ['slow', 'slowness', 'slowing'], "Adjective + -ly = attitude: slow -> slowly."),
        en('en_u3_2_q7', "Choose a recipe:", 'She is a ______ dancer. She dances ______ .', 'good / well', ['well / good', 'good / good', 'well / well'], "Adjective (good) before noun, adverb (well) before verb."),
        en('en_u3_2_q8', "Choose the correct sentence:", "\"I can ride a bike, but I can't swim.\"", 'I can ride a bike, but I can’t swim.', ['I can to ride a bike, but I can’t to swim.', "I can ride a bike, but I can't swim.", 'I cans ride a bike, but I can’t swim.'], "The verb does not change after can/can't.")
      ]
    },
    {
      id: 'e3-3',
      title: 'have to / must',
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u3_3_q1', "Choose the correct form:", 'I ______ wear a school uniform every day.', 'have to', ['has to', 'having to', 'have'], 'I/you/we/they + have to; he/she/it + has to.'),
        en('en_u3_3_q2', "Choose the correct form:", 'She ______ get up early on Mondays.', 'has to', ['have to', 'haves to', 'have'], 'she -> has to.'),
        en('en_u3_3_q3', "Choose the negative form:", 'We ______ go to school on Sundays.', "don't have to", ["haven't to", "doesn't have to", "mustn't to"], "negation of have to: don't have to (do not have to)."),
        en('en_u3_3_q4', "Select a rule:", 'You ______ smoke here. It’s a hospital!', 'mustn’t', ["don't have to", 'must', "haven't to"], "mustn't - strictly prohibited."),
        en('en_u3_3_q5', "Select a rule:", 'You ______ be quiet in the library.', 'must', ['mustn’t', "don't have to", 'can’t to'], "must — mandatory/rule."),
        en('en_u3_3_q6', "Choose a meaning:", "\"You don't have to come.\" - what does that mean?", "You don't have to come.", ["You can't come.", "You must come.", "Of course you should come."], "don't have to — it's not necessary; mustn't - impossible."),
        en('en_u3_3_q7', "Choose the correct form:", 'My father ______ work at weekends.', "doesn't have to", ["don't have to", "not yet", "mustn't to"], "my father = he -> doesn't have to."),
        en('en_u3_3_q8', "Choose the correct sentence:", "\"After class, I have to do my homework.\"", 'I have to do my homework after the lesson.', ['I have to doing my homework after the lesson.', 'I has to do my homework after the lesson.', 'I must to do my homework after the lesson.'], "have to + verb; to is not used after must.")
      ]
    },
    {
      id: 'e3-4',
      title: "Unit 3 Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u3_4_q1', "Choose the correct form:", 'My sister ______ swim when she was five.', 'could', ['can', 'cans', 'is can'], "Past tense ability: could."),
        en('en_u3_4_q2', "Choose a word:", "Touch your ______ with your hand. (your leg)", 'foot', ['knee', 'shoulder', 'head'], "Foot - foot (plural: feet)."),
        en('en_u3_4_q3', "Choose a recipe:", 'Please speak ______ , I can’t hear you.', 'loudly', ['loud', 'loudness', 'louding'], "Adjective + -ly: loud -> loudly."),
        en('en_u3_4_q4', "Choose the correct form:", 'You ______ wear a helmet when you ride a motorbike.', 'must', ['mustn’t', "don't have to", 'can’t to'], "A safety rule is a must."),
        en('en_u3_4_q5', "Choose the correct form:", 'They ______ do sport at school twice a week.', 'have to', ['has to', 'haves to', 'having to'], 'they -> have to.'),
        en('en_u3_4_q6', "Choose the answer to the question:", '— Can you play chess? — No, I ______ .', 'can’t', ['don’t', 'am not', 'not can'], 'Can ...? — No, I can’t.'),
        en('en_u3_4_q7', "Choose the correct sentence:", "\"He runs very fast.\"", 'He runs very fast.', ['He runs very fastly.', 'He run very fast.', 'He is run very fast.'], "fast can be both an adverb and an adjective; There is no \"fastly\"."),
        en('en_u3_4_q8', "Choose a word:", 'Basketball, volleyball and football are ______ games.', 'team', ['teams', 'single', 'alone'], "Team games - team games.")
      ]
    }
  ]
};

const enUnit4 = {
  id: 'e4',
  unitLabel: 'A2 • Unit 4',
  emoji: '✈️',
  title: 'Unit 4: On the Move',
  titleUz: "On the Road: Travel and Transportation",
  desc: "Transport, travel words; Past Simple (was/were, there was/were), correct and incorrect verbs, could (Book pages 62-77)",
  color: 'yellow',
  bannerBg: 'bg-gradient-to-r from-[#ffc800] to-[#e6a800]',
  lessons: [
    {
      id: 'e4-1',
      title: "Vocabulary: Transport and travel",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u4_1_q1', "Pair the types of transport:", [
          { en: 'train', uz: "train" },
          { en: 'plane', uz: "plane" },
          { en: 'ship', uz: "ship" },
          { en: 'underground', uz: 'metro' }
        ], "underground (metro) — an underground train."),
        enGl('en_u4_1_q2', "Match the travel words:", [
          { en: 'ticket', uz: "ticket" },
          { en: 'luggage', uz: "luggage, baggage" },
          { en: 'passport', uz: "passport" },
          { en: 'journey', uz: "journey, road" }
        ], "luggage - cannot be counted: much luggage, not «luggages»."),
        enGl('en_u4_1_q3', "Pair the verbs:", [
          { en: 'arrive', uz: "to arrive" },
          { en: 'leave', uz: "to leave" },
          { en: 'book', uz: "to occupy" },
          { en: 'catch', uz: "catch up (transportation)" }
        ], "catch a bus — catch a bus."),
        en('en_u4_1_q4', "Choose a word:", 'You need a ______ to travel to another country.', 'passport', ['ticket office', 'luggage', 'platform'], "A passport is required to travel abroad."),
        en('en_u4_1_q5', "Choose a word:", 'We waited for the train on the ______ .', 'platform', ['airport', 'garage', 'harbour'], "The place where the train is waiting is the platform."),
        en('en_u4_1_q6', "Choose a word:", 'A ______ is a journey by plane.', 'flight', ['drive', 'ride', 'walk'], "Travel by plane — flight."),
        en('en_u4_1_q7', "Choose a word:", 'I ______ the bus at 7:30 every morning.', 'catch', ['book', 'arrive', 'leave'], "Catching up to transport — catch."),
        en('en_u4_1_q8', "Choose a word:", 'The train ______ at the station at 9:15.', 'arrives', ['arrive', 'arriving', 'is arrive'], "3rd person singular: arrives.")
      ]
    },
    {
      id: 'e4-2',
      title: 'Past Simple: was / were',
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u4_2_q1', "Choose the correct form:", 'I ______ at home yesterday evening.', 'was', ['were', 'am', 'been'], 'I/he/she/it + was.'),
        en('en_u4_2_q2', "Choose the correct form:", 'They ______ in Samarkand last summer.', 'were', ['was', 'are', 'be'], 'we/you/they + were.'),
        en('en_u4_2_q3', "Choose the negative form:", 'She ______ at school yesterday — she was ill.', 'wasn’t', ['weren’t', 'isn’t', 'didn’t'], "she + wasn't."),
        en('en_u4_2_q4', "Choose a question form:", '______ you at the cinema last night?', 'Were', ['Was', 'Did', 'Are'], 'you + Were ...?'),
        en('en_u4_2_q5', "Choose the correct form:", 'There ______ two tickets in my bag.', 'were', ['was', 'are', 'is'], "two tickets — plural -> there were."),
        en('en_u4_2_q6', "Choose the correct form:", 'There ______ a big queue at the airport.', 'was', ['were', 'are', 'have'], "a big queue — unit -> there was."),
        en('en_u4_2_q7', "Choose the correct translation:", "\"Yesterday I was in the library.\"", 'I was at the library yesterday.', ['I were at the library yesterday.', 'I am at the library yesterday.', 'I was in library yesterday.'], 'was + at the library.'),
        en('en_u4_2_q8', "Choose the correct form:", '— Where ______ you last weekend?', 'were', ['was', 'did', 'are'], 'you -> were.')
      ]
    },
    {
      id: 'e4-3',
      title: "Past Simple: correct and incorrect verbs",
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u4_3_q1', "Choose the correct form of the verb:", 'We ______ to Bukhara last year.', 'went', ['goed', 'go', 'gone'], "go -> went (incorrect verb)."),
        en('en_u4_3_q2', "Choose the correct form of the verb:", 'She ______ a new dress yesterday.', 'bought', ['buyed', 'buys', 'buy'], 'buy -> bought.'),
        en('en_u4_3_q3', "Choose the correct form of the verb:", 'They ______ football on Saturday.', 'played', ['play', 'plaied', 'playing'], "Correct verb: play + -ed."),
        en('en_u4_3_q4', "Choose the correct form of the verb:", 'I ______ my homework an hour ago.', 'did', ['doed', 'do', 'done'], 'do -> did.'),
        en('en_u4_3_q5', "Choose the negative form:", 'He ______ come to the party.', 'didn’t', ['doesn’t', 'wasn’t', 'not'], "Past Simple negative: didn't + verb (full form)."),
        en('en_u4_3_q6', "Choose a question form:", '______ you see the match last night?', 'Did', ['Do', 'Were', 'Was'], "Past Simple question: Did + verb."),
        en('en_u4_3_q7', "Choose the correct form of the verb:", 'We ______ a lot of photos in Registan.', 'took', ['taked', 'take', 'taken'], 'take -> took.'),
        en('en_u4_3_q8', "Choose the correct form of the verb:", 'My mother ______ dinner for the whole family.', 'cooked', ['cook', 'cooks', 'cooking'], 'cook + -ed.')
      ]
    },
    {
      id: 'e4-4',
      title: "could / couldn't + Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u4_4_q1', "Choose the correct form:", 'When I was five, I ______ read but I ______ write.', "could / couldn't", ['can / can’t', 'could / can’t', 'can / couldn’t'], "Low tense: could / couldn't."),
        en('en_u4_4_q2', "Choose the correct form of the verb:", 'We ______ a taxi to the airport.', 'took', ['taked', 'take', 'taken'], 'take -> took.'),
        en('en_u4_4_q3', "Choose the correct form:", 'There ______ many people at the station yesterday.', 'were', ['was', 'are', 'is'], "many people — plural -> were."),
        en('en_u4_4_q4', "Choose a template:", 'We arrived ______ Tashkent at night.', 'in', ['at', 'to', 'on'], "arrive in + city/state; arrive at + building/place."),
        en('en_u4_4_q5', "Choose a question form:", '______ did you go last summer?', 'Where', ['What', 'When', 'Who'], "Location request — Where."),
        en('en_u4_4_q6', "Choose the correct form of the verb:", 'She ______ her ticket at home.', 'left', ['leaved', 'leave', 'leaving'], 'leave -> left.'),
        en('en_u4_4_q7', "Choose the negative form:", 'I ______ like the film yesterday.', 'didn’t', ['don’t', 'wasn’t', 'haven’t'], "Low negative: didn't."),
        en('en_u4_4_q8', "Choose the correct translation:", "\"I went to Bukhara by train.\"", 'I went to Bukhara by train.', ['I go to Bukhara by train.', 'I went to Bukhara on train.', 'I did went to Bukhara by train.'], "By transport: by train; go -> went.")
      ]
    }
  ]
};

const enUnit5 = {
  id: 'e5',
  unitLabel: 'A2 • Unit 5',
  emoji: '🎬',
  title: 'Unit 5: Stories',
  titleUz: "Stories: Professions, cinema and art",
  desc: "Professions, jobs and arts; Past Simple vs Past Continuous, when/while (Book pages 78–93)",
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]',
  lessons: [
    {
      id: 'e5-1',
      title: "Vocabulary: Professions and arts",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u5_1_q1', "Match the occupations:", [
          { en: 'actor', uz: "actor" },
          { en: 'director', uz: "director" },
          { en: 'painter', uz: "artist" },
          { en: 'scientist', uz: "scientist" }
        ], "actor - actor, director - director."),
        enGl('en_u5_1_q2', "Pair jobs:", [
          { en: 'cinema', uz: "cinema" },
          { en: 'hospital', uz: "hospital" },
          { en: 'laboratory', uz: "laboratory" },
          { en: 'garage', uz: "car workshop" }
        ], 'mechanic works in a garage; scientist works in a laboratory.'),
        enGl('en_u5_1_q3', "Match the art words:", [
          { en: 'orchestra', uz: "orchestra" },
          { en: 'band', uz: "music group" },
          { en: 'novel', uz: 'roman' },
          { en: 'play', uz: "performance" }
        ], "novel — novel, play — performance (for theater)."),
        en('en_u5_1_q4', "Choose a profession:", 'A ______ plays roles in films and theatre.', 'actor', ['director', 'painter', 'dentist'], "A role player is an actor."),
        en('en_u5_1_q5', "Choose a profession:", 'A ______ takes care of your teeth.', 'dentist', ['nurse', 'mechanic', 'singer'], "A dentist is a dentist."),
        en('en_u5_1_q6', "Choose a profession:", 'A ______ writes for a newspaper.', 'journalist', ['pianist', 'engineer', 'driver'], "A writer for a newspaper is a journalist."),
        en('en_u5_1_q7', "Choose a workplace:", "A musician records songs in a ______.", 'recording studio', ['garage', 'laboratory', 'hospital'], "The place of songwriting is a recording studio."),
        en('en_u5_1_q8', "Choose a word:", 'He plays the guitar in a ______ .', 'band', ['novel', 'play', 'studio'], "The band is busy.")
      ]
    },
    {
      id: 'e5-2',
      title: 'Past Simple vs Past Continuous',
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u5_2_q1', "Choose the correct form:", "At 8 o'clock yesterday I ______ dinner.", 'was having', ["had", 'were having', 'am having'], "Work that continued at a certain time — Past Continuous."),
        en('en_u5_2_q2', "Choose the correct form:", 'They ______ TV when the phone rang.', 'were watching', ['watched', 'was watching', 'watch'], "Work in progress: were watching."),
        en('en_u5_2_q3', "Choose the correct form:", 'While she ______ , her brother was playing.', 'was reading', ['read', 'were reading', 'reads'], 'While + Past Continuous.'),
        en('en_u5_2_q4', "Choose the correct form:", 'I ______ my leg while I was skiing.', 'broke', ['was breaking', 'break', 'broken'], "Short completed work — Past Simple: broke."),
        en('en_u5_2_q5', "Choose the correct form:", 'It ______ when we left the house.', 'was raining', ['rained', 'were raining', 'rains'], "Background state — was raining."),
        en('en_u5_2_q6', "Choose the correct form:", 'When I saw him, he ______ a book.', 'was reading', ['read', 'reads', 'were reading'], "Work in progress at the time of viewing."),
        en('en_u5_2_q7', "Choose the correct form:", 'We ______ to music when the lights went out.', 'were listening', ['listened', 'was listening', 'listen'], 'we + were + -ing.'),
        en('en_u5_2_q8', "Choose the correct translation:", "\"When I entered the house, my mother was cooking.\"", 'When I came home, my mother was cooking.', ['When I came home, my mother cooked.', 'When I was coming home, my mother cooked.', 'When I come home, my mother was cooking.'], "Short work — came, background — was cooking.")
      ]
    },
    {
      id: 'e5-3',
      title: 'when / while',
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u5_3_q1', "Choose a connector:", '______ I was walking home, I met an old friend.', 'While', ['When', 'During', 'As soon'], "while + continuous work (Past Continuous)."),
        en('en_u5_3_q2', "Choose a connector:", 'I was cooking ______ the telephone rang.', 'when', ['while', 'during', 'that'], "when + short completed work (Past Simple)."),
        en('en_u5_3_q3', "Choose a connector:", 'She called me ______ I was doing my homework.', 'while', ['when', 'during', 'until'], 'while + Past Continuous.'),
        en('en_u5_3_q4', "Choose a connector:", '______ he opened the door, the cat ran out.', 'When', ['While', 'During', 'Since'], 'when + Past Simple.'),
        en('en_u5_3_q5', "Choose the correct sentence:", "\"He fell asleep while reading.\"", 'He fell asleep while he was reading a book.', ['He fell asleep while he read a book.', 'He was falling asleep while he read a book.', 'He fell asleep when he was reading a book.'], "while + was reading; main work — fell asleep."),
        en('en_u5_3_q6', "Choose a connector:", 'We were playing football ______ it started to rain.', 'when', ['while', 'during', 'because'], "when + short event."),
        en('en_u5_3_q7', "Choose a word:", '______ the film, I fell asleep.', 'During', ['While', 'When', 'Between'], "With a noun — during; with the verb - while/when."),
        en('en_u5_3_q8', "Choose the correct sentence:", "\"While they were sailing, a ship was seen.\"", 'They saw a ship while they were swimming.', ['They saw a ship while they swam.', 'They were seeing a ship while they swam.', 'They saw a ship when they were swim.'], 'while + were swimming.')
      ]
    },
    {
      id: 'e5-4',
      title: "Unit 5 Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u5_4_q1', "Choose the correct form:", 'At 10 p.m. last night I ______ .', 'was sleeping', ['slept', 'am sleeping', 'were sleeping'], "A work in progress at that time."),
        en('en_u5_4_q2', "Choose a profession:", 'A ______ makes and repairs machines.', 'mechanic', ['singer', 'actor', 'dentist'], "Car repairer — mechanic."),
        en('en_u5_4_q3', "Choose the correct form:", 'She ______ when I called her.', 'was studying', ['studied', 'studies', 'were studying'], "called — short work, studying — continuous."),
        en('en_u5_4_q4', "Choose a connector:", 'I broke my arm ______ I was playing basketball.', 'while', ['when', 'during', 'so'], 'while + Past Continuous.'),
        en('en_u5_4_q5', "Choose the correct form:", 'We ______ the museum last Sunday.', 'visited', ['were visiting', 'visit', 'visiting'], "last Sunday — completed work: Past Simple."),
        en('en_u5_4_q6', "Choose a word:", 'A ______ writes novels and stories.', 'writer', ['director', 'pianist', 'nurse'], "Writer — writer."),
        en('en_u5_4_q7', "Choose the correct sentence:", "\"He came in while I was watching TV.\"", 'He came in while I was watching TV.', ['He came in while I watched TV.', 'He was coming in while I watched TV.', 'He came in during I was watching TV.'], 'while + was watching.'),
        en('en_u5_4_q8', "Choose the correct form:", 'They ______ home at midnight.', 'got', ['were getting', 'get', 'getting'], "Complete action — Goth.")
      ]
    }
  ]
};


// ==========================================
// Module: src/data/english/units68.js
// ==========================================

// ============================================================
// Registon A2 — Unit 6, Unit 7, Unit 8
// ============================================================

const enUnit6 = {
  id: 'e6',
  unitLabel: 'A2 • Unit 6',
  emoji: '🍎',
  title: 'Unit 6: Fabulous Food!',
  titleUz: "Delicious food: Food and drink",
  desc: "Dictionary of food and drink; countable/uncountable nouns, some/any, how much/how many, should/shouldn’t (Book pages 94–109)",
  color: 'purple',
  bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#8b3fd1]',
  lessons: [
    {
      id: 'e6-1',
      title: "Vocabulary: Food and drink",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u6_1_q1', "Pair the fruits and vegetables:", [
          { en: 'apple', uz: "apple" },
          { en: 'carrot', uz: "carrot" },
          { en: 'onion', uz: "onion" },
          { en: 'strawberry', uz: "strawberry" }
        ], "carrot, onion."),
        enGl('en_u6_1_q2', "Pair foods:", [
          { en: 'bread', uz: 'non' },
          { en: 'butter', uz: "butter" },
          { en: 'cheese', uz: "cheese" },
          { en: 'honey', uz: "honey" }
        ], "butter — butter, honey — honey."),
        enGl('en_u6_1_q3', "Drink and food pairing:", [
          { en: 'fizzy drink', uz: "carbonated drink" },
          { en: 'yoghurt', uz: "yogurt, yogurt" },
          { en: 'pasta', uz: "pasta" },
          { en: 'chips', uz: "french fries" }
        ], "fizzy drink — carbonated drink."),
        en('en_u6_1_q4', "Choose a word:", "We need some ______ for the salad. (cucumber)", 'cucumber', ['cabbage', 'pepper', 'pear'], "Cucumber - cucumber."),
        en('en_u6_1_q5', "Choose a word:", 'I would like a glass of ______ water.', 'mineral', ['meal', 'dish', 'plate'], 'Mineral suv — mineral water.'),
        en('en_u6_1_q6', "Choose a word:", 'For breakfast I usually eat ______ with milk.', 'cereal', ['oil', 'salt', 'pepper'], "Cereal with milk for breakfast."),
        en('en_u6_1_q7', "Choose a word:", 'Fish, chicken and eggs are good sources of ______ .', 'protein', ['sugar', 'salt', 'fat'], "Protein is protein."),
        en('en_u6_1_q8', "Choose a word:", 'This soup is too ______ — please add some salt.', 'tasteless', ['tasty', 'sweet', 'spicy'], "Saltless — tasteless.")
      ]
    },
    {
      id: 'e6-2',
      title: "Countable and uncountable nouns",
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u6_2_q1', "Choose the correct form:", 'I would like ______ apple, please.', 'an', ['a', 'some', 'any'], "Starts with a vowel sound: an apple."),
        en('en_u6_2_q2', "Choose the correct form:", 'There is ______ bread on the table.', 'some', ['a', 'an', 'many'], "With an uncountable noun — some bread."),
        en('en_u6_2_q3', "Choose the correct form:", 'How ______ sugar do you want?', 'much', ['many', 'a', 'few'], "Uncountable noun: how much."),
        en('en_u6_2_q4', "Choose the correct form:", 'How ______ eggs are there in the fridge?', 'many', ['much', 'a', 'some'], "Countable plural: how many."),
        en('en_u6_2_q5', "Choose the correct form:", "We haven't got ______ milk.", 'any', ['some', 'a', 'many'], "In the negative sentence - any."),
        en('en_u6_2_q6', "Which word doesn't count?", "Which of the following words is an uncountable noun?", 'rice', ['egg', 'tomato', 'banana'], "rice — rice (not counted): some rice."),
        en('en_u6_2_q7', "Choose the correct form:", 'I have got ______ oranges and ______ cheese.', 'some / some', ['some / a', 'a / some', 'many / much'], "With plural and uncountable noun — some."),
        en('en_u6_2_q8', "Choose the correct sentence:", "\"I drank a glass of water.\"", 'I drank a glass of water.', ['I drank a water.', 'I drank some waters.', 'I drank a glass of a water.'], "Measure for an uncountable noun: a glass of water.")
      ]
    },
    {
      id: 'e6-3',
      title: 'a lot of, much, many',
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u6_3_q1', "Choose the correct form:", 'There are ______ tomatoes in the garden.', 'a lot of', ['much', 'a', 'any'], "A lot of is used with a plural noun."),
        en('en_u6_3_q2', "Choose the correct form:", "I don't drink ______ coffee.", 'much', ['many', 'a', 'few'], "Uncountable noun in negative - much."),
        en('en_u6_3_q3', "Choose the correct form:", "She doesn't have ______ friends at school.", 'many', ['much', 'a', 'some'], "The plural noun is negative - many."),
        en('en_u6_3_q4', "Choose the correct form:", 'There is ______ milk in the fridge.', 'a lot of', ['many', 'a', 'an'], "a lot of also works with uncountable nouns."),
        en('en_u6_3_q5', "Choose the correct form:", 'How ______ water should I drink every day?', 'much', ['many', 'a', 'few'], "water — uncountable -> much."),
        en('en_u6_3_q6', "Choose the correct form:", 'I have ______ homework today.', 'a lot of', ['many', 'a', 'an'], "homework is not counted, a lot of is used."),
        en('en_u6_3_q7', "Choose the correct form:", "There aren't ______ chairs in the kitchen.", 'many', ['much', 'a', 'some'], "chairs — plural, negative -> many."),
        en('en_u6_3_q8', "Choose the correct sentence:", "\"There is some milk in the fridge.\"", 'There is a little milk in the fridge.', ['There is a few milk in the fridge.', 'There are a little milk in the fridge.', 'There is many milk in the fridge.'], "a little - \"a little\" with an uncountable noun.")
      ]
    },
    {
      id: 'e6-4',
      title: "should / shouldn't + Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u6_4_q1', "Choose a tip:", 'You look tired. You ______ go to bed.', 'should', ['shouldn’t', 'mustn’t', 'aren’t'], "For advice — should."),
        en('en_u6_4_q2', "Choose a tip:", 'You ______ eat too much sugar.', 'shouldn’t', ['should', 'must', "don't should"], "For a bad habit — shouldn't."),
        en('en_u6_4_q3', "Choose the correct form:", 'How ______ bananas do we need?', 'many', ['much', 'a', 'some'], "bananas — plural -> many."),
        en('en_u6_4_q4', "Choose the correct form:", 'There is ______ sugar in my tea.', 'some', ['many', 'a', 'an'], "sugar — not counted -> some."),
        en('en_u6_4_q5', "Choose a word:", 'A ______ is a small meal you eat between meals.', 'snack', ['dish', 'menu', 'recipe'], "Light food - snack."),
        en('en_u6_4_q6', "Choose the correct form:", "We haven't got ______ bread for sandwiches.", 'any', ['some', 'many', 'a'], "Denial: haven't got any."),
        en('en_u6_4_q7', "Choose a tip:", 'You ______ drink more water in summer.', 'should', ['shouldn’t', 'mustn’t', 'don’t'], "Helpful advice — should."),
        en('en_u6_4_q8', "Choose the correct sentence:", "\"I must eat fruit every day.\"", 'I should eat fruit every day.', ['I should to eat fruit every day.', 'I should eating fruit every day.', 'I should eats fruit every day.'], "should + the initial form of the verb.")
      ]
    }
  ]
};

const enUnit7 = {
  id: 'e7',
  unitLabel: 'A2 • Unit 7',
  emoji: '🗓️',
  title: 'Unit 7: Making Plans',
  titleUz: "Plans: Future",
  desc: "Free time plans and offers; be going to, will/won't, Present Continuous (Book pages 100-107)",
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'e7-1',
      title: "Vocabulary: Plans and proposals",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u7_1_q1', "Pair leisure activities:", [
          { en: 'go bowling', uz: "to play bowling" },
          { en: 'have a barbecue', uz: "to have a barbecue" },
          { en: 'go sightseeing', uz: "sightseeing" },
          { en: 'go camping', uz: "to rest in a tent" }
        ], "go sightseeing - see the sights of the city."),
        enGl('en_u7_1_q2', "Pair nature and sports activities:", [
          { en: 'go mountain biking', uz: "mountain biking" },
          { en: 'play beach volleyball', uz: "to play beach volleyball" },
          { en: 'go fishing', uz: "go fishing" },
          { en: 'stay at home', uz: "stay at home" }
        ], 'go + -ing: go fishing, go camping, go sightseeing.'),
        enGl('en_u7_1_q3', "Match the prepositional phrases:", [
          { en: 'How about ...?', uz: '...-chi?' },
          { en: 'Do you want to ...?', uz: "do you want ..." },
          { en: 'Sure, that sounds great!', uz: "Definitely a great idea!" },
          { en: 'Sorry, I can’t.', uz: "I'm sorry, I can't come." }
        ], "How about + verb: How about going bowling?"),
        en('en_u7_1_q4', "Complete the offer:", 'How about ______ to the cinema tonight?', 'going', ['go', 'to go', 'goes'], "How about + verb-ing."),
        en('en_u7_1_q5', "Choose the answer:", '— Do you want to come with us? — ______ , I’d love to!', 'Sure', ['Sorry', 'No', 'Not'], "Consent: Sure! / That sounds great!"),
        en('en_u7_1_q6', "Choose a word:", 'We are going to ______ a barbecue on Sunday.', 'have', ['do', 'make', 'take'], "have a barbecue"),
        en('en_u7_1_q7', "Choose a word:", 'I’m ______ at home this weekend — I have a lot of homework.', 'staying', ['going', 'playing', 'having'], "stay at home"),
        en('en_u7_1_q8', "Choose an offer:", "\"How about going to the movies?\"", 'How about going to the cinema?', ['How about go to the cinema?', 'How about to go to the cinema?', 'What about go cinema?'], 'How about + -ing.')
      ]
    },
    {
      id: 'e7-2',
      title: 'be going to',
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u7_2_q1', "Choose the correct form:", 'I ______ visit my grandmother tomorrow.', 'am going to', ['is going to', 'going to', 'am go to'], "Plan: am/is/are + going to + verb."),
        en('en_u7_2_q2', "Choose the correct form:", 'She ______ study medicine next year.', 'is going to', ['am going to', 'are going to', 'going to'], 'she -> is going to.'),
        en('en_u7_2_q3', "Choose the correct form:", 'They ______ play football on Saturday.', 'are going to', ['is going to', 'am going to', 'goes to'], 'they -> are going to.'),
        en('en_u7_2_q4', "Choose the negative form:", 'We ______ travel this summer.', "aren't going to", ["don't go to", "isn't going to", 'not going to'], "Negation: aren't going to."),
        en('en_u7_2_q5', "Choose a question form:", '______ you going to buy a new phone?', 'Are', ['Do', 'Is', 'Will'], 'Are you going to ...?'),
        en('en_u7_2_q6', "Choose the correct form:", 'Look at those clouds! It ______ rain.', 'is going to', ['is raining', 'goes to', 'are going to'], "Prophecy based on evidence — be going to."),
        en('en_u7_2_q7', "Choose the correct sentence:", "\"I want to read a book tomorrow.\"", 'I am going to read a book tomorrow.', ['I am going read a book tomorrow.', 'I going to read a book tomorrow.', 'I am go to read a book tomorrow.'], "going to + verb."),
        en('en_u7_2_q8', "Choose the correct form:", '— What ______ you going to do? — I’m going to rest.', 'are', ['is', 'do', 'will'], 'you -> are.')
      ]
    },
    {
      id: 'e7-3',
      title: "will / won't & present for future",
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u7_3_q1', "Choose the correct form:", 'I think it ______ rain tomorrow.', 'will', ['is going to', 'will to', 'wills'], "Will is usually used with \"I think...\"."),
        en('en_u7_3_q2', "Choose the correct form:", "Don't worry, I ______ help you.", 'will', ['am', 'going', 'wills'], "Decision/proposal — will."),
        en('en_u7_3_q3', "Choose the negative form:", 'She ______ come to the party. She is ill.', 'won’t', ['don’t', 'isn’t', 'not will'], "negation of will — won't."),
        en('en_u7_3_q4', "Choose the correct form:", "We ______ meet at the café at six. (agreed plan)", 'are meeting', ['meet', 'will meet', 'meeting'], "A definite plan is Present Continuous."),
        en('en_u7_3_q5', "Choose the correct form:", "The train ______ at 7:15 tomorrow. (table)", 'leaves', ['is leaving', 'will leaving', 'leave'], "According to the schedule — Present Simple."),
        en('en_u7_3_q6', "Choose the correct form:", '— I can’t open the door. — I ______ help you!', 'will', ['am going to be', 'going to', 'am'], "The decision made now is will."),
        en('en_u7_3_q7', "Choose the difference:", "Which sentence refers to an agreed upon plan?", 'I’m seeing the dentist at 10 tomorrow.', ['I will see the dentist one day.', 'I think I will see the dentist.', 'I should see the dentist.'], "Present Continuous is a plan agreed upon at a specific time."),
        en('en_u7_3_q8', "Choose the correct sentence:", "\"I won't go to school tomorrow.\"", 'I won’t go to school tomorrow.', ["I don't go to school tomorrow.", 'I won’t to go to school tomorrow.', 'I not will go to school tomorrow.'], "won't + verb.")
      ]
    },
    {
      id: 'e7-4',
      title: "Unit 7 Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u7_4_q1', "Choose the correct form:", 'Next weekend we ______ go camping.', 'are going to', ['is going to', 'am going to', 'going to'], 'we -> are going to.'),
        en('en_u7_4_q2', "Choose the answer:", '— How about playing tennis? — ______ .', 'That sounds great!', ['Not at all.', "I don't play.", 'You are welcome.'], "Agree to the offer: That sounds great!"),
        en('en_u7_4_q3', "Choose the correct form:", 'I promise I ______ call you tonight.', 'will', ['am', 'going', 'wills'], "Promise - will."),
        en('en_u7_4_q4', "Choose the correct form:", 'She ______ have a party on her birthday.', 'is going to', ['are going to', 'going to', 'is go to'], 'she -> is going to.'),
        en('en_u7_4_q5', "Choose the correct form:", 'Hurry up! The film ______ at 8:00.', 'starts', ['is starting', 'start', 'will starts'], "Table — Present Simple."),
        en('en_u7_4_q6', "Choose the correct form:", '— ______ you going to join us? — Yes, I am.', 'Are', ['Do', 'Is', 'Will'], 'Are you going to ...?'),
        en('en_u7_4_q7', "Choose a word:", 'We are going ______ in the mountains this summer.', 'mountain biking', ['bowling', 'shopping', 'sightseeing'], "Mountain biking is mountain biking."),
        en('en_u7_4_q8', "Choose the correct sentence:", "\"He will work tomorrow.\" (prediction)", 'I think she will work tomorrow.', ['I think she is work tomorrow.', 'I think she wills work tomorrow.', 'I think she working tomorrow.'], "will + verb.")
      ]
    }
  ]
};

const enUnit8 = {
  id: 'e8',
  unitLabel: 'A2 • Unit 8',
  emoji: '🤝',
  title: 'Unit 8: Making a Difference',
  titleUz: "Making a difference: Support and community",
  desc: "Glossary of charity, volunteerism and community; Present Perfect (have/has + V3), ever/never, just/already/yet (Book pages 108–123)",
  color: 'purple',
  bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#8b3fd1]',
  lessons: [
    {
      id: 'e8-1',
      title: "Vocabulary: Charity and community",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u8_1_q1', "Match the team words:", [
          { en: 'volunteer', uz: "volunteer" },
          { en: 'donation', uz: "donation, gift" },
          { en: 'community', uz: "community, neighborhood" },
          { en: 'neighbourhood', uz: "neighborhood, street" }
        ], "volunteer — volunteer assistant, donation — charity."),
        enGl('en_u8_1_q2', "Match the problem words:", [
          { en: 'homeless', uz: "homeless" },
          { en: 'hungry', uz: "hungry" },
          { en: 'rubbish', uz: "garbage" },
          { en: 'waste', uz: "wastage, waste" }
        ], "homeless — homeless; food waste"),
        enGl('en_u8_1_q3', "Pair the verbs:", [
          { en: 'recycle', uz: "to recycle" },
          { en: 'share', uz: "to be" },
          { en: 'raise money', uz: "to collect funds" },
          { en: 'support', uz: "to support" }
        ], "raise money — to collect money (for charity)."),
        en('en_u8_1_q4', "Choose a word:", 'A ______ helps other people without money.', 'volunteer', ['customer', 'director', 'passenger'], "Volunteer assistant - volunteer."),
        en('en_u8_1_q5', "Choose a word:", 'We should ______ plastic bottles and paper.', 'recycle', ['throw', 'waste', 'buy'], "Recycling — recycle."),
        en('en_u8_1_q6', "Choose a word:", "The school organized a charity ______ to help poor families.", 'event', ['exam', 'lesson', 'ticket'], "Charity event."),
        en('en_u8_1_q7', "Choose a word:", 'People who have no home are ______ .', 'homeless', ['hopeless', 'careless', 'useless'], "Homeless."),
        en('en_u8_1_q8', "Choose a word:", "Don't ______ food — give it to people who need it.", 'waste', ['cook', 'taste', 'share'], "To waste — waste.")
      ]
    },
    {
      id: 'e8-2',
      title: 'Present Perfect: have/has + V3',
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u8_2_q1', "Choose the correct form:", 'I ______ my homework already.', 'have finished', ['has finished', 'finished', 'am finishing'], 'I/you/we/they + have + V3.'),
        en('en_u8_2_q2', "Choose the correct form:", 'She ______ her keys.', 'has lost', ['have lost', 'lost', 'is losing'], 'she -> has + V3.'),
        en('en_u8_2_q3', "Choose the correct form:", 'They ______ in Tashkent since 2019.', 'have lived', ['has lived', 'live', 'lived'], "since + starting point -> Present Perfect."),
        en('en_u8_2_q4', "Choose the negative form:", 'He ______ his room yet.', "hasn't tidied", ["haven't tidied", "didn't tidied", "isn't tidying"], "he + hasn't + V3."),
        en('en_u8_2_q5', "Choose a question form:", '______ you ever been to London?', 'Have', ['Has', 'Did', 'Are'], 'you -> Have you ever ...?'),
        en('en_u8_2_q6', "Choose the correct form:", 'We ______ just ______ our project.', 'have / started', ['has / started', 'have / start', 'are / starting'], 'just + Present Perfect: have just started.'),
        en('en_u8_2_q7', "Choose the correct form:", 'My mother ______ dinner. It’s ready!', 'has cooked', ['have cooked', 'cooked', 'is cook'], "The result is present -> Present Perfect."),
        en('en_u8_2_q8', "Choose the correct sentence:", "\"I have read this book.\"", 'I have read this book.', ['I has read this book.', 'I have readed this book.', 'I am read this book.'], 'read — read — read (V3 = read).')
      ]
    },
    {
      id: 'e8-3',
      title: 'ever / never, just / already / yet',
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u8_3_q1', "Choose a word:", 'Have you ______ eaten Uzbek plov?', 'ever', ['never', 'yet', 'already'], "Asking for experience in a question is never."),
        en('en_u8_3_q2', "Choose a word:", "I have ______ been to Japan. (never)", 'never', ['ever', 'just', 'yet'], "never"),
        en('en_u8_3_q3', "Choose a word:", 'She has ______ arrived — she is here now.', 'just', ['yet', 'ever', 'never'], "just — just now."),
        en('en_u8_3_q4', "Choose a word:", 'I have ______ done my homework, so I can play.', 'already', ['yet', 'ever', 'never'], "already — already."),
        en('en_u8_3_q5', "Choose a word:", "He hasn't called me ______.", 'yet', ['already', 'just', 'ever'], "At the end of the negative sentence - enough."),
        en('en_u8_3_q6', "Choose the correct sentence:", "\"I have never participated in a charity event.\"", 'I have never taken part in a charity event.', ['I never have taken part in a charity event.', 'I have ever taken part in a charity event.', "I never took part in a charity event."], 'never + V3.'),
        en('en_u8_3_q7', "Choose a word:", '— Has she finished? — Yes, she has ______ finished.', 'already', ['yet', 'ever', 'never'], "In the answer of consent - already."),
        en('en_u8_3_q8', "Choose the correct sentence:", "\"Have you been to London?\"", 'Have you ever been to London?', ['Did you ever been to London?', 'Have you ever gone in London?', 'Do you ever be in London?'], "have been to — about the place.")
      ]
    },
    {
      id: 'e8-4',
      title: "Unit 8 Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u8_4_q1', "Choose the correct form:", 'We ______ already ______ money for the food bank.', 'have / raised', ['has / raised', 'have / raise', 'are / raising'], 'have + already + V3.'),
        en('en_u8_4_q2', "Choose a word:", 'A ______ is a place where free food is given to people in need.', 'food bank', ['food shop', 'book shop', 'food waste'], "Food bank is a food bank."),
        en('en_u8_4_q3', "Choose the correct form:", 'She ______ never ______ a volunteer.', 'has / been', ['have / been', 'has / be', 'is / been'], 'she + has never been.'),
        en('en_u8_4_q4', "Choose a word:", 'We should ______ old clothes to poor families.', 'donate', ['throw', 'sell', 'waste'], "Donate."),
        en('en_u8_4_q5', "Choose the correct form:", '— Have you finished the project? — No, not ______ .', 'yet', ['already', 'just', 'ever'], "No, not yet — \"not yet.\""),
        en('en_u8_4_q6', "Choose a word:", 'Our ______ cleaned the park last Saturday.', 'community', ['customer', 'company', 'country'], "Community — community."),
        en('en_u8_4_q7', "Choose the correct sentence:", "\"He has been a volunteer for two years.\"", 'He has been a volunteer for two years.', ['He is a volunteer for two years.', 'He has been a volunteer since two years.', 'He was a volunteer for two years.'], "for + timeperiod; since + dot."),
        en('en_u8_4_q8', "Choose the correct form:", 'I ______ this film three times.', 'have watched', ['has watched', 'watched', 'am watching'], "Experience/Result — Present Perfect.")
      ]
    }
  ]
};


// ==========================================
// Module: src/data/english/units910.js
// ==========================================

// ============================================================
// Registon A2 — Unit 9, Unit 10
// ============================================================

const enUnit9 = {
  id: 'e9',
  unitLabel: 'A2 • Unit 9',
  emoji: '👕',
  title: 'Unit 9: Fashion & Shopping',
  titleUz: "Fashion and Shopping: Clothing",
  desc: "Clothing and shopping dictionary; Difference between Present Perfect (for/since) and Past Simple (Book pp. 114–129)",
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]',
  lessons: [
    {
      id: 'e9-1',
      title: "Vocabulary: Clothing and shopping",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u9_1_q1', "Pair the clothes:", [
          { en: 'trousers', uz: 'shim' },
          { en: 'jacket', uz: "jacket" },
          { en: 'dress', uz: "dress (women)" },
          { en: 'scarf', uz: "scarf" }
        ], "trousers - always in the plural: a pair of trousers."),
        enGl('en_u9_1_q2', "Pair shoes and accessories:", [
          { en: 'trainers', uz: "sneaker" },
          { en: 'boots', uz: "boots" },
          { en: 'gloves', uz: "gloves" },
          { en: 'belt', uz: "belt" }
        ], "trainers — sneakers, gloves — gloves (pair)."),
        enGl('en_u9_1_q3', "Match the shopping words:", [
          { en: 'shop assistant', uz: "seller" },
          { en: 'receipt', uz: "check" },
          { en: 'discount', uz: "discount" },
          { en: 'try on', uz: "try on" }
        ], "receipt — purchase receipt; try on - try on."),
        en('en_u9_1_q4', "Choose a word:", 'I need a new ______ for winter — it’s very cold.', 'coat', ['T-shirt', 'shorts', 'socks'], "Winter outerwear — coat."),
        en('en_u9_1_q5', "Choose a word:", 'Can I ______ this shirt, please?', 'try on', ['try', 'put', 'wear on'], "Try on."),
        en('en_u9_1_q6', "Choose a word:", 'These shoes are too small. I need a bigger ______ .', 'size', ['price', 'colour', 'receipt'], "Size is yours."),
        en('en_u9_1_q7', "Choose a word:", "The jacket was 500,000 soums, but with a 20% ______ it's cheaper.", 'discount', ['receipt', 'change', 'size'], "Discount - discount."),
        en('en_u9_1_q8', "Choose a word:", 'She is wearing a beautiful silver ______ on her finger.', 'ring', ['belt', 'scarf', 'hat'], "Jewelry worn on the finger is a ring.")
      ]
    },
    {
      id: 'e9-2',
      title: 'Present Perfect: for / since',
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u9_2_q1', "Choose a word:", 'I have known her ______ three years.', 'for', ['since', 'from', 'during'], "for + time period (three years)."),
        en('en_u9_2_q2', "Choose a word:", 'She has lived here ______ 2019.', 'since', ['for', 'from', 'in'], "since + exact point (2019)."),
        en('en_u9_2_q3', "Choose a word:", 'We have been friends ______ we were children.', 'since', ['for', 'during', 'from'], 'since + gap (we were children).'),
        en('en_u9_2_q4', "Choose a word:", 'He has worked in this shop ______ six months.', 'for', ['since', 'in', 'at'], 'for + six months.'),
        en('en_u9_2_q5', "Choose the correct form:", 'They ______ married for ten years.', 'have been', ['has been', 'are', 'were'], 'they + have been.'),
        en('en_u9_2_q6', "Choose the correct form:", 'I ______ this jacket since Monday.', 'have had', ['has had', 'have', "had"], 'have + V3 (had) + since.'),
        en('en_u9_2_q7', "Choose the correct sentence:", "\"She's been shopping for two hours.\"", 'She has been shopping for two hours.', ['She is shopping for two hours.', 'She has been shopping since two hours.', 'She shops for two hours.'], "for + period; since + dot."),
        en('en_u9_2_q8', "Choose the correct answer:", '— How long have you had this bag? — ______ two years.', 'For', ['Since', 'From', 'During'], "\"How long ...?\" answer to the question: For two years.")
      ]
    },
    {
      id: 'e9-3',
      title: 'Present Perfect vs Past Simple',
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u9_3_q1', "Choose the correct form:", 'I ______ my keys yesterday.', 'lost', ['have lost', 'has lost', 'lose'], "yesterday — past time -> Past Simple."),
        en('en_u9_3_q2', "Choose the correct form:", 'I ______ my keys. I can’t open the door now.', 'have lost', ['lost', 'has lost', 'lose'], "The result is now important -> Present Perfect."),
        en('en_u9_3_q3', "Choose the correct form:", 'She ______ to Samarkand last year.', 'went', ['has gone', 'has been', 'goes'], 'last year -> Past Simple.'),
        en('en_u9_3_q4', "Choose the correct form:", 'She ______ to Samarkand three times.', 'has been', ['went', 'was', 'has gone'], "Experience (how many times) -> have/has been."),
        en('en_u9_3_q5', "Choose the correct form:", 'We ______ that film two days ago.', 'watched', ['have watched', 'has watched', 'watch'], 'ago -> Past Simple.'),
        en('en_u9_3_q6', "Choose the correct form:", '— ______ you ever bought clothes online?', 'Have', ['Did', 'Are', 'Do'], "with ever — Have you ever ...?"),
        en('en_u9_3_q7', "Choose the correct form:", 'When ______ you buy this coat?', 'did', ['have', 'has', 'were'], "When + Past Simple question."),
        en('en_u9_3_q8', "Choose the difference:", "Which sentence means \"when\"?", 'I have visited Paris.', ['I visited Paris in 2020.', 'I was visiting Paris.', 'I visit Paris.'], "Experiencing without a definite tense -> Present Perfect.")
      ]
    },
    {
      id: 'e9-4',
      title: "Unit 9 Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u9_4_q1', "Choose a word:", 'I have had this phone ______ two years.', 'for', ['since', 'from', 'during'], "for + period."),
        en('en_u9_4_q2', "Choose the correct form:", 'She ______ her new dress yesterday.', 'wore', ['has worn', 'wear', 'worn'], 'yesterday -> Past Simple.'),
        en('en_u9_4_q3', "Choose a word:", 'The shop assistant gave me a ______ after I paid.', 'receipt', ['discount', 'size', 'sale'], "Payment check - receipt."),
        en('en_u9_4_q4', "Choose the correct form:", 'I ______ never ______ designer clothes.', 'have / bought', ['has / bought', 'have / buy', 'did / bought'], 'have never bought.'),
        en('en_u9_4_q5', "Choose a word:", 'These trousers are too tight. Do you have a bigger ______ ?', 'size', ['colour', 'price', 'discount'], "Size is yours."),
        en('en_u9_4_q6', "Choose the correct form:", 'We ______ shopping last Saturday.', 'went', ['have gone', 'has gone', 'go'], 'last Saturday -> Past Simple.'),
        en('en_u9_4_q7', "Choose a word:", 'She has been a shop assistant ______ last summer.', 'since', ['for', 'from', 'during'], "since + dot (last summer)."),
        en('en_u9_4_q8', "Choose the correct sentence:", "\"I've been wearing this jacket for three years.\"", 'I have worn this jacket for three years.', ['I wear this jacket for three years.', 'I have wore this jacket for three years.', 'I am wearing this jacket for three years.'], 'have + V3 (worn) + for.')
      ]
    }
  ]
};

const enUnit10 = {
  id: 'e10',
  unitLabel: 'A2 • Unit 10',
  emoji: '🙂',
  title: 'Unit 10: The Inner World',
  titleUz: "Inner world: Character and feelings",
  desc: "Character qualities and feelings; -ed / -ing adjectives, asking questions about people (Book pages 124–139)",
  color: 'yellow',
  bannerBg: 'bg-gradient-to-r from-[#ffc800] to-[#e6a800]',
  lessons: [
    {
      id: 'e10-1',
      title: "Vocabulary: Behavior and feelings",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u10_1_q1', "Match the positive adjectives:", [
          { en: 'cheerful', uz: "cheerful" },
          { en: 'confident', uz: "confident" },
          { en: 'generous', uz: "generous" },
          { en: 'hard-working', uz: "hard worker" }
        ], "cheerful, generous."),
        enGl('en_u10_1_q2', "Pair the negative adjectives:", [
          { en: 'lazy', uz: "lazy" },
          { en: 'shy', uz: "shy" },
          { en: 'serious', uz: "serious" },
          { en: 'talkative', uz: "talkative" }
        ], "shy - shy, lazy - lazy."),
        enGl('en_u10_1_q3', "Pair the feelings:", [
          { en: 'angry', uz: "angry" },
          { en: 'bored', uz: "bored" },
          { en: 'excited', uz: "excited" },
          { en: 'worried', uz: "worried" }
        ], "bored - bored; excited — excited (positive)."),
        en('en_u10_1_q4', "Select quality:", 'My friend always helps other people and gives money to charity. He is very ______ .', 'generous', ['lazy', 'shy', 'boring'], "Sahiy - generous."),
        en('en_u10_1_q5', "Select quality:", 'She never talks in class because she is ______ .', 'shy', ['talkative', 'confident', 'rude'], "Shy - shy."),
        en('en_u10_1_q6', "Choose a feeling:", 'I have nothing to do. I am ______ .', 'bored', ['boring', 'excited', 'interested'], "I'm bored - bored."),
        en('en_u10_1_q7', "Choose a feeling:", "The exam is tomorrow and I don't know anything. I am ______.", 'worried', ['relaxed', 'cheerful', 'pleased'], "Worried - worried."),
        en('en_u10_1_q8', "Select quality:", 'He always tells the truth. He is very ______ .', 'honest', ['dishonest', 'lazy', 'noisy'], "Halal - honest.")
      ]
    },
    {
      id: 'e10-2',
      title: "-ed / -ing adjectives",
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u10_2_q1', "Select quality:", 'The film was ______ . I fell asleep.', 'boring', ['bored', 'bore', 'bores'], "Thing/event -ing; man -ed: The film is go."),
        en('en_u10_2_q2', "Select quality:", 'I was ______ during the film.', 'bored', ['boring', 'bore', 'bores'], "Human emotion is bored."),
        en('en_u10_2_q3', "Select quality:", 'The news was very ______ .', 'surprising', ['surprised', 'surprise', 'surprises'], "News is surprising — surprising."),
        en('en_u10_2_q4', "Select quality:", 'We were ______ by the news.', 'surprised', ['surprising', 'surprise', 'surprises'], "We were surprised — surprised."),
        en('en_u10_2_q5', "Select quality:", 'Maths is ______ for me.', 'interesting', ['interested', 'interest', 'interests'], "Something interesting — interesting."),
        en('en_u10_2_q6', "Select quality:", 'She is ______ in history.', 'interested', ['interesting', 'interest', 'interests'], "A person is interested — interested in."),
        en('en_u10_2_q7', "Select quality:", 'Walking in the rain is ______ .', 'tiring', ['tired', 'tire', 'tires'], "Movement is exhausting - wake up."),
        en('en_u10_2_q8', "Choose the correct sentence:", "\"I am tired because the day has been very tiring.\"", 'I am tired because the day was tiring.', ['I am tiring because the day was tired.', 'I am tired because the day was tired too.', 'I am boring because the day was bored.'], "-ed person, -ing thing/event.")
      ]
    },
    {
      id: 'e10-3',
      title: "Asking questions about people",
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u10_3_q1', "Choose a question:", "\"What kind of person is he?\" (character)", 'What is she like?', ['What does she like?', 'How is she like?', 'What is she look like?'], "What is she like? - character; What does she like? - What does he like?"),
        en('en_u10_3_q2', "Choose a question:", "\"What does he look like?\" (appearance)", 'What does she look like?', ['What is she like?', 'How does she look like?', 'What she looks like?'], "look like - appearance."),
        en('en_u10_3_q3', "Choose the answer:", '— What is your brother like? — ______ .', 'He is friendly and funny.', ['He likes football.', 'He is tall and thin.', 'He looks like his father.'], "Answer about character."),
        en('en_u10_3_q4', "Choose the answer:", '— What does your sister look like? — ______ .', 'She is tall with long dark hair.', ['She is kind and honest.', 'She likes music.', 'She is very talkative.'], "An answer about appearance."),
        en('en_u10_3_q5', "Choose the correct form:", 'My best friend is very ______ — she always makes me laugh.', 'funny', ['boring', 'shy', 'lazy'], "Funny - funny."),
        en('en_u10_3_q6', "Choose the correct form:", 'He is a ______ person — he never changes his plans.', 'reliable', ['lazy', 'noisy', 'rude'], "Reliable — reliable."),
        en('en_u10_3_q7', "Choose the correct sentence:", "\"He likes football.\"", 'He likes football.', ['He is like football.', 'He is liking football.', 'He like football.'], "like is a verb; be like."),
        en('en_u10_3_q8', "Select quality:", "My neighbor is ______ — he says hello to everyone and smiles.", 'friendly', ['unfriendly', 'serious', 'quiet'], "Friendly.")
      ]
    },
    {
      id: 'e10-4',
      title: "Unit 10 Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 40,
      questions: [
        en('en_u10_4_q1', "Select quality:", 'The lesson was ______ , so everybody listened carefully.', 'fascinating', ['fascinated', 'fascinate', 'fascinates'], "The thing is fascinating."),
        en('en_u10_4_q2', "Select quality:", 'I was ______ when I got my exam results.', 'disappointed', ['disappointing', 'disappoint', 'disappoints'], "Human emotion — disappointed."),
        en('en_u10_4_q3', "Choose a question:", "\"What is his character?\"", 'What is he like?', ['What does he like?', 'What does he look like?', 'How he is?'], "What is he like? - character."),
        en('en_u10_4_q4', "Select quality:", 'She is very ______ — she can speak in front of 500 people.', 'confident', ['shy', 'lazy', 'bored'], "Confident."),
        en('en_u10_4_q5', "Select quality:", 'My brother is ______ — he never does his homework.', 'lazy', ['hard-working', 'honest', 'polite'], "Lazy - lazy."),
        en('en_u10_4_q6', "Choose the correct sentence:", "\"I am worried about this situation.\"", 'I am worried about this situation.', ['I am worrying about this situation.', 'I am worried of this situation.', 'This situation is worried me.'], "be worried about"),
        en('en_u10_4_q7', "Choose a feeling:", 'He received a prize and he feels very ______ .', 'proud', ['bored', 'angry', 'shy'], "He is proud."),
        en('en_u10_4_q8', "Select quality:", 'It was an ______ book — I read it in two days.', 'exciting', ['excited', 'excite', 'excites'], "The book is exciting.")
      ]
    }
  ]
};


// ==========================================
// Module: src/data/english/englishRegistry.js
// ==========================================

const englishA2Units = [
  enStarterUnit,
  enUnit1,
  enUnit2,
  enUnit3,
  enUnit4,
  enUnit5,
  enUnit6,
  enUnit7,
  enUnit8,
  enUnit9,
  enUnit10
];


// ==========================================
// Module: src/data/biology/bioHelpers.js
// ==========================================

// Biologiya testi: savol va variantlar oddiy matn (KaTeX'siz).
// correct — to'g'ri javob matni, distractors — 3 ta chalg'ituvchi javob.
const bio = (id, question, correct, distractors, explanation) => ({
  id,
  type: EXERCISE_TYPES.SAT_MC,
  question,
  math: null,
  mathPlain: true,
  options: [
    { id: 'opt_a', label: 'A', text: correct, correct: true, isPlainText: true },
    { id: 'opt_b', label: 'B', text: distractors[0], correct: false, isPlainText: true },
    { id: 'opt_c', label: 'C', text: distractors[1], correct: false, isPlainText: true },
    { id: 'opt_d', label: 'D', text: distractors[2], correct: false, isPlainText: true }
  ],
  explanation
});


// ==========================================
// Module: src/data/biology/bioUnits12.js
// ==========================================

// ============================================================
// Biologiya 9-sinf (A.Zikiryayev, A.To‘xtayev, 2014)
// I bo‘lim: Organik olamning xilma-xilligi (1—8-§)
// II bo‘lim: Hujayra haqidagi ta’limot (9—18-§)
// Har bir bo'lim nazariya darsi bilan boshlanadi, keyin testlar.
// ============================================================

const bioUnit1 = {
  id: 'bio1',
  unitLabel: "Section I",
  emoji: '🌍',
  title: "The diversity of the organic world",
  titleUz: "Living and inanimate nature, the world of organisms",
  desc: "§ 1–8: signs of life, levels of structure, viruses, prokaryotes and eukaryotes (Book pp. 5–32)",
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'bio1-t',
      title: "Explanation: Signs of vitality and levels of structure",
      subtitle: "Theory • read first",
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: "Living and inanimate nature",
          text: "An organism is an independent living entity. An inanimate object (rock, metal) decays under the influence of the external environment, and in a living organism, protein is restored - this is the main factor of life.",
          bullets: [
            "All living organisms have a cellular structure",
            "Both the whale and the fly are made of cells",
            "A cell is the smallest unit that embodies all the properties of life"
          ]
        },
        {
          heading: "The main characteristics of living organisms",
          text: "Remember the symbols in Figure 1—this is exactly what the test asks:",
          bullets: [
            "Substance and energy exchange (metabolism)",
            "Nutrition, respiration, excretion",
            "Excitability and movement",
            "Reproduction, growth and development",
            "Homeostasis is keeping the internal environment at the same level"
          ]
        },
        {
          heading: "Levels of structure of life",
          text: "Biological systems go from lower to higher levels:",
          bullets: [
            "Molecule → cell → tissue → organ",
            "Organism → population → biogeocenosis (ecosystem) → biosphere",
            "A tissue is a collection of cells of similar origin, structure and function",
            "Initial evolutionary changes begin in the population"
          ]
        },
        {
          heading: "Diversity of organisms",
          text: "All living things are divided into two large groups:",
          bullets: [
            "Prokaryotes - nucleus incompletely formed (bacteria, blue-green algae)",
            "Eukaryotes - have a true nucleus (plant, fungus, animal)",
            "Viruses are non-cellular form: they live only inside the cell, they store DNA or RNA",
            "Fungi and animals are heterotrophs, plants are mainly autotrophs"
          ]
        }
      ]
    },
    {
      id: 'bio1-1',
      title: "Life signs and degrees",
      subtitle: "Stage 1 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio1_1_q1', "What process takes place in a living organism as opposed to an inanimate one?", "protein recovery", ["rock erosion", "metal rust", "water freezing"], "The main factor of life is protein regeneration."),
        bio('bio1_1_q2', "What is the smallest unit of life?", "cell", ["molecule", "tissue", 'organ'], "A cell is the smallest unit that embodies all the properties of life."),
        bio('bio1_1_q3', "What is a collection of cells of similar origin, structure and function called?", "tissue", ['organ', "organism", "population"], "A tissue is a collection of similar cells."),
        bio('bio1_1_q4', "In which row are the structural levels in the correct order?", "molecule → cell → tissue → organ", ["cell → molecule → organ → tissue", "organ → tissue → cell → molecule", "tissue → molecule → cell → organ"], "Levels from lower to higher: molecule, cell, tissue, organ."),
        bio('bio1_1_q5', "What is the main function of biogeocenosis?", "energy storage and distribution", ["maintenance of chromosomes", "control of protein synthesis", "cell division"], "Biogeocenosis is an open, self-regulating system that collects and distributes energy."),
        bio('bio1_1_q6', "What is the name of keeping the internal environment at the same level?", "homeostasis", ["metamorphosis", "osmosis", "diffusion"], "Homeostasis is the constancy of the body's internal environment."),
        bio('bio1_1_q7', "Which organisms feed on heterotrophs?", "fungi and animals", ["green plants", "blue-green algae", "all bacteria"], "Fungi and animals feed on ready-made organic matter."),
        bio('bio1_1_q8', "Why is the movement of plants almost invisible?", "because it's too slow", ["for not moving at all", "only because it moves at night", "as it does not move without water"], "Plants move, but very slowly."),
        bio('bio1_1_q9', "What is the most necessary factor of life, which ensures the continuation of life on our planet?", "increase", ["breathing", "movement", "separate"], "Reproduction is the most necessary factor of life."),
        bio('bio1_1_q10', "What is provided by heredity?", "species stagnation", ["species diversity", "an increase in the number of cells", "acceleration of protein synthesis"], "Heredity ensures the stability of the species."),
        bio('bio1_1_q11', "What increases as a result of volatility?", "species diversity", ["species stagnation", "cell size", "amount of water"], "Variation increases species diversity."),
        bio('bio1_1_q12', "What two processes form the basis of metabolism?", "assimilation and dissimilation", ["mitosis and meiosis", "heredity and variability", "photosynthesis and evaporation"], "Assimilation — synthesis, dissimilation — decomposition.")
      ]
    },
    {
      id: 'bio1-2',
      title: "Viruses, prokaryotes and eukaryotes",
      subtitle: "Stage 2 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio1_2_q1', "Where do viruses multiply?", "just inside another cell", ["in the soil", "in the water", "in the air"], "Viruses are intracellular parasites; does not multiply outside the cell."),
        bio('bio1_2_q2', "Which of the nucleic acids are in the composition of viruses?", "only DNA or only RNA", ["both DNA and RNA together", "it won't happen at all", "only protein"], "Viruses are divided into DNA-containing or RNA-containing groups."),
        bio('bio1_2_q3', "What does tobacco mosaic virus contain?", "RNA and protein shell", ["DNA and chitin", "only protein", "nucleus and mitochondria"], "Figure 3: 1 — protein shell, 2 — RNA."),
        bio('bio1_2_q4', "Which organoid is not present in a prokaryotic cell?", "core", ["ribosome", "cytoplasmic membrane", "cell membrane"], "Prokaryotes do not have a formed nucleus, DNA is circular."),
        bio('bio1_2_q5', "What substance is the bacterial cell shell made of?", 'murein', ["chitin", "cellulose", "pectin"], "Prokaryotic cell envelope consists of murein substance."),
        bio('bio1_2_q6', "What does the bacteriophage enter the cell?", "The DNA (or RNA) remains outside the capsid", ["the entire capsid", "only protein", "khivchinini"], "The bacteriophage pushes its genome through a hollow rod."),
        bio('bio1_2_q7', "Blue-green algae belong to which group?", "prokaryotes", ["eukaryotes", "viruses", "fungi"], "Bacteria and blue-green algae are prokaryotes."),
        bio('bio1_2_q8', "What is the process of division in a eukaryotic cell?", "by mitosis", ["by amitosis", "is not divided", "budded"], "In eukaryotes, there is a cell center and a mitotic thread, and division takes place by mitosis."),
        bio('bio1_2_q9', "What is the name of the science that studies viruses?", "virology", ["mycology", "cytology", "genetics"], "Virology is the science of viruses."),
        bio('bio1_2_q10', "Who was the first to identify the causative agent of tobacco mosaic disease?", "D.I. Ivanovsky", ["F. d'Erell", 'L. Paster', "R. Cock"], "In 1892, the Russian scientist D.I. Ivanovsky discovered the tobacco mosaic virus."),
        bio('bio1_2_q11', "What is the name of a virus that infects bacteria?", "bacteriophage", ["bacteroid", "capsid", "vibrio"], "In 1917, F. d'Erell discovered the bacteriophage."),
        bio('bio1_2_q12', "What disease is caused by viruses?", "flu", ["diabetes", "rickets", "to rust"], "Influenza, rabies, rubella are viral diseases.")
      ]
    },
    {
      id: 'bio1-3',
      title: "Part I test",
      subtitle: "Final test • 15 questions",
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio1_3_q1', "What groups are the plant world divided into?", "bottom and high plants", ["unicellular and viruses", "prokaryotes and fungi", "autotrophs and viruses"], "Plants are divided into bottom (water plants) and high (stem) plants."),
        bio('bio1_3_q2', "What is the importance of chitin in the fungal cell?", "is part of the cell membrane", ["carries out photosynthesis", "whitens the blood", "releases oxygen"], "Chitin is found in the structure of the fungal cell shell."),
        bio('bio1_3_q3', "What changes will begin at the population level?", "initial evolutionary changes", ["cell division", "protein synthesis", "photosynthesis"], "Population is the level at which initial evolutionary changes are observed."),
        bio('bio1_3_q4', "What is the biosphere?", "A system that encompasses all forms of life on Earth", ["one cell", "one organ", "one tissue"], "The biosphere is the highest level natural system."),
        bio('bio1_3_q5', "What does blue-green algae enrich the soil with?", "with nitrogen", ["with iron", "with oxygen", "with phosphorus"], "They absorb free nitrogen from the atmosphere and enrich the soil with nitrogen."),
        bio('bio1_3_q6', "What is an organism?", "an independent living being", ["multicellular system only", "cell organoid", "plant variety"], "An organism is an independent living system."),
        bio('bio1_3_q7', "What are the organisms that spread plague?", "fleas on mice and rats", ["mosquitoes", "ticks", "algae"], "Plague bacteria are spread by rodent fleas."),
        bio('bio1_3_q8', "What organisms are eukaryotes?", "plants, fungi, animals", ["only bacteria", "viruses and phages", "only blue-green algae"], "Eukaryotes are plants, fungi and animals."),
        bio('bio1_3_q9', "How do fungi feed?", "at the expense of finished organic matter", ["as a result of photosynthesis", "only at the expense of mineral salts", "only at the expense of water"], "Fungi are heterotrophic and feed on ready-made organic matter."),
        bio('bio1_3_q10', "What is lichen composed of?", "from the symbiosis of fungus and algae", ["from two fungi", "from viruses and bacteria", "from moss and roots"], "Lichen is a symbiosis of fungus and algae (or blue-green algae)."),
        bio('bio1_3_q11', "What is the name of the bacteria that decompose plant and animal remains in the soil?", "putrefactive (saprotrophic) bacteria", ["pathogenic bacteria", "nodular bacteria", "lactic acid bacteria"], "Decomposing bacteria convert the residues into mineral substances."),
        bio('bio1_3_q12', "Where are lactic acid bacteria widely used?", "in the preparation of dairy products", ["in oil refining", "in paper bleaching", "in metal smelting"], "Lactic acid bacteria prepare products such as yogurt and cottage cheese."),
        bio('bio1_3_q13', "Which organisms belong to bottom plants?", "algae", ["mosses", "shears", "flowering plants"], "Bottom plants - algae, high plants - leguminous plants."),
        bio('bio1_3_q14', "How are viruses outside the cell?", "in the crystalline (inactive) state", ["in active motion", "in the state of division", "in budding state"], "Outside the cell, the virus is inactive, stored in a crystalline state."),
        bio('bio1_3_q15', "What are pathogenic bacteria called?", "pathogenic bacteria", ["saprotrophic bacteria", "nodular bacteria", "lactic acid bacteria"], "Pathogenic bacteria cause disease in humans, animals and plants.")
      ]
    }
  ]
};

const bioUnit2 = {
  id: 'bio2',
  unitLabel: "Part II",
  emoji: '🔬',
  title: "The doctrine of the cell",
  titleUz: "Cytology, cell structure and organoids",
  desc: "§ 9–18: cell theory, prokaryotic and eukaryotic cell, organoids, nucleus, plant cell (Book pages 33–52)",
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0c8ecb]',
  lessons: [
    {
      id: 'bio2-t',
      title: "Explanation: The cell and its organoids",
      subtitle: "Theory • read first",
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: "Cell theory",
          text: "In 1665, the English scientist Robert Hooke saw cells in a section of tree bark and called them \"cellula\". In the 19th century, M. Schleiden and T. Schwann founded the cell theory.",
          bullets: [
            "All living organisms are made up of cells",
            "New cells are formed only by the division of existing cells",
            "The cellular structure of organisms shows that they have the same origin"
          ]
        },
        {
          heading: "Prokaryotic and eukaryotic cells",
          text: "According to the cell structure, organisms are divided into two groups:",
          bullets: [
            "Prokaryote: no nucleus, circular DNA, no mitochondria and plastids, shell - murein",
            "Eukaryote: has a true nucleus, chromosomes, mitochondria and plastids",
            "Cytoplasmic membrane conducts selectively - semi-permeability",
            "Pinocytosis - liquid, phagocytosis - ingestion of solid particles"
          ]
        },
        {
          heading: "Main organoids and functions",
          text: "Learn the function of each organelle—the test often asks:",
          bullets: [
            "Endoplasmic reticulum - channels for transport of substances",
            "Ribosome - protein synthesis",
            "Golgi complex - collection and transport of substances",
            "Lysosome - digestive enzymes, decomposition",
            "Mitochondria - ATF synthesis, crystals, have their own DNA",
            "Cell center (centriole) - forms threads during division"
          ]
        },
        {
          heading: "Nucleus and plant cell",
          text: "The nucleus stores DNA and controls metabolism. The nucleus contains chromatin (DNA + protein) and nucleolus.",
          bullets: [
            "Diploid set — 2n (46 in humans), haploid — n (23 in gametes)",
            "Homologous chromosomes are pairs of chromosomes that have the same shape, size, and strands",
            "Plant cell: thick shell, plastids, well-developed vacuole",
            "Vacuolar juice provides turgor"
          ]
        }
      ]
    },
    {
      id: 'bio2-1',
      title: "Cell theory and structure",
      subtitle: "Stage 1 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio2_1_q1', "Who first observed the cell and called it \"cellula\"?", "Robert Hooke", ["Anton van Leeuwenhoek", "M. Schleiden", "T. Schwann"], "In 1665, R. Hooke saw cells in a cross-section of skin tissue."),
        bio('bio2_1_q2', "Who founded the cell theory?", "M. Schleiden and T. Schwann", ["J. Watson and F. Crick", 'G. Mendel va T. Morgan', "N. Vavilov and I. Michurin"], "In the 19th century, Schleiden and Schwann founded the cell theory."),
        bio('bio2_1_q3', "How are new cells formed?", "as a result of the division of existing cells", ["from water by itself", "from protein aggregation", "from viruses"], "This is the second law of cell theory."),
        bio('bio2_1_q4', "Where is genetic information located in a prokaryotic cell?", "in a circular DNA nucleotide", ["inside the nucleus", "in mitochondria", "in the chloroplast"], "In prokaryotes, DNA is circular."),
        bio('bio2_1_q5', "How is the limit of the microscope's visual power determined?", "half the wavelength of light", ["equal to the size of the object", "is equal to the distance between two cells", "depends on the weight of the microscope"], "According to the theory, the limit is half the wavelength of light — 200-300 µm."),
        bio('bio2_1_q6', "What is the selection feature of the cytoplasmic membrane called?", "semi-conductivity", ["phagocytosis", "homeostasis", "diffusion"], "The membrane passes some substances and does not pass some - semi-permeability."),
        bio('bio2_1_q7', "What is the absorption of liquids into cells called?", "pinocytosis", ["phagocytosis", "broadcasting", "transcription"], "Pinocytosis - liquid, phagocytosis - ingestion of solid particles."),
        bio('bio2_1_q8', "What determines the size and shape of a eukaryotic cell?", "to the task he performs", ["to the number of cores", "to the color of the shell", "at age"], "Depending on their function, the cells take a round, star-shaped, tumor-like shape."),
        bio('bio2_1_q9', "Who was the first scientist to observe a living cell under his microscope?", "A. van Leeuwenhoek", ["R. Hook", "M. Schleiden", "R. Virkhov"], "Levenguk saw living cells in a microscope he made."),
        bio('bio2_1_q10', "Who filled the cell theory with the rule \"every cell is from a cell\"?", "R. Virkhov", ["R. Hook", "A. van Leeuwenhoek", 'G. Mendel'], "R. Virkhov added this rule to the cell theory."),
        bio('bio2_1_q11', "What is phagocytosis?", "absorption of solid particles into cells", ["liquid absorption", "cell division", "protein synthesis"], "Phagocytosis - solid particles, pinocytosis - liquid absorption."),
        bio('bio2_1_q12', "What is the cytoplasmic membrane mainly made of?", "of proteins and lipids", ["of carbohydrate and salt", "From DNA and RNA", "from chitin and murein"], "The basis of the membrane is made up of protein and lipid molecules.")
      ]
    },
    {
      id: 'bio2-2',
      title: "Organoids and nucleus",
      subtitle: "Stage 2 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio2_2_q1', "Protein synthesis takes place in which organoid?", "in the ribosome", ["in mitochondria", "in the lysosome", "In the Golgi complex"], "A ribosome is a protein-synthesizing organelle."),
        bio('bio2_2_q2', "What is the main function of mitochondria?", "Synthesis of ATF", ["protein synthesis", "transportation of substances", "cell division"], "Mitochondria synthesize ATF, a universal source of energy."),
        bio('bio2_2_q3', "What are the folds of the mitochondrial inner membrane called?", "crystals", ["cisterns", "golds", "grenades"], "The folds of the inner membrane are crystals, there are many enzymes in them."),
        bio('bio2_2_q4', "What is the function of a lysosome?", "break down substances (digestion)", ["protein synthesis", "synthesis of ATF", "core protection"], "There are digestive enzymes in the lysosome."),
        bio('bio2_2_q5', "What are the two main functions of the nucleus?", "stores genetic information and controls metabolism", ["digests and breaks down protein", "releases oxygen and decomposes water", "divides and nourishes the cell"], "The nucleus stores DNA, reproduces and controls metabolism."),
        bio('bio2_2_q6', "How is a diploid set determined?", '2n', ['n', '3n', '4n'], "Diploid — 2n, haploid — n."),
        bio('bio2_2_q7', "How many chromosomes are there in a human somatic cell?", '46', ['23', '48', '104'], "In humans, there are 46 diploid sets, and 23 in gametes."),
        bio('bio2_2_q8', "What is chromatin?", "of DNA and protein", ["of RNA and lipids", "of carbohydrate and salt", "of water and enzyme"], "Chromatin is a combination of DNA and protein, an extended part of a chromosome."),
        bio('bio2_2_q9', "What is located in the granular endoplasmic reticulum?", "ribosomes", ["lysosomes", "crystals", "nuclei"], "Granular EPS contains ribosome particles on its surface."),
        bio('bio2_2_q10', "What does the center of the cell produce during division?", "division threads", ["nuclear skin", "vacuole juice", "protein shell"], "Centrioles form a division thread and pull chromosomes to the poles."),
        bio('bio2_2_q11', "Which organoid is best developed in a plant cell?", "vacuole", ["centriole", "cell center", "lysosome"], "Large vacuoles and plastids are well developed in the plant cell."),
        bio('bio2_2_q12', "What is the pigment in the chloroplast?", "chlorophyll", ["hemoglobin", 'melanin', "chitin"], "Chlorophyll absorbs light and provides photosynthesis.")
      ]
    },
    {
      id: 'bio2-3',
      title: "Section II test",
      subtitle: "Final test • 15 questions",
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio2_3_q1', "What is the main difference between a plant cell and an animal cell?", "have plastids and a thick shell", ["there is no core at all", "no ribosome", "there is no membrane"], "A plant cell has plastids, a thick membrane, and a large vacuole."),
        bio('bio2_3_q2', "What process takes place in the chloroplast?", "photosynthesis", ["protein digestion", "ATF breakdown", "DNA replication"], "Organic matter is formed in plastids at the expense of light energy."),
        bio('bio2_3_q3', "What does the vacuole produce?", "osmotic pressure and turgor state", ["genetic code", "protein shell", "crystals"], "Vacuolar juice creates osmotic pressure and keeps the cell in a tense (turgor) state."),
        bio('bio2_3_q4', "What chromosomes are called homologous chromosomes?", "a pair of chromosomes of the same shape, size and strands", ["chromosomes of different shapes", "only sex chromosomes", "only one chromosome"], "A pair of chromosomes of the same shape, size and strand is homologous."),
        bio('bio2_3_q5', "What is the set of chromosomes of a gamete?", "haploid", ['diploid (2n)', 'triploid (3n)', 'tetraploid (4n)'], "Only one of the pair becomes a gamete - the haploid set."),
        bio('bio2_3_q6', "According to the symbiosis hypothesis, mitochondria originated from which cell?", "from an aerobic prokaryote", ["from the nucleus", "from the Golgi complex", "from the virus"], "Mitochondria and chloroplasts are thought to be prokaryotes of independent origin."),
        bio('bio2_3_q7', "What is the role of the endoplasmic reticulum?", "transportation of substances", ["Synthesis of ATF", "storage of genetic information", "protein digestion"], "EPS are membrane channels that transport substances."),
        bio('bio2_3_q8', "What does the Golgi complex do?", "collects and transports substances", ["divides the cell", "releases oxygen", "stores chromosomes"], "Substances formed in EPS are transported to the Golgi complex and processed."),
        bio('bio2_3_q9', "Lysosomes are formed from which organoid?", "from the Golgi complex", ["from mitochondria", "from the nucleus", "from the ribosome"], "Lysosomes are formed from the swelling of the Golgi complex."),
        bio('bio2_3_q10', "What are the three types of plastids?", "chloroplast, chromoplast, leucoplast", ["ribosome, lysosome, vacuole", "mitochondria, nucleus, centriole", "EPS, Golgi, nucleolus"], "Plastids are divided into three types according to their color and function."),
        bio('bio2_3_q11', "How many layers of membrane does the nuclear shell consist of?", '2 ta', ['1 ta', '3 ta', '4 ta'], "The nuclear shell is a two-layer membrane; it has holes in it."),
        bio('bio2_3_q12', "What does the nucleus produce?", "ribosomal RNA and ribosomal particles", ["DNA copy", "ATF molecules", "digestive enzymes"], "The nucleus synthesizes ribosomal RNA."),
        bio('bio2_3_q13', "What does the fact that mitochondria and chloroplasts have their own DNA?", "they originated from independent prokaryotes", ["they are caused by a virus", "they do not depend on the nucleus", "they are indivisible"], "According to the symbiosis hypothesis, they were previously independent prokaryotes."),
        bio('bio2_3_q14', "What is the smallest cell organelle?", "ribosome", ["mitochondria", "core", "lysosome"], "The ribosome is the smallest but most abundant organelle."),
        bio('bio2_3_q15', "Where are dissolved substances collected and stored in the cell?", "in the vacuole", ["in the nucleus", "in the ribosome", "in mitochondria"], "Vacuolar juice accumulates substances and provides turgor.")
      ]
    }
  ]
};


// ==========================================
// Module: src/data/biology/bioUnits34.js
// ==========================================

// ============================================================
// III bo‘lim: Hayotiy jarayonlarning kimyoviy asoslari (19—34-§)
// IV bo‘lim: Ko‘payish va individual rivojlanish (35—42-§)
// ============================================================

const bioUnit3 = {
  id: 'bio3',
  unitLabel: "Section III",
  emoji: '⚗️',
  title: "Chemical bases of life processes",
  titleUz: "Cell composition, protein, ATF and photosynthesis",
  desc: "§ 19–34: elemental composition, biomolecules, nucleic acids, metabolism of matter and energy, photosynthesis (Book pages 53–76)",
  color: 'purple',
  bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#a559d9]',
  lessons: [
    {
      id: 'bio3-t',
      title: "Explanation: Cell chemistry and metabolism",
      subtitle: "Theory • read first",
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: "Chemical composition",
          text: "There are more than 80 elements in the cell. Four elements make up 98% of them:",
          bullets: [
            "Organogens: C, O, H, N",
            "In small amounts: K, Na, Ca, Mg, Fe, Cl",
            "Water - more than 90% in a plant cell, on average 80% in a multicellular organism",
            "Water participates in hydrolysis and has a large heat capacity"
          ]
        },
        {
          heading: "Organic substances",
          text: "20-30% of the cell is made up of organic compounds (biomolecules). Small molecules are monomers, and large molecules formed from them are polymers.",
          bullets: [
            "Proteins: made up of amino acids (20 types), enzymes are protein in nature",
            "Carbohydrates: Cn(H2O)m, the main source of energy — 17.6 kJ per 1 g",
            "Lipids: energy reserve, phospholipids in the membrane",
            "Nucleic acids: DNA (A, T, G, C) and RNA (A, U, G, C)"
          ]
        },
        {
          heading: "Plastic and energy exchange",
          text: "Metabolism is divided into two parts:",
          bullets: [
            "Assimilation (plastic exchange) is the synthesis of complex substances from simple substances",
            "Dissimilation (energy exchange) — breakdown of complex substances, energy release",
            "Genetic code — expression of 20 amino acids with 4 nucleotides; each amino acid is encoded by 3 nucleotides (triplet).",
            "ATF is a universal source of energy"
          ]
        },
        {
          heading: "Photosynthesis and chemosynthesis",
          text: "Photosynthesis takes place in chloroplasts, solar energy is converted into energy in organic matter (glucose) bonds.",
          bullets: [
            "The source of oxygen released into the atmosphere is photolysis of water",
            "Chlorophyll pigment absorbs light",
            "Chemosynthesis - bacteria without chlorophyll use the energy of chemical reactions",
            "Autotrophs: phototrophs (light) and chemotrophs (chemical energy)"
          ]
        }
      ]
    },
    {
      id: 'bio3-1',
      title: "Elements, water and biomolecules",
      subtitle: "Stage 1 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio3_1_q1', "What elements make up the bulk of cell mass?", 'C, O, H, N', ['Fe, Cu, Zn, I', 'Na, K, Cl, Ca', 'Al, Si, Pb, Hg'], "Organogens — carbon, oxygen, hydrogen, nitrogen."),
        bio('bio3_1_q2', "How much water is in a plant cell?", "More than 90%", ["around 10%", "around 50%", "around 30%"], "Water is more than 90% in a plant cell, and about 10% in tooth enamel."),
        bio('bio3_1_q3', "What reaction is water directly involved in?", "hydrolysis", ["condensation", "polymerization", "broadcasting"], "Under the influence of catalysts, water carries out hydrolysis reactions."),
        bio('bio3_1_q4', "What is a monomer?", "a simple organic molecule with a small molecule", ["very large polymer", "inorganic salt", "enzyme"], "Monomers combine to form a polymer (macromolecule)."),
        bio('bio3_1_q5', "Which organic substance is the most abundant and important in the cell?", "proteins", ["carbohydrates", "lipids", "nucleic acids"], "Proteins are the first among the organic substances in the cell."),
        bio('bio3_1_q6', "What is a monomer of a protein?", "amino acid", ["nucleotide", "glucose", "glycerin"], "Proteins are made up of 20 different amino acids."),
        bio('bio3_1_q7', "What is the nature of enzymes?", "protein", ['lipid', "carbohydrate", "mineral salt"], "All biological catalysts are mainly protein in nature."),
        bio('bio3_1_q8', "How much energy is released when 1 g of carbohydrate is broken down?", '17,6 kJ', ['2,8 kJ', '38,9 kJ', '100 kJ'], "In the book: when 1 g of carbohydrate is broken down, 17.6 kJ of energy is released."),
        bio('bio3_1_q9', "How many different chemical elements are found in the cell?", "More than 80", ['20 ta', '40 ta', '120 ta'], "There are more than 80 elements in the cell, 98% of which are 4 organogens."),
        bio('bio3_1_q10', "What is a monomer of lipids?", "glycerol and fatty acids", ["amino acid", "nucleotide", "glucose"], "Lipids are formed from glycerol and fatty acids."),
        bio('bio3_1_q11', "What is the general formula of carbohydrates?", 'Cn(H2O)m', ['CnH2n', 'CnNmOm', 'C2H5OH'], "Carbohydrates are represented by the general formula Cn(H2O)m."),
        bio('bio3_1_q12', "How much water is in tooth enamel?", "About 10%", ["More than 90%", "around 50%", "around 30%"], "Water is about 10% in tooth enamel, more than 90% in a plant cell.")
      ]
    },
    {
      id: 'bio3-2',
      title: "Nucleic acids and metabolism",
      subtitle: "Stage 2 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio3_2_q1', "Who discovered the structure of DNA?", "J. Watson and F. Crick", ['G. Mendel va T. Morgan', "R. Hook and M. Schleiden", "N. Vavilov and I. Michurin"], "The DNA double helix was discovered by Watson and Crick in 1953."),
        bio('bio3_2_q2', "What nitrogen base is different from DNA in RNA?", "uracil", ['timin', "adenine", "guanine"], "RNA contains uracil (U) instead of thymine."),
        bio('bio3_2_q3', "How many nucleotides does the genetic code consist of?", '3 ta (triplet)', ['1 ta', '2 ta', '4 ta'], "Each amino acid is encoded by 3 nucleotides - a triplet."),
        bio('bio3_2_q4', "How many amino acids does the genetic code represent?", '20 ta', ['4 ta', '64 ta', '8 ta'], "20 different amino acids are encoded using 4 different nucleotides."),
        bio('bio3_2_q5', "In which organelle is protein biosynthesis carried out?", "in the ribosome", ["in mitochondria", "in the nucleus", "in the vacuole"], "Translation takes place on the ribosome."),
        bio('bio3_2_q6', "What is assimilation?", "synthesis of complex substances from simple substances", ["decomposition of complex substances", "photolysis of water", "cell division"], "Assimilation — plastic exchange, biosynthesis."),
        bio('bio3_2_q7', "What is the universal source of energy?", 'ATF', ['DNK', "glucose", "starch"], "ATF is synthesized in mitochondria and provides energy."),
        bio('bio3_2_q8', "What is the potential energy in one molecule of glucose?", '2800 kJ', ['17,6 kJ', '600 kJ', '38 kJ'], "The energy of bonds in 180 g of glucose is equal to 2800 kJ."),
        bio('bio3_2_q9', "What nitrogen base does thymine pair with in DNA?", "adenine", ["guanine", "cytosine", "uracil"], "The rule of complementarity: A-T, G-C."),
        bio('bio3_2_q10', "What is transcription?", "synthesis of a copy of RNA from DNA in the nucleus", ["Protein synthesis from RNA", "DNA doubling", "Synthesis of ATF"], "In transcription, messenger RNA is synthesized from the DNA matrix."),
        bio('bio3_2_q11', "How much energy is released when 1 g of lipid is broken down?", '38,9 kJ', ['17,6 kJ', '2,8 kJ', '2800 kJ'], "The energy of lipids is twice as much as that of carbohydrates - 38.9 kJ/g."),
        bio('bio3_2_q12', "What is the monomer of nucleic acids?", "nucleotide", ["amino acid", "glucose", "glycerin"], "DNA and RNA are polymers made of nucleotides.")
      ]
    },
    {
      id: 'bio3-3',
      title: "Section III test",
      subtitle: "Final test • 15 questions",
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio3_3_q1', "Where does photosynthesis take place?", "in chloroplasts", ["in mitochondria", "in the ribosome", "in the nucleus"], "Photosynthesis takes place in chloroplasts with the participation of chlorophyll."),
        bio('bio3_3_q2', "What is the source of oxygen released into the atmosphere during photosynthesis?", 'suv', ["carbon dioxide", "glucose", 'ATF'], "As a result of photolysis of water, molecular oxygen is formed."),
        bio('bio3_3_q3', "In what organisms does chemosynthesis occur?", "in bacteria without chlorophyll", ["in green plants", "in animals", "in fungi"], "Chemosynthesis - in some bacteria without chlorophyll pigment."),
        bio('bio3_3_q4', "Energy exchange is divided into how many stages?", '3 ta', ['2 ta', '4 ta', '5 ta'], "Preparation, oxygen-free (incomplete) and oxygenated stage."),
        bio('bio3_3_q5', "What is the stage of the opening process?", "oxygen-free (incomplete) decomposition", ["preparatory stage", "oxygen phase", "photosynthesis"], "The second stage is incomplete or oxygen-free decomposition (decomposition)."),
        bio('bio3_3_q6', "What energy source do phototrophs use?", "from solar energy", ["from the energy of chemical reactions", "from the ATF", "from the heat"], "Phototrophs - the sun, chemotrophs - chemical reaction energy."),
        bio('bio3_3_q7', "Give an example of fibrous proteins.", "wool, hair, muscle and silk proteins", ["hemoglobin and enzymes", "starch and glycogen", "DNA and RNA"], "Fibrous proteins - wool, hair, muscle, silkworm silk."),
        bio('bio3_3_q8', "Where are phospholipids important?", "in cell membranes", ["in the chromosome", "in cell sap", "in the nucleus"], "Phospholipids participate in the formation of membranes."),
        bio('bio3_3_q9', "Chlorophyll is located in which organoid?", "in the chloroplast", ["in mitochondria", "in the ribosome", "in the vacuole"], "Chlorophyll is found in chloroplast granules."),
        bio('bio3_3_q10', "What happens in the preparatory phase of energy exchange?", "complex substances break down into simple substances", ["glucose is completely oxidized", "ATF is synthesized", "protein is synthesized"], "During the preparation stage, nutrients are broken down into simpler substances."),
        bio('bio3_3_q11', "What is formed from glucose in the absence of oxygen (incomplete) decomposition?", "lactic acid or alcohol", ["carbon dioxide and water", "amino acids", "nucleotides"], "During fermentation, glucose breaks down into lactic acid or alcohol."),
        bio('bio3_3_q12', "What is the primary structure of a protein?", "sequence of amino acids", ["spiral shape", "globule shape", "a combination of several proteins"], "Primary structure is the order of amino acids."),
        bio('bio3_3_q13', "What is denaturation?", "loss of the protein's natural structure", ["protein synthesis", "enzyme activation", "cell division"], "The protein structure is destroyed by heating or under the influence of acid."),
        bio('bio3_3_q14', "How do enzymes change the rate of a reaction?", "accelerates several times", ["does not change", "slows down", "stops"], "Enzymes are biological catalysts that accelerate reactions."),
        bio('bio3_3_q15', "ATF provides energy at the expense of what parks?", "due to phosphate bonds", ["due to hydrogen bonds", "due to peptide bonds", "due to ionic bonds"], "When the phosphate bonds in ATF are broken, energy is released.")
      ]
    }
  ]
};

const bioUnit4 = {
  id: 'bio4',
  unitLabel: "Section IV",
  emoji: '🧬',
  title: "Reproduction and individual development",
  titleUz: "Mitosis, meiosis, fertilization and ontogenesis",
  desc: "§ 35–42: cell cycle, mitosis, types of reproduction, germ cells, meiosis, embryonic and postembryonic development (Book pages 77–102)",
  color: 'yellow',
  bannerBg: 'bg-gradient-to-r from-[#ffc800] to-[#e6a800]',
  lessons: [
    {
      id: 'bio4-t',
      title: "Explanation: Mitosis, meiosis and development",
      subtitle: "Theory • read first",
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: "Cell cycle and mitosis",
          text: "The cell cycle consists of interphase and division. Interphase stages: G1 (protein and RNA synthesis), S (DNA reduplication), G2.",
          bullets: [
            "Stages of mitosis: prophase → metaphase → anaphase → telophase",
            "In metaphase, the chromosomes are arranged evenly in the equatorial plane",
            "In anaphase, chromatids move towards the poles",
            "As a result of mitosis, 2 identical (diploid) cells are formed"
          ]
        },
        {
          heading: "Types of reproduction",
          text: "In asexual reproduction, a new organism develops from one or more somatic cells, the genotype is the same.",
          bullets: [
            "Division: amoeba, euglena, infusoria",
            "Budding: yeast, hydra",
            "Fragmentation: white planaria",
            "Vegetative reproduction: strawberry (creeping stem), potato (nodule), onion (bulb)"
          ]
        },
        {
          heading: "Sexual reproduction and meiosis",
          text: "Meiosis is a reduction division: 4 haploid cells are formed from one diploid cell, consists of two divisions.",
          bullets: [
            "In division I of meiosis, homologous chromosomes are paired (conjugation)",
            "Crossing over is the exchange of parts of homologous chromosomes",
            "During fertilization, the diploid set is restored, a zygote is formed",
            "Double fertilization in flowering plants (discovered by S.G. Navashin)"
          ]
        },
        {
          heading: "Ontogenesis",
          text: "Ontogeny is the individual development of an organism. Embryonic period: cleavage → blastula → gastrula → organogenesis.",
          bullets: [
            "Cell sheets: ectoderm, endoderm, mesoderm",
            "Postembryonic Development: True or False (Metamorphosis)",
            "Metamorphosis — frog, butterfly, ascidian",
            "Biogenetic law: ontogeny is a short repetition of phylogeny"
          ]
        }
      ]
    },
    {
      id: 'bio4-1',
      title: "Types of mitosis and reproduction",
      subtitle: "Stage 1 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio4_1_q1', "In which row are the stages of mitosis correct?", "prophase → metaphase → anaphase → telophase", ["anaphase → prophase → telophase → metaphase", "metaphase → telophase → prophase → anaphase", "telophase → anaphase → metaphase → prophase"], "Mitosis takes place in these four stages."),
        bio('bio4_1_q2', "At what stage of interphase does DNA reduplication take place?", "In the C stage", ["in the G1 phase", "in the G2 phase", "in telophase"], "G1 — protein synthesis, S — DNA synthesis (reduplication)."),
        bio('bio4_1_q3', "How many cells are formed as a result of mitosis?", "2 identical cells", ["4 haploid cells", "1 cell", "8 cells"], "Mitosis - gives 2 cells, keeping the diploid set."),
        bio('bio4_1_q4', "How does yeast grow?", "budded", ["divided", "vegetative", "fertilized"], "Yeast grows by budding."),
        bio('bio4_1_q5', "With which organ does the potato reproduce vegetatively?", "with a knot", ["with onion head", "with rhizome", "with seeds"], "Propagate by potato nodules."),
        bio('bio4_1_q6', "What is the genotype in asexual reproduction?", "identical (similar to the parent organism)", ["always different", "haploid", "mutated"], "In asexual reproduction, the offspring have the same genotype."),
        bio('bio4_1_q7', "How does amoeba reproduce?", "with equal division into two", ["budded", "fertilized", "vegetative"], "Simple unicellular animals are divided into two equal parts."),
        bio('bio4_1_q8', "What is the biological significance of mitosis?", "restores the number of cells in the body and maintains the same heredity", ["produce haploid cells", "redistributes genes", "causes mutation"], "Mitosis ensures growth, repair and continuity of heredity."),
        bio('bio4_1_q9', "What happens in the G2 phase of interphase?", "the cell prepares to divide", ["DNA doubles", "chromosomes go to the poles", "the nucleus splits"], "G2 is the stage of preparation for division."),
        bio('bio4_1_q10', "How does a hydra reproduce?", "budded", ["divided", "fertilized", "vegetative"], "A bud is formed in the body of a hydra, which turns into a new organism."),
        bio('bio4_1_q11', "With which organ does strawberry reproduce vegetatively?", "with a creeping stem", ["with a knot", "with onion head", "with rhizome"], "Strawberries are propagated by creeping stems."),
        bio('bio4_1_q12', "How do white planaria reproduce?", "divided into pieces", ["budded", "fertilized", "with onion head"], "The body of the planaria is divided into pieces, and a new organism emerges from each piece.")
      ]
    },
    {
      id: 'bio4-2',
      title: "Meiosis, fertilization and ontogenesis",
      subtitle: "Stage 2 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio4_2_q1', "How many cells are formed as a result of meiosis?", "4 haploid cells", ["2 diploid cells", "1 zygote", "8 diploid cells"], "Meiosis is 2 divisions resulting in 4 haploid cells."),
        bio('bio4_2_q2', "How many divisions does meiosis consist of?", '2 ta', ['1 ta', '3 ta', '4 ta'], "It consists of meiosis I and meiosis II divisions."),
        bio('bio4_2_q3', "How many chromosomes are there in a human germ cell?", '23 ta', ['46 ta', '92 ta', '48 ta'], "Diploid 46, haploid gamete 23."),
        bio('bio4_2_q4', "What happens as a result of fertilization?", "zygote", ['blastula', 'gastrula', "gamete"], "Sperm and egg cell unite to form a zygote."),
        bio('bio4_2_q5', "What are the leaf blades?", "ectoderm, endoderm, mesoderm", ["blastula, gastrula, zygote", "prophase, metaphase, anaphase", "sperm, egg, zygote"], "Three leaflets are formed during gastrulation."),
        bio('bio4_2_q6', "How is development in Baga?", "false (with metamorphosis)", ["right, unchanged", "sexless", "with parthenogenesis"], "A frog goes through a metamorphosis stage."),
        bio('bio4_2_q7', "Who discovered double fertilization in flowering plants?", 'S.G. Navashin', ['G. Mendel', 'T. Morgan', 'N. Vavajlov'], "S.G. double fertilization Navashin discovered."),
        bio('bio4_2_q8', "What is the essence of biogenetic law?", "ontogeny is a short repetition of phylogeny", ["ontogeny does not depend on phylogeny", "every organism develops the same", "meiosis replicates mitosis"], "During the development of the organism, the history of the ancestors is briefly repeated."),
        bio('bio4_2_q9', "What is the pairing of homologous chromosomes called in meiosis I?", "conjugation", ["crossover", "reduplication", "transcription"], "Homologous chromosomes are paired in conjugation."),
        bio('bio4_2_q10', "How does the set of chromosomes change in meiosis?", "decreases from diploid to haploid", ["increases from haploid to diploid", "does not change", "doubles"], "Meiosis is a reduction division: n is formed from 2n."),
        bio('bio4_2_q11', "What is the first process that begins in the zygote after fertilization?", "crushing", ["gastrulation", "organogenesis", "metamorphosis"], "The zygote breaks down to form a blastula."),
        bio('bio4_2_q12', "How many leaflets are formed at the gastrula stage?", '3 ta', ['1 ta', '2 ta', '4 ta'], "Ectoderm, endoderm and mesoderm - three folds.")
      ]
    },
    {
      id: 'bio4-3',
      title: "Section IV test",
      subtitle: "Final test • 15 questions",
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio4_3_q1', "How are chromosomes arranged in metaphase?", "flat in the equatorial plane", ["accumulates at the poles", "in the nucleus", "scattered in the cytoplasm"], "In metaphase, the chromosomes are equidistant from the equator."),
        bio('bio4_3_q2', "What is a crossover?", "exchange of parts of homologous chromosomes", ["DNA reduplication", "cell division", "protein synthesis"], "In conjugation, chromosomes exchange parts - crossing over."),
        bio('bio4_3_q3', "What is separated in anaphase of meiosis I?", "homologous chromosomes", ["chromatids", "nucleus", "centriole"], "In anaphase I, homologous chromosomes go to the poles, chromatids do not separate."),
        bio('bio4_3_q4', "What is the main difference between an egg cell and a sperm cell?", "size and nutrient content", ["mobility", "the presence of the khivchini", "chromosome number"], "Egg cell is large and rich in nutrients, inactive."),
        bio('bio4_3_q5', "What structure is formed as a result of crushing?", 'blastula', ['gastrula', "zygote", "organism"], "The zygote breaks down to form a blastula."),
        bio('bio4_3_q6', "What is the biological significance of metamorphosis?", "Larvae and adults live in different conditions and competition is reduced", ["development accelerates", "the number of chromosomes increases", "the genotype changes"], "Larvae and adults live in different environments—competition for food is reduced."),
        bio('bio4_3_q7', "What happens in the G1 phase of the cell cycle?", "protein and RNA are synthesized rapidly", ["DNA doubles", "chromosomes go to the poles", "the cell divides"], "G1 — preparation for DNA synthesis, protein and RNA synthesis."),
        bio('bio4_3_q8', "What is Partogenesis?", "reproduction without fertilization", ["split into two", "budding", "vegetative reproduction"], "Eukaryotes sometimes reproduce without fertilization - parthenogenesis."),
        bio('bio4_3_q9', "What stages does interphase in the cell cycle include?", 'G1, S va G2', ["prophase, metaphase, anaphase", "meiosis I and meiosis II", "blastula and gastrula"], "Interphase consists of three phases: G1, S, G2."),
        bio('bio4_3_q10', "What happens in telophase?", "the nuclear envelope is restored and two nuclei are formed", ["chromosomes are located at the equator", "DNA doubles", "cell budding"], "In telophase, chromosomes are separated, the nuclear envelope is restored."),
        bio('bio4_3_q11', "What is the biological significance of meiosis?", "creating genetic diversity by forming haploid gametes", ["doubles the number of cells", "does not change heredity", "accelerates protein synthesis"], "Meiosis maintains chromosome number and provides combinatorial diversity."),
        bio('bio4_3_q12', "What kind of sex chromosome does a sperm have?", "X or Y", ["only X", "only Y", 'XX'], "The sperm carries X or Y, the egg has only X."),
        bio('bio4_3_q13', "What is ontogeny?", "individual development of the organism", ["historical development of the species", "cell division", "chromosomal change"], "Ontogeny - development from fertilization to the end of life."),
        bio('bio4_3_q14', "What is the correct sequence of stages of embryonic development?", "cleavage → blastula → gastrula → organogenesis", ["blastula → crushing → organogenesis → gastrula", "gastrula → blastula → crushing → organogenesis", "organogenesis → gastrula → blastula → crushing"], "The embryonic period passes in this order."),
        bio('bio4_3_q15', "What is the function of the S phase in the cell cycle?", "DNA reduplication", ["completion of protein synthesis", "nuclear fission", "cell growth arrest"], "In the C phase, DNA doubles.")
      ]
    }
  ]
};


// ==========================================
// Module: src/data/biology/bioUnits56.js
// ==========================================

// ============================================================
// V bo‘lim: Genetika asoslari (43—59-§)
// VI bo‘lim: Seleksiya asoslari (60—64-§)
// ============================================================

const bioUnit5 = {
  id: 'bio5',
  unitLabel: "Section V",
  emoji: '⚛️',
  title: "Basics of genetics",
  titleUz: "Mendel's laws, heredity and variation",
  desc: "§ 43–59: heredity, Mendelian laws, cytological basis of meiosis, sex genetics, mutations, human genetics (Book pages 103–140)",
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'bio5-t',
      title: "Explanation: Mendel's laws and heredity",
      subtitle: "Theory • read first",
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: "Basic concepts",
          text: "Genetics is the study of heredity and variation. Heredity is the property of passing traits and characteristics to generations.",
          bullets: [
            "A gene is a hereditary factor responsible for a trait",
            "Genotype - all genes of an organism, phenotype - visible signs",
            "Dominant character — appears in F1 (capital letter A)",
            "Recessive trait — hidden in F1 (lower case a)",
            "Homozygous — AA or aa, heterozygous — Aa"
          ]
        },
        {
          heading: "Mendel's laws",
          text: "G. Mendel observed 7 pairs of characters in the sweet pea plant and used the hybridological method.",
          bullets: [
            "Law I — homogeneity (dominance) of hybrids of the first syllable",
            "Law II is the law of segregation: 3:1 segregation in F2",
            "Law III — independent distribution of symbols: 9:3:3:1 in diduragai",
            "Under-dominance — intermediate (pink) inheritance",
            "Analytical crossing - crossing of a heterozygote with a recessive homozygote (1:1)"
          ]
        },
        {
          heading: "Chromosome and gender genetics",
          text: "Genes are located on chromosomes. Genes on one chromosome are inherited together (T. Morgan).",
          bullets: [
            "Man: 46 chromosomes — 44 autosomes + 2 sex chromosomes",
            "Female - XX (homogametic), male - XY (heterogametic)",
            "Sex is determined by X or Y sperm from the father",
            "Sex-linked diseases: hemophilia, color blindness (on the X chromosome)"
          ]
        },
        {
          heading: "Variability",
          text: "Variation is genetic (genotypic) and non-heritable (phenotypic).",
          bullets: [
            "A mutation is a change in genetic material, often recessive",
            "Generative mutation is transmitted to the offspring in germ cells",
            "Somatic mutation - in body cells, not transmitted to offspring",
            "Modification variation is influenced by the environment and is not inherited",
            "The reaction norm is the limit of change of the sign under the influence of the environment"
          ]
        }
      ]
    },
    {
      id: 'bio5-1',
      title: "Concepts of heredity and Mendel I–II",
      subtitle: "Stage 1 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio5_1_q1', "What does genetics study?", "heredity and variability", ["cell structure", "photosynthesis", "selection"], "Genetics is the science of heredity and variation."),
        bio('bio5_1_q2', "What is the name of the symbol that appears in F1?", "dominant sign", ["recessive trait", "homozygous", "modification"], "The dominant character appears in the first syllable."),
        bio('bio5_1_q3', "How is a heterozygous organism spelled?", 'Aa', ['AA', 'aa', 'AABB'], "Different alleles in a heterozygote: Aa."),
        bio('bio5_1_q4', "What plant did Mendel experiment with?", "sweet peas", ["cotton", "wheat", "corn"], "Mendel studied 7 pairs of traits of sweet peas."),
        bio('bio5_1_q5', "What is Mendel's first law?", "the law of homogeneity of hybrids of the first term", ["divorce law", "law of independent distribution", "the law of gamete purity"], "F1 hybrids are identical - the law of dominance."),
        bio('bio5_1_q6', "What is the F2 ratio when crossing heterozygotes?", '3 : 1', ['9 : 3 : 3 : 1', '1 : 1', "1 : 2 : 1 according to phenotype"], "3:1 according to phenotype, 1:2:1 according to genotype."),
        bio('bio5_1_q7', "What is the sign of premature dominance in F1?", "intermediate (pink) symbol", ["only dominant sign", "only a recessive trait", "the icon does not appear at all"], "Intermediate inheritance is observed in Chala dominance."),
        bio('bio5_1_q8', "What is the content of the gamete purity hypothesis?", "in a hybrid, genetic factors do not mix, only one is transferred to the gamete", ["genes are always added", "a gamete contains only a dominant gene", "gametes are diploid"], "Only one allele from a pair is passed to each gamete."),
        bio('bio5_1_q9', "Who introduced the term \"genetics\" to science?", "W. Bateson", ['G. Mendel', 'T. Morgan', 'N.I. Vavilov'], "Introduced in 1906 by the English scientist W. Bateson."),
        bio('bio5_1_q10', "Who are the scientists who rediscovered Mendel's laws in 1900?", "G. de-Fries, E. Chermak, K. Correns", ["R. Hook, M. Schleiden, T. Schwann", "J. Watson and F. Crick", "Morgan and Navashin"], "1900 is the year of the foundation of the science of genetics."),
        bio('bio5_1_q11', "In what cross will a 3:1 segregation in phenotype be obtained in the F2?", "in crossbreeding of heterozygotes (Aa × Aa)", ["when crossing a homozygote with a homozygote", "when crossing a heterozygote with a recessive", "when planting local varieties"], "As a result of Aa × Aa, the F2 phenotype is 3:1, and the genotype is 1:2:1."),
        bio('bio5_1_q12', "What are allele genes?", "to a pair of genes specifying a character", ["to genes that determine different traits", "to a pair of chromosomes", "to the sum of gametes"], "The pea color genes are paired genes - allelic genes.")
      ]
    },
    {
      id: 'bio5-2',
      title: "Interbreeding and variation",
      subtitle: "Stage 2 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio5_2_q1', "What ratio is observed in the F2 in a diduragay cross?", '9 : 3 : 3 : 1', ['3 : 1', '1 : 1', '1 : 2 : 1'], "Separation of two pairs of characters is 9:3:3:1."),
        bio('bio5_2_q2', "What does analytical hybridization determine?", "the genotype of a heterozygous organism", ["level of dominance", "number of mutations", "chromosome number"], "The genotype is determined by crossing a heterozygote with a recessive homozygote."),
        bio('bio5_2_q3', "How are genes on one chromosome inherited?", "together", ["independent", "only dominantly", "only recessively"], "Genes on one chromosome are passed on together (Morgan)."),
        bio('bio5_2_q4', "What are sex chromosomes in humans?", "XX in a woman, XY in a man", ["XY in a woman, XX in a man", "both have XX", "XY in both"], "Female homogametic (XX), male heterogametic (XY)."),
        bio('bio5_2_q5', "What determines the sex of a child?", "X or Y sperm from the father", ["an egg cell from the mother", "chromosome number", "ambient temperature"], "There is only X in the egg cell, the sex is determined by the spermatozoa."),
        bio('bio5_2_q6', "What is mutation?", "to the change of genetic material", ["to environmental changes", "to cell division", "to protein synthesis"], "Mutation is a change at the level of DNA (gene, chromosome)."),
        bio('bio5_2_q7', "Is modification variation inherited?", "no, it won't pass", ["yes, it will always pass", "passes only in plants", "it passes only in animals"], "The modification is environmental and not hereditary."),
        bio('bio5_2_q8', "What is the reaction rate?", "the limit of change of the character under the influence of the environment", ["mutation frequency", "chromosome length", "number of genes"], "The reaction rate is the adaptation limit of the organism."),
        bio('bio5_2_q9', "How many phenotypic groups does the F2 divide into in a diduragay cross?", '4 ta', ['2 ta', '3 ta', '8 ta'], "Phenotype 9:3:3:1 — four groups."),
        bio('bio5_2_q10', "Who discovered that genes are inherited together?", 'T. Morgan', ['G. Mendel', 'N.I. Vavilov', 'S.G. Navashin'], "T. Morgan and his students identified."),
        bio('bio5_2_q11', "What kind of sex cells does the female body produce?", "X-chromosomal only", ["X and Y chromosomes", "only with a Y chromosome", "XX and XY chromosomes"], "Since the female has XX, the egg cell carries only X."),
        bio('bio5_2_q12', "What are the two types of genetic variation?", "mutational and combinatorial", ["modification and phenotypic", "somatic and modification", "only mutation"], "Hereditary variation is mutational and combinatorial.")
      ]
    },
    {
      id: 'bio5-3',
      title: "Section V test",
      subtitle: "Final test • 15 questions",
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio5_3_q1', "What is a phenotype?", "the totality of visible signs of an organism", ["the sum of all genes", "number of chromosomes", "number of mutations"], "Phenotype - external and internal signs."),
        bio('bio5_3_q2', "How is hemophilia inherited?", "Attached to the X chromosome", ["Attached to the Y chromosome", "via an autosome", "only from mother to daughters"], "Hemophilia and color blindness are recessive traits linked to the X chromosome."),
        bio('bio5_3_q3', "What is Down syndrome?", "associated with changes in the number of chromosomes", ["only related to nutrition", "viral disease", "immune disease"], "Down, Klinefelter, Shershevsky-Turner - chromosomal diseases."),
        bio('bio5_3_q4', "Which method of studying genetic diseases analyzes family trees?", "geneological method", ["biochemical method", "cytological method", "statistical method"], "The genealogical method studies heredity by genealogy."),
        bio('bio5_3_q5', "Which hormone is deficient in diabetes?", 'insulin', ['adrenalin', "thyroxine", "testosterone"], "If the pancreas secretes less insulin, the amount of sugar in the blood increases."),
        bio('bio5_3_q6', "Where does generative mutation occur?", "in germ cells", ["in skin cells", "in muscle cells", "in blood cells"], "A mutation in a germ cell is passed on to the offspring."),
        bio('bio5_3_q7', "What is pleiotropy?", "effect of one gene on several traits", ["determination of one trait by more than one gene", "exchange of genes", "an increase in the number of chromosomes"], "Pleiotropy — one gene affects many traits."),
        bio('bio5_3_q8', "What is the effect of non-allelic genes on the same trait called?", "polymer", ["complementarity", "crossover", "dominance"], "In the polymorphic effect, several genes amplify one trait."),
        bio('bio5_3_q9', "What is a genotype?", "the sum of all the genes of an organism", ["sum of external characters", "number of chromosomes", "change of one sign"], "Genotype is a set of genetic factors (genes)."),
        bio('bio5_3_q10', "What causes combinatorial variability?", "due to the recombination of genes (crossover, independent distribution).", ["under the influence of the environment", "due to the change in the amount of water", "at the expense of nutrition"], "New combinations of genes are formed in combinatorial variation."),
        bio('bio5_3_q11', "How is color blindness inherited?", "As a recessive trait linked to the X chromosome", ["Attached to the Y chromosome", "only from mother to daughters", "autosomal dominant"], "Color blindness and hemophilia are recessive traits linked to the X chromosome."),
        bio('bio5_3_q12', "What is the chromosome set in Klinefelter syndrome?", 'XXY', ['XO', 'XXX', 'XYY'], "Klinefelter — XXY, Shershevsky-Turner — XO."),
        bio('bio5_3_q13', "What does the biochemical method help to determine?", "disorders in metabolism", ["chromosome structure", "genealogy", "number of mutations"], "The biochemical method detects enzyme and metabolic disorders."),
        bio('bio5_3_q14', "What does the cytological method study?", "the number and structure of chromosomes", ["character development", "blood groups", "protein content"], "In the cytological method, chromosomes are examined under a microscope."),
        bio('bio5_3_q15', "What question does the twins method answer?", "determines the effect of genotype and environment on the character", ["determines the number of chromosomes", "helps to create variety", "causes mutation"], "Environmental effects are studied by comparing identical twins.")
      ]
    }
  ]
};

const bioUnit6 = {
  id: 'bio6',
  unitLabel: "Section VI",
  emoji: '🌾',
  title: "Basis of selection",
  titleUz: "Varieties and breeds, selection methods",
  desc: "§ 60-64: centers of origin, artificial selection, hybridization, polyploidy, Uzbek breeders (Book pages 141-148)",
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0c8ecb]',
  lessons: [
    {
      id: 'bio6-t',
      title: "Explanation: Breeding and breeding",
      subtitle: "Theory • read first",
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: "What is selection?",
          text: "Breeding is the science and practice of creating new varieties, breeds, and strains with beneficial traits by humans.",
          bullets: [
            "A variety is a population of plants created by humans",
            "A breed is a population of animals created by humans",
            "A strain is an artificial population of microorganisms",
            "Each variety and breed has its own reaction norm"
          ]
        },
        {
          heading: "Centers of origin",
          text: "N.I. Vavilov identified the centers of origin of cultivated plants.",
          bullets: [
            "Initially 7, now up to 12 centers have been identified",
            "Abyssinia (Ethiopia) - barley, bananas, coffee",
            "Central America - corn, beans, pepper, cocoa",
            "South America — potatoes, pineapples, tobacco"
          ]
        },
        {
          heading: "Selection methods",
          text: "The main methods are artificial selection and hybridization:",
          bullets: [
            "Artificial selection: public and individual",
            "Hybridization: proximate (within species) and distant (interspecies)",
            "Heterosis is the strong development of the first generation hybrid",
            "Polyploidy - artificial increase in the number of chromosomes (increases fertility)",
            "Mutagenesis is the creation of artificial mutations"
          ]
        },
        {
          heading: "Selection of Uzbekistan",
          text: "Cotton, wheat and fruit varieties have been created in our country.",
          bullets: [
            "\"Ulugbek-600\" and \"Sanzor\" varieties of wheat",
            "Academician J.A. Musayev - cotton genetic collection",
            "People's breeder Mr. Rizamat",
            "Microorganism selection is used in the separation of drugs, proteins, and metals"
          ]
        }
      ]
    },
    {
      id: 'bio6-1',
      title: "Variety, breed and centers of origin",
      subtitle: "Stage 1 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio6_1_q1', "What does selection learn and create?", "to create new varieties, breeds and strains", ["cell structure", "the genetic code", "photosynthesis"], "Breeding is the creation of a variety, breed, strain with useful characteristics."),
        bio('bio6_1_q2', "What is the variety?", "man-made plant population", ["wild plant species", "group of animals", "type of microorganism"], "A variety is an artificial population of cultivated plants."),
        bio('bio6_1_q3', "Who identified the centers of origin of cultivated plants?", 'N.I. Vavilov', ['G. Mendel', 'T. Morgan', 'I. Michurin'], "Vavilov identified 7 centers, now there are 12."),
        bio('bio6_1_q4', "Where did the potato come from?", "South America", ["Abyssinia", "Central America", "Mediterranean Sea"], "South America is the homeland of potatoes, pineapples and tobacco."),
        bio('bio6_1_q5', "What center does corn belong to?", "Central America", ["Abyssinia", "South America", "India"], "Central America - corn, beans, pepper, cocoa."),
        bio('bio6_1_q6', "What is the breed and variety defined by?", "will have its own reaction norm", ["lives in the wild", "it will be without heredity", "lives only one year"], "Each breed and variety has its own reaction norm."),
        bio('bio6_1_q7', "What is an artificial population of microorganisms called?", "strain", ["variety", "breed", "population"], "A strain is an artificial population of microorganisms."),
        bio('bio6_1_q8', "What is the white leghorn chicken breed famous for?", "lays many eggs", ["abundance of meat", "large size", "wildness"], "White Leghorn is an egg-laying breed."),
        bio('bio6_1_q9', "How many centers of origin of cultivated plants are there now?", '12 ta', ['7 ta', '5 ta', '20 ta'], "Vavilov first identified 7, then up to 12 centers."),
        bio('bio6_1_q10', "What center does the bean belong to?", "Central America", ["Abyssinia", "South America", "India"], "Central America - corn, beans, pepper, cocoa."),
        bio('bio6_1_q11', "Who is the person known as the people's breeder?", "Thank you father", ['J.A. Musayev', 'N.I. Vavilov', 'S.G. Navashin'], "Father Rizamat is famous as a national breeder."),
        bio('bio6_1_q12', "What is a breed?", "human-created animal populations", ["a group of wild animals", "plant variety", "strain of microorganism"], "A breed is an artificially created population of animals.")
      ]
    },
    {
      id: 'bio6-2',
      title: "Selection methods",
      subtitle: "Stage 2 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio6_2_q1', "What are the main methods of selection?", "artificial selection and hybridization", ["photosynthesis and respiration", "mitosis and meiosis", "diffusion and osmosis"], "Breeding is based on selection and hybridization."),
        bio('bio6_2_q2', "What is heterosis?", "strong development of the first generation hybrid", ["hereditary disease", "type of mutation", "a decrease in the number of chromosomes"], "Heterosis - hybrid power (hybrid power)."),
        bio('bio6_2_q3', "What is polyploidy?", "artificial increase in the number of chromosomes", ["decrease in the number of chromosomes", "fusion of genes", "loss mutation"], "Polyploid plants are large and productive."),
        bio('bio6_2_q4', "What are the most common polyploid varieties of plants?", "alfalfa, sugar beet, rye", ["cotton and rice", "potatoes and corn", "apple and pear"], "Alfalfa, sugar beet, rye, buckwheat, oil plants."),
        bio('bio6_2_q5', "What is long hybridization?", "interspecific or intergenerational hybridization", ["interbreeding within the same species", "only self-breeding", "artificial mutation"], "Long range hybridization is the crossing of different species."),
        bio('bio6_2_q6', "Why are artificial mutations used in selection?", "to increase genetic diversity", ["to destroy heredity", "to divide the cell", "to dry the variety"], "Mutagenesis gives the breeder new material."),
        bio('bio6_2_q7', "In which field is selection of microorganisms used?", "in obtaining medicine, protein and beneficiating ores", ["only in food", "only in construction", "only in textiles"], "Microorganisms are used in medicine, metallurgy and food production."),
        bio('bio6_2_q8', "What is the basis of individual selection?", "to select individual organisms based on their characteristics", ["to select the entire population", "not to confuse", "to wait for the mutation"], "In individual selection, each organism is evaluated individually."),
        bio('bio6_2_q9', "What is mass selection based on?", "to select the entire population based on its sign", ["to select only one organism", "hybridization", "to form polyploidy"], "In mass selection, many individuals with the same characteristics are separated."),
        bio('bio6_2_q10', "What is close hybridization?", "hybridization of forms within the same species", ["crossbreeding different species", "creation of artificial mutation", "only self-breeding"], "Close hybridization is carried out within a species."),
        bio('bio6_2_q11', "In which generation is heterosis strongly manifested?", "in the first (F1) generation", ["in the second (F2) generation", "only in later generations", "unknown"], "Heterosis is strong in F1 and decreases in the next generation."),
        bio('bio6_2_q12', "What is mutagenesis?", "creation of artificial mutations", ["natural selection", "Hybridization", "vegetative propagation"], "Mutagenesis is carried out by X-rays, ultraviolet rays and chemicals.")
      ]
    },
    {
      id: 'bio6-3',
      title: "Section VI test",
      subtitle: "Final test • 15 questions",
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio6_3_q1', "What are \"Ulugbek-600\" and \"Sanzor\"?", "High-yielding wheat varieties created in istan", ["cotton varieties", "strains of microorganisms", "animal breeds"], "These varieties are adapted to the conditions of our country."),
        bio('bio6_3_q2', "Who contributed to the creation of the cotton genetic collection?", "Academician J.A. Musayev", ['S.G. Navashin', 'N.I. Vavilov', "R. Hook"], "J.A. Musayev and his students worked in cotton selection."),
        bio('bio6_3_q3', "A pure line (variety) is a population of organisms of what kind?", "artificially created by man", ["formed as a result of natural selection", "only wild", "formed by viruses"], "A breed is an artificially created population with stable properties."),
        bio('bio6_3_q4', "What plants are native to the center of Abyssinia (Ethiopia)?", "barley, banana, coffee", ["potato, pineapple", "corn, beans", "cotton, wheat"], "The center of Abyssinia is barley, banana, coffee tree."),
        bio('bio6_3_q5', "What is the purpose of selection in selection?", "to strengthen profitable economic signs", ["to lose the characters", "to break heredity", "to reduce the number of chromosomes"], "Selection preserves useful characters and excludes unnecessary ones."),
        bio('bio6_3_q6', "What is observed in plants as a result of polyploidy?", "large size and high productivity", ["crushing", "loss of mutation", "chromosome loss"], "Polyploid plants actively synthesize organic matter."),
        bio('bio6_3_q7', "What event is used to introduce new varieties of plants?", "excursion", ["exam", "laboratory", "dictation"], "§ 64 - excursion, study of new varieties."),
        bio('bio6_3_q8', "What is extracted from ores using microorganisms?", "metals", ['suv', "sugar", "starch"], "Microorganisms are used to extract metals in metallurgy."),
        bio('bio6_3_q9', "Who created the theoretical foundations of selection?", 'N.I. Vavilov', ['G. Mendel', "R. Hook", 'S.G. Navashin'], "N.I. Vavilov created the doctrine of centers of origin."),
        bio('bio6_3_q10', "What is the main difference between breed and breed?", "variety - plant, breed - animal population", ["variety - wild, breed - cultivated", "the two are the same", "breed exists only in microorganisms"], "Varieties apply to plants, breeds of animals, strains of microorganisms."),
        bio('bio6_3_q11', "What are the two types of artificial selection?", "public and individual", ["near and far", "mutational and combinatorial", "natural and artificial"], "Selection can be public or individual."),
        bio('bio6_3_q12', "What are the two types of hybridization?", "near and far", ["public and individual", "dry and wet", "artificial and natural"], "Hybridization can be within a species or between species."),
        bio('bio6_3_q13', "What is created in the selection of microorganisms?", "strain", ["variety", "breed", "hybrid"], "A new strain is created in microorganisms."),
        bio('bio6_3_q14', "What crop does the name \"Sanzor\" belong to?", "wheat", ["cotton", "rice", "corn"], "\"Sanzor\" and \"Ulugbek-600\" are wheat varieties."),
        bio('bio6_3_q15', "Potatoes, pineapples and tobacco originated from which center?", "South America", ["Abyssinia", "Central America", "Mediterranean Sea"], "Central South America — potatoes, pineapples, tobacco.")
      ]
    }
  ]
};


// ==========================================
// Module: src/data/biology/bioRegistry.js
// ==========================================

// Biologiya 9-sinf — 6 bo‘lim, har biri nazariya darsi bilan boshlanadi
const biologyUnits = [
  bioUnit1,
  bioUnit2,
  bioUnit3,
  bioUnit4,
  bioUnit5,
  bioUnit6
];


// ==========================================
// Module: src/data/satvocab/satVocabSets.js
// ==========================================
// Sattashkent Vocabook (Version 3) — "College Panda 400 Words" to‘plamidan
// boblar (Set) bo‘yicha so‘zlar: so‘z, izoh (definition) va antonim.
const SAT_VOCAB_SETS = [
  {
    id: 'sv1',
    book: 'College Panda 400 Words',
    pages: '8–13',
    title: "Set 1: Key SAT words",
    words: [
      { word: 'erratic', definition: 'unpredictable, inconsistent, irregular', antonym: 'predictable' },
      { word: 'secluded', definition: 'hard to reach, hidden away', antonym: 'accessible' },
      { word: 'fluctuate', definition: 'to rise and fall irregularly', antonym: 'stabilize' },
      { word: 'exalt', definition: 'to praise, to worship', antonym: 'criticize' },
      { word: 'admonish', definition: 'to warn or scold someone', antonym: 'praise' },
      { word: 'abrupt', definition: 'sudden, unexpected, without warning', antonym: 'gradual' },
      { word: 'content', definition: 'satisfied', antonym: 'discontent' },
      { word: 'eccentric', definition: 'uncommon, strange', antonym: 'conventional' },
      { word: 'mired', definition: 'stuck in mud', antonym: 'free' },
      { word: 'colloquial', definition: 'used in casual conversation', antonym: 'formal' },
      { word: 'reconcile', definition: 'to settle differences, make compatible', antonym: 'estrange' },
      { word: 'alienate', definition: 'to make someone feel isolated or lonely', antonym: 'befriend' },
      { word: 'distinguish', definition: 'to tell the difference between', antonym: 'confuse' },
      { word: 'adequate', definition: 'sufficient, enough, acceptable', antonym: 'inadequate' },
      { word: 'contend', definition: 'to deal with, or to claim confidently', antonym: 'surrender' },
      { word: 'skeptical', definition: 'having doubts', antonym: 'trusting' },
      { word: 'enfranchise', definition: 'to give the right to vote', antonym: 'disenfranchise' },
      { word: 'sophisticated', definition: 'having worldly experience, or complicated', antonym: 'naive' },
      { word: 'radical', definition: 'thorough, fundamental, or extreme', antonym: 'conservative' },
      { word: 'formulate', definition: 'to create or think up', antonym: 'destroy' },
      { word: 'attest', definition: 'to confirm or verify', antonym: 'deny' },
      { word: 'vexing', definition: 'annoying, irritating', antonym: 'pleasing' },
      { word: 'unassuming', definition: 'humble, low-key', antonym: 'arrogant' },
      { word: 'coerce', definition: 'to pressure or force someone', antonym: 'persuade' },
      { word: 'adept', definition: 'very skilled at something', antonym: 'inept' }
    ]
  },
  {
    id: 'sv2',
    book: 'College Panda 400 Words',
    pages: '14–20',
    title: "Set 2: Words of thought and society",
    words: [
      { word: 'eloquent', definition: 'fluent or persuasive in speaking or writing', antonym: 'inarticulate' },
      { word: 'austere', definition: 'plain, without decoration or comforts', antonym: 'ornate' },
      { word: 'dread', definition: 'to fear, to be afraid of', antonym: 'welcome' },
      { word: 'inevitable', definition: 'unavoidable', antonym: 'avoidable' },
      { word: 'stress', definition: 'to emphasize', antonym: 'downplay' },
      { word: 'spawn', definition: 'to produce, generate, or create', antonym: 'destroy' },
      { word: 'renounce', definition: 'to give up, deny, or surrender', antonym: 'accept' },
      { word: 'unprecedented', definition: 'never done or known before', antonym: 'common' },
      { word: 'broach', definition: 'to bring up a difficult subject', antonym: 'avoid' },
      { word: 'proxy', definition: 'a person who acts for another; a substitute', antonym: 'principal' },
      { word: 'detrimental', definition: 'harmful, damaging', antonym: 'beneficial' },
      { word: 'secular', definition: 'having no religious or spiritual basis', antonym: 'sacred' },
      { word: 'innovative', definition: 'new and different', antonym: 'traditional' },
      { word: 'tangible', definition: 'real and able to be touched', antonym: 'intangible' },
      { word: 'disseminate', definition: 'to spread widely, especially information', antonym: 'conceal' },
      { word: 'delegate', definition: 'to assign a task to another person', antonym: 'retain' },
      { word: 'apparent', definition: 'clearly visible or understood; obvious', antonym: 'hidden' },
      { word: 'postulate', definition: 'to suggest or propose something', antonym: 'reject' },
      { word: 'speculate', definition: 'to guess without firm evidence', antonym: 'prove' },
      { word: 'bazaar', definition: 'a market selling many kinds of goods', antonym: 'boutique' },
      { word: 'sporadic', definition: 'scattered, irregular, unpredictable', antonym: 'consistent' },
      { word: 'suffrage', definition: 'the right to vote', antonym: 'disqualification' },
      { word: 'incredulous', definition: 'unwilling or unable to believe something', antonym: 'believing' },
      { word: 'idealistic', definition: 'unrealistically aiming for perfection', antonym: 'realistic' },
      { word: 'conflate', definition: 'to mix or combine into one', antonym: 'separate' }
    ]
  },
  {
    id: 'sv3',
    book: 'College Panda 400 Words',
    pages: '20–24',
    title: "Set 3: Thought and language words",
    words: [
      { word: 'paucity', definition: 'poverty, scarcity', antonym: 'abundance' },
      { word: 'ephemeral', definition: 'temporary, short-lived', antonym: 'permanent' },
      { word: 'prompt', definition: 'to cause someone to take action', antonym: 'discourage' },
      { word: 'reverence', definition: 'deep respect for someone or something', antonym: 'disrespect' },
      { word: 'disparity', definition: 'a great difference', antonym: 'similarity' },
      { word: 'dispassionate', definition: 'not influenced by strong emotion, fair-minded', antonym: 'biased' },
      { word: 'phenomenon', definition: 'a noteworthy occurrence or situation', antonym: 'ordinary' },
      { word: 'boast', definition: 'to brag, to show off', antonym: 'humble' },
      { word: 'irksome', definition: 'irritating, annoying', antonym: 'pleasant' },
      { word: 'allude', definition: 'to suggest or refer to something indirectly', antonym: 'state directly' },
      { word: 'omnipotence', definition: 'having unlimited or great power', antonym: 'powerlessness' },
      { word: 'provoke', definition: 'to cause a reaction or emotion, usually anger', antonym: 'pacify' },
      { word: 'indulge', definition: 'to allow oneself to enjoy a pleasure', antonym: 'abstain' },
      { word: 'entrenched', definition: 'firmly established and unlikely to change', antonym: 'flexible' },
      { word: 'inherent', definition: 'built-in, a permanent or essential characteristic', antonym: 'acquired' },
      { word: 'vernacular', definition: 'everyday informal language, local dialect', antonym: 'formal language' },
      { word: 'inquisition', definition: 'interrogation, intense questioning', antonym: 'neglect' },
      { word: 'anecdote', definition: 'a short personal story', antonym: 'long narrative' },
      { word: 'malign', definition: 'evil in nature, harmful', antonym: 'benevolent' },
      { word: 'anomaly', definition: 'an oddity, something that is not normal', antonym: 'normality' },
      { word: 'inhibit', definition: 'to hold back, suppress, or prevent', antonym: 'encourage' },
      { word: 'mutable', definition: 'changeable', antonym: 'fixed' },
      { word: 'petty', definition: 'of little importance', antonym: 'significant' },
      { word: 'avid', definition: 'passionate about something', antonym: 'indifferent' },
      { word: 'invoke', definition: 'to call on or refer to something', antonym: 'dismiss' }
    ]
  },
  {
    id: 'sv4',
    book: 'College Panda 400 Words',
    pages: '25–32',
    title: "Set 4: Action and verb words",
    words: [
      { word: 'imprudent', definition: 'foolish, reckless', antonym: 'wise' },
      { word: 'tenacity', definition: 'persistence, determination', antonym: 'weakness' },
      { word: 'venerable', definition: 'respected', antonym: 'disrespected' },
      { word: 'authoritarian', definition: 'enforcing strict obedience to authority', antonym: 'democratic' },
      { word: 'quarrel', definition: 'an angry argument or disagreement', antonym: 'agreement' },
      { word: 'yield', definition: 'to produce a result, or to surrender', antonym: 'resist' },
      { word: 'ambivalent', definition: 'having mixed feelings', antonym: 'decisive' },
      { word: 'endeavor', definition: 'to try hard to do something', antonym: 'give up' },
      { word: 'insurrection', definition: 'a violent uprising or rebellion', antonym: 'peace' },
      { word: 'contemplate', definition: 'to think about for a long time', antonym: 'ignore' },
      { word: 'compel', definition: 'to force someone to do something', antonym: 'discourage' },
      { word: 'feasible', definition: 'possible to do easily or conveniently', antonym: 'impossible' },
      { word: 'conjecture', definition: 'an unproven opinion, a guess', antonym: 'fact' },
      { word: 'arbitrary', definition: 'based on random choice rather than reason', antonym: 'reasoned' },
      { word: 'reinforce', definition: 'to make stronger', antonym: 'weaken' },
      { word: 'temper', definition: 'to serve as a neutralizing force', antonym: 'intensify' },
      { word: 'decree', definition: 'an official order or command', antonym: 'suggestion' },
      { word: 'brevity', definition: 'concise use of words in speech or writing', antonym: 'verbosity' },
      { word: 'equivocal', definition: 'open to more than one interpretation; unclear', antonym: 'clear' },
      { word: 'stronghold', definition: 'a strongly defended place, a fortress', antonym: 'vulnerability' },
      { word: 'conceive', definition: 'to form or create a plan or idea', antonym: 'destroy' },
      { word: 'vanity', definition: 'excessive pride in oneself', antonym: 'humility' },
      { word: 'sluggish', definition: 'slow-moving', antonym: 'energetic' },
      { word: 'intuition', definition: 'instinct, understanding something immediately', antonym: 'logic' },
      { word: 'inexorable', definition: 'impossible to stop or prevent', antonym: 'stoppable' }
    ]
  }
];


// ==========================================
// Module: src/data/satvocab/satVocabRegistry.js
// ==========================================

const VOCAB_OPTION_LABELS = ["A", "B", "C", "D"];
const VOCAB_THEMES = [
  { color: 'blue', bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#1899d6]', from: 0 },
  { color: 'purple', bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#993aff]', from: 1 }
];

function pickVocabDistractors(pool, correctValue, field, count = 3) {
  const others = pool.filter((w) => w[field] !== correctValue);
  const picked = [];
  const used = new Set();
  while (picked.length < count && used.size < others.length) {
    const idx = Math.floor(Math.random() * others.length);
    if (used.has(idx)) continue;
    used.add(idx);
    picked.push(others[idx][field]);
  }
  return picked;
}

function makeVocabOptions(correctText, distractors) {
  const raw = [
    { id: 'opt_a', text: correctText, correct: true, isPlainText: true },
    ...distractors.map((text, i) => ({ id: `opt_${i}`, text, correct: false, isPlainText: true }))
  ];
  return raw.map((opt, idx) => ({ ...opt, label: VOCAB_OPTION_LABELS[idx] || String(idx + 1) }));
}

// Har bir so‘z uchun 2 xil savol: izoh -> so‘z va so‘z -> izoh.
// Savol matni inglizcha (question) va o‘zbekcha (questionUz) saqlanadi.
// Javob variantlari har doim inglizcha qoladi.
function buildVocabQuestions(set) {
  const questions = [];

  set.words.forEach((item, idx) => {
    const wordDistractors = pickVocabDistractors(set.words, item.word, 'word');
    const defDistractors = pickVocabDistractors(set.words, item.definition, 'definition');

    questions.push({
      id: `${set.id}_def_${idx + 1}`,
      type: EXERCISE_TYPES.SAT_MC,
      lessonId: `${set.id}-2`,
      question: `Which word means «${item.definition}»?`,
      questionUz: `«${item.definition}» choose the word meaning:`,
      mathPlain: true,
      math: null,
      options: makeVocabOptions(item.word, wordDistractors),
      explanation: `«${item.word}» — ${item.definition}. Antonym: ${item.antonym}.`
    });

    questions.push({
      id: `${set.id}_word_${idx + 1}`,
      type: EXERCISE_TYPES.SAT_MC,
      lessonId: `${set.id}-2`,
      question: `What does «${item.word}» mean?`,
      questionUz: `«${item.word}What does the word mean?`,
      mathPlain: true,
      math: null,
      options: makeVocabOptions(item.definition, defDistractors),
      explanation: `«${item.word}» — ${item.definition}. Antonym: ${item.antonym}.`
    });
  });

  return questions;
}

// Lug‘at bo‘limida mashq qilish uchun juftliklar (so‘z — izoh)
function buildGlossaryQuestions(set) {
  const questions = [];
  const chunkSize = 5;
  for (let i = 0; i < set.words.length; i += chunkSize) {
    const chunk = set.words.slice(i, i + chunkSize);
    questions.push(
      gl(
        `${set.id}_gl_${i / chunkSize + 1}`,
        'Match each SAT word with its English definition:',
        chunk.map((w) => ({ en: w.word, uz: w.definition })),
        chunk.map((w) => `${w.word} — ${w.definition}.`).join(' ')
      )
    );
  }
  return questions;
}

function vocabTheorySections(set, index) {
  const bullets = set.words.map(
    (w) => `${w.word} — ${w.definition} (antonym: ${w.antonym})`
  );
  return [
    {
      heading: "What is this chapter about?",
      text: `This is from Sattashkent Vocabook ${set.book} from the collection ${set.pages}-pages. In chapter ${set.words.length} There is a word SAT. A definition and an antonym are given for each word.`
    },
    {
      heading: "How do we learn?",
      text: "Read the word list first. Then in the \"Word Test\" lesson, you choose the word that matches the explanation. Answer options remain in English. At the end of the \"Vocabulary exercise\" lesson, you will match the word and the explanation."
    },
    {
      heading: "Change language",
      text: "If your level is low, click the EN / US button in the upper right corner. The question will be , and the answers will be in English. After the test, the language will switch back to English."
    },
    {
      heading: `Bob ${index + 1} words (${set.words.length} ta)`,
      bullets
    }
  ];
}

function buildVocabUnit(set, index) {
  const theme = VOCAB_THEMES[index % VOCAB_THEMES.length];
  const questions = buildVocabQuestions(set);

  return {
    id: 101 + index,
    unitLabel: `Chapter ${index + 1}`,
    title: `Chapter ${index + 1}: ${set.title}`,
    titleUz: `Bob ${index + 1} — ${set.title}`,
    desc: `${set.book} • ${set.pages}-pages • ${set.words.length} a word`,
    color: theme.color,
    bannerBg: theme.bannerBg,
    lessons: [
      {
        id: `${set.id}-1`,
        title: `Bob ${index + 1}: List of words`,
        subtitle: "Stage 1 • Theory",
        kind: 'theory',
        xp: 10,
        alwaysUnlocked: index === 0,
        sections: vocabTheorySections(set, index)
      },
      {
        id: `${set.id}-2`,
        title: `Bob ${index + 1}: Word test`,
        subtitle: "Stage 2 • Test • 10 questions",
        kind: 'vocab',
        sessionSize: 10,
        xp: 30,
        forgiving: true,
        words: set.words,
        questions
      },
      {
        id: `${set.id}-3`,
        title: `Bob ${index + 1}: Vocabulary exercise`,
        subtitle: "Stage 3 • Pairing • 5 questions",
        kind: 'glossary',
        sessionSize: 5,
        xp: 15,
        forgiving: true,
        questions: buildGlossaryQuestions(set)
      }
    ]
  };
}

const satVocabUnits = SAT_VOCAB_SETS.map((set, index) => buildVocabUnit(set, index));


// ==========================================
// Module: src/data/satmath/satMathUnits.js
// ==========================================

// Sattashkent MathBook (College Board real exam questions 2023–2025) —
// mavzular bo‘yicha, kitobdagi tartibda. Aralashtirilmaydi.
const satMathUnits = [
  {
    id: 201,
    unitLabel: 'Algebra',
    title: 'Algebra',
    titleUz: 'Algebra',
    desc: "SAT MathBook • Expressions (pages 9–13)",
    color: 'green',
    bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
    lessons: [
      {
        id: 'sm-alg-1',
        title: 'Algebra formulas',
        subtitle: "Stage 1 • Theory",
        kind: 'theory',
        xp: 10,
        alwaysUnlocked: true,
        sections: [
          {
            heading: 'Integer, domain, range',
            bullets: [
              "Integer is a whole number, not a decimal.",
              "Domain (x) is the possible values ​​of x.",
              "Range (y) — possible values ​​of y.",
              "The x-intercept is the point where y = 0.",
              "The y-intercept is the point where x = 0."
            ]
          },
          {
            heading: 'Line: slope-intercept form',
            bullets: [
              'y = mx + b',
              "m — slope (deviation): m = (y2 − y1) / (x2 − x1) = rise / run",
              "b — y-intercept (value at x = 0)",
              "Two lines are parallel if they have the same m (no solution if b is different).",
              "If both m and b are the same, it is an infinite solution."
            ]
          },
          {
            heading: 'Standard form: a1x + b1y = c1, a2x + b2y = c2',
            bullets: [
              "One solution: a1/a2 ≠ b1/b2",
              "No solution: a1/a2 = b1/b2 ≠ c1/c2",
              "Infinite solution: a1/a2 = b1/b2 = c1/c2"
            ]
          },
          {
            heading: "What's in this section?",
            text: "The following tests are from the \"Expressions\" topic of the book. The questions are asked in the order of the book and the topic is not mixed. Under each question there is an answer and a short explanation."
          }
        ]
      },
      {
        id: 'sm-alg-2',
        title: 'Expressions I (1–12)',
        subtitle: "Stage 2 • Test • 12 questions",
        kind: 'lesson',
        fixedOrder: true,
        sessionSize: 12,
        xp: 30,
        forgiving: true,
        questions: [
          mc("cm_exp_1", 'Which expression is equivalent to 7x(x + 4)?', '7x(x + 4)',
            '7x^2 + 28x', ['7x^2 + 4', '8x^2 + 4', '8x^2 + 11x'],
            '7x · x = 7x², 7x · 4 = 28x.'),
          mc('sm_exp_2', 'For an object with a mass of 65 kilograms, the equation relates kinetic energy K (joules) to speed v (m/s). Which equation expresses v in terms of K?', '65 = \\frac{2K}{v^2}',
            'v = \\sqrt{\\frac{2K}{65}}', ['v = \\frac{2K}{65^2}', 'v = \\frac{65^2}{2K}', 'v = \\sqrt{\\frac{65}{2K}}'],
            "v² = 2K/65, so v = √(2K/65)."),
          mc("cm_exp_3", 'The percent increase in mass of a red kangaroo from 110 to 210 days old was 773%. If its mass was k grams at 110 days, which expression gives its mass at 210 days?', null,
            '8.73k', ['0.07k', '1.07k', '7.73k'],
            "773% increase: k + 7.73k = 8.73k."),
          mc("cm_exp_4", 'The percent increase in mass of a red kangaroo from 90 to 160 days old was 438%. If its mass was k grams at 90 days, which expression gives its mass at 160 days?', null,
            '5.38k', ['0.06k', '1.06k', '4.38k'],
            "438% increase: k + 4.38k = 5.38k."),
          mc("cm_exp_5", 'Which expression is equivalent to (8nr² + 2nr) + (4n²r + 3nr)?', null,
            '8nr^2 + 4n^2r + 5nr', ['12n^2r^2 + 5nr', '12n^3r^3 + 5n^2r^2', '32n^3r^3 + 6n^2r^2'],
            "2nr + 3nr = 5nr; the remaining terms are added as they are."),
          mc("cm_exp_6", 'R = 0.43l / A relates the resistance R (ohms) of a wire to its length l (meters) and area A (m²). Which equation expresses l in terms of R and A?', 'R = \\frac{0.43l}{A}',
            'l = \\frac{AR}{0.43}', ['l = \\frac{R - A}{0.43}', 'l = \\frac{R + A}{0.43}', 'l = \\frac{0.43R}{A}'],
            "R·A = 0.43l, so λ = AR / 0.43."),
          mc("cm_exp_7", 'Which expression is equivalent to 6x(x + 7)?', '6x(x + 7)',
            '6x^2 + 42x', ['6x^2 + 7x', '7x^2 + 7x', '6x^2 + 13x'],
            '6x · x = 6x², 6x · 7 = 42x.'),
          mc("cm_exp_8", 'b − 38 = x / y relates the positive numbers b, x and y. Which equation expresses x in terms of b and y?', 'b - 38 = \\frac{x}{y}',
            'x = by - 38y', ['x = by - 38', 'x = \\frac{b - 38}{y}', 'x = \\frac{by - 38}{y}'],
            "We multiply both sides by y: x = y(b − 38) = by − 38y."),
          mc("cm_exp_9", 'Which expression represents the product of (x⁻⁹y⁸z⁴) and (x⁵z⁴ + y³z⁻⁷)?', '(x^{-9}y^{8}z^{4})(x^{5}z^{4} + y^{3}z^{-7})',
            'x^{-4}y^{8}z^{8} + x^{-9}y^{11}z^{-3}',
            ['x^{-4}y^{8}z^{8} + y^{3}z^{-7}', 'x^{-4}z^{8} + x^{-9}z^{-3}', 'x^{-4}z^{8} + y^{11}z^{-3}'],
            "Add degrees: x⁻⁹·x⁵ = x⁻⁴, z⁴·z⁴ = z⁸; in the second term x⁻⁹, y⁸·y³ = y¹¹, z⁴·z⁻⁷ = z⁻³."),
          mc("cm_exp_10", 'a(b + c) = 55 relates the positive numbers a, b and c. Which equation expresses a in terms of b and c?', 'a(b + c) = 55',
            'a = \\frac{55}{b + c}', ['a = b + c', 'a = 55 - (b + c)', 'a = 55(b + c)'],
            "We divide both sides by (b + c)."),
          mc('sm_exp_11', 'a / (b + c) = 64 relates the positive numbers a, b and c. Which equation expresses a in terms of b and c?', '\\frac{a}{b + c} = 64',
            'a = 64(b + c)', ['a = b + c', 'a = 64 - (b + c)', 'a = \\frac{64}{b + c}'],
            "Multiply both sides by (b + c)."),
          mc("cm_exp_12", 'Which expression is equivalent to (3x³ − 8x + 5) − (4x⁶ + 9x − 2)?', '(3x^{3} - 8x + 5) - (4x^{6} + 9x - 2)',
            '-4x^6 + 3x^3 - 17x + 7',
            ['-x^9 - 17x - 7', '-x^9 - x + 3', '-4x^6 + 3x^3 + x + 3'],
            "The signs in the parentheses are reversed: −8x − 9x = −17x, 5 + 2 = 7.")
        ]
      },
      {
        id: 'sm-alg-3',
        title: 'Expressions II (13–24)',
        subtitle: "Stage 3 • Test • 10 questions",
        kind: 'lesson',
        fixedOrder: true,
        sessionSize: 10,
        xp: 30,
        forgiving: true,
        questions: [
          mc("cm_exp_13", 'Which expression is equivalent to v⁴ − 590v³?', 'v^{4} - 590v^{3}',
            'v^3(v - 590)', ['v^3(v + 590)', '(v^2 + 59)(v^2 - 10)', '(v^2 - 59)(v^2 - 10)'],
            "We get the general v³: v³(v − 590)."),
          mc("cm_exp_14", 'b − 19 = x / y relates the positive numbers b, x and y. Which equation expresses x in terms of b and y?', 'b - 19 = \\frac{x}{y}',
            'x = by - 19y', ['x = \\frac{b - 19}{y}', 'x = \\frac{by - 19}{y}', 'x = by - 19'],
            'x = y(b − 19) = by − 19y.'),
          mc("cm_exp_15", 'The length of a rectangle is 35 centimeters greater than its width. Which equation gives the area A, in square centimeters, in terms of the width w, in centimeters?', null,
            'A = w(w + 35)', ['A = w(35w)', 'A = w\\left(\\frac{w}{35}\\right)', 'A = w(w - 35)'],
            "Length = w + 35, area = w(w + 35)."),
          mc('sm_exp_16', 'Which expression represents the product of (x⁻⁹y⁶z⁵) and (x⁴z⁵ + y⁸z⁻⁷)?', '(x^{-9}y^{6}z^{5})(x^{4}z^{5} + y^{8}z^{-7})',
            'x^{-5}y^{6}z^{10} + x^{-9}y^{14}z^{-2}',
            ['x^{-5}y^{6}z^{10} + y^{8}z^{-7}', 'x^{-5}z^{10} + x^{-9}z^{-2}', 'x^{-5}z^{10} + y^{14}z^{-2}'],
            "x⁻⁹·x⁴ = x⁻⁵, z⁵·z⁵ = z¹⁰; in the second term y⁶·y⁸ = y¹⁴, z⁵·z⁻⁷ = z⁻²."),
          mc('sm_exp_18', 'If 5c = 15, what is the value of 5c − 8?', '5c = 15',
            '7', ['3', '67', '23'],
            '5c − 8 = 15 − 8 = 7.'),
          mc('sm_exp_19', 'A city has area x square miles and population density 1035 people per square mile. The adjacent suburb has area y square miles and density 535 people per square mile. The combined population is 13,165. Which equation represents this situation?', null,
            '1035x + 535y = 13165',
            ['1035x + 535 = 13165y', '1035x + 535 = 1570y', '1035x + 535y = 1570'],
            "Per population = density × area, sum 13,165."),
          mc("cm_exp_21", 'Which expression is equivalent to 4x(5xy)?', '4x(5xy)',
            '20x^2y', ['4x^2y', '20x^2y^2', '5x^2y^2'],
            "4 · 5 = 20, x · x = x², y is independent."),
          mc('sm_exp_22', 'Which expression is equivalent to 72t²s³ − 48t³s?', '72t^{2}s^{3} - 48t^{3}s',
            '4t^2s(18s^2 - 12t)',
            ['4t^2s(18ts - 12s)', '4ts(18s^2 - 12ts)', '4ts(18t^2s^2 - 12t)'],
            "We subtract the total 4t²s: 4t²s(18s² − 12t)."),
          mc("cm_exp_23", 'b² + 4c = 7d relates the real numbers b, c and d, where d > 4c/7. Which equation expresses b in terms of c and d?', 'b^{2} + 4c = 7d',
            'b = \\pm\\sqrt{7d - 4c}',
            ['b = \\frac{7d + 4c}{2}', 'b = \\frac{7d - 4c}{2}', 'b = \\pm\\sqrt{7d + 4c}'],
            "b² = 7d − 4c, so b = ±√(7d − 4c)."),
          mc("cm_exp_24", 'f(x) = 2x + 3, g(x) = 7x − 2, h(x) = 5x + 6. If f(x)·g(x) − h(x) = ax² + bx + c, what is the value of b?', 'f(x) = 2x + 3,\\; g(x) = 7x - 2,\\; h(x) = 5x + 6',
            '12', ['-5', '20', '22'],
            'f·g = 14x² + 17x − 6; minus h: 14x² + 12x − 12. b = 12.')
        ]
      }
    ]
  }
];


// ==========================================
// Module: src/data/testBank.js
// ==========================================

// Question bank for the tests, written from the topics of the 9th grade book.
// Algebra topics and geometry topics are kept in separate sections.
// Every topic works with a seed: each attempt gets new numbers and new questions,
// so opening the weekly test again gives a different variant.

function makeRng(seed) {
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

const BANK_TOPICS = [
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
      const isGood = rng() < 0.5;
      let c;
      if (isGood) {
        c = int(rng, b - a + 1, a + b - 1);
      } else {
        c = rng() < 0.5 ? int(rng, a + b, a + b + 6) : int(rng, 1, Math.max(1, b - a));
      }
      const correct = isGood ? 'Yes' : 'No';
      const wrong = isGood
        ? ['No', 'Only if two sides are equal', 'It depends on the angles']
        : ['Yes', 'Only if two sides are equal', 'It depends on the angles'];
      return mc(uid, `Can segments of ${a} cm, ${b} cm and ${c} cm form a triangle?`, null, correct,
        options(correct, wrong),
        isGood
          ? `${b - a} < ${c} < ${a + b}, so the triangle inequality holds.`
          : `The triangle inequality fails: ${a} + ${b} = ${a + b} and one side is ${c}.`);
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
  },
  {
    id: 'cube-sum',
    label: 'Cube of a sum',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const b = int(rng, 2, 6);
      const correct = `${v}^{3} + ${3 * b}${v}^{2} + ${3 * b * b}${v} + ${b ** 3}`;
      return mc(uid, 'Expand:', `(${v} + ${b})^{3}`, correct, options(correct, [
        `${v}^{3} + ${b ** 3}`,
        `${v}^{3} + ${3 * b}${v}^{2} + ${3 * b}${v} + ${b ** 3}`,
        `${v}^{3} - ${3 * b}${v}^{2} + ${3 * b * b}${v} - ${b ** 3}`
      ]), `(a + b)³ = a³ + 3a²b + 3ab² + b³.`);
    }
  },
  {
    id: 'sum-cubes',
    label: 'Sum of cubes',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const b = int(rng, 2, 6);
      const correct = `(${v} + ${b})(${v}^{2} - ${b}${v} + ${b * b})`;
      return mc(uid, 'Factor completely:', `${v}^{3} + ${b ** 3}`, correct, options(correct, [
        `(${v} + ${b})(${v}^{2} + ${b}${v} + ${b * b})`,
        `(${v} + ${b})^{3}`,
        `(${v} - ${b})(${v}^{2} + ${b}${v} + ${b * b})`
      ]), `a³ + b³ = (a + b)(a² - ab + b²).`);
    }
  },
  {
    id: 'diff-cubes',
    label: 'Difference of cubes',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const b = int(rng, 2, 6);
      const correct = `(${v} - ${b})(${v}^{2} + ${b}${v} + ${b * b})`;
      return mc(uid, 'Factor completely:', `${v}^{3} - ${b ** 3}`, correct, options(correct, [
        `(${v} - ${b})(${v}^{2} - ${b}${v} + ${b * b})`,
        `(${v} - ${b})^{3}`,
        `(${v} + ${b})(${v}^{2} - ${b}${v} + ${b * b})`
      ]), `a³ - b³ = (a - b)(a² + ab + b²).`);
    }
  },
  {
    id: 'quadratic-roots',
    label: 'Quadratic equation: roots',
    section: 'algebra',
    make(rng, uid) {
      const r1 = int(rng, 1, 8);
      let r2 = int(rng, 2, 9);
      if (r2 === r1) r2 = r1 + 1;
      const sum = r1 + r2;
      const prod = r1 * r2;
      const big = Math.max(r1, r2);
      const small = Math.min(r1, r2);
      const correct = `x = ${big}`;
      return mc(uid, `Solve the equation x² - ${sum}x + ${prod} = 0 and choose the larger root.`, null, correct, options(correct, [
        `x = ${small}`,
        `x = ${sum}`,
        `x = ${prod}`
      ]), `The roots are ${small} and ${big}, because ${r1} + ${r2} = ${sum} and ${r1} · ${r2} = ${prod}.`);
    }
  },
  {
    id: 'vieta-second-root',
    label: 'Vieta: the other root',
    section: 'algebra',
    make(rng, uid) {
      const r1 = int(rng, 1, 9);
      let r2 = int(rng, 1, 9);
      if (r2 === r1) r2 = r1 + 1;
      const sum = r1 + r2;
      const correct = `x = ${r2}`;
      return mc(uid, `One root of x² - ${sum}x + ${r1 * r2} = 0 is x = ${r1}. Find the other root.`, null, correct, options(correct, [
        `x = ${sum}`,
        `x = ${r1 * r2}`,
        `x = -${r1}`
      ]), `The sum of the roots is ${sum}, so the other root is ${sum} - ${r1} = ${r2}.`);
    }
  },
  {
    id: 'system-two-equations',
    label: 'System of two equations',
    section: 'algebra',
    make(rng, uid) {
      const x = int(rng, 2, 9);
      const y = int(rng, 1, 9);
      const correct = `x = ${x}`;
      return mc(uid, 'Solve the system of equations:', `x + y = ${x + y}, \\; x - y = ${x - y}`, correct, options(correct, [
        `x = ${y}`,
        `x = ${x + y}`,
        `x = ${x - y}`
      ]), `Add the equations: 2x = ${2 * x}, so x = ${x}.`);
    }
  },
  {
    id: 'linear-inequality',
    label: 'Linear inequality',
    section: 'algebra',
    make(rng, uid) {
      const a = int(rng, 2, 6);
      const x = int(rng, 2, 9);
      const k = int(rng, 1, 9);
      const c = a * x + k;
      const correct = `x > ${x}`;
      return mc(uid, 'Solve the inequality:', `${a}x + ${k} > ${c}`, correct, options(correct, [
        `x > ${x + 1}`,
        `x < ${x}`,
        `x > ${c}`
      ]), `${a}x > ${c - k}, so x > ${x}.`);
    }
  },
  {
    id: 'square-root-simplify',
    label: 'Simplify a square root',
    section: 'algebra',
    make(rng, uid) {
      const k = int(rng, 2, 7);
      const n = pick(rng, [2, 3, 5, 6, 7]);
      const correct = `${k}\\sqrt{${n}}`;
      return mc(uid, 'Simplify:', `\\sqrt{${k * k * n}}`, correct, options(correct, [
        `${k * n}\\sqrt{${n}}`,
        `${k}\\sqrt{${n * n}}`,
        `${k + 1}\\sqrt{${n}}`
      ]), `\\sqrt{${k * k * n}} = \\sqrt{${k * k}} · \\sqrt{${n}} = ${k}\\sqrt{${n}}.`);
    }
  },
  {
    id: 'triangle-area',
    label: 'Area of a triangle',
    section: 'geometry',
    make(rng, uid) {
      const b = int(rng, 4, 20);
      const h = int(rng, 3, 16);
      const area = (b * h) / 2;
      const correct = `${area} cm²`;
      return mc(uid, `A triangle has base ${b} cm and height ${h} cm. Find its area.`, null, correct, options(correct, [
        `${b * h} cm²`,
        `${b + h} cm²`,
        `${area + b} cm²`
      ]), `A = ½ · ${b} · ${h} = ${area} cm².`);
    }
  },
  {
    id: 'parallelogram-area',
    label: 'Area of a parallelogram',
    section: 'geometry',
    make(rng, uid) {
      const b = int(rng, 4, 18);
      const h = int(rng, 3, 12);
      const correct = `${b * h} cm²`;
      return mc(uid, `A parallelogram has base ${b} cm and height ${h} cm. Find its area.`, null, correct, options(correct, [
        `${(b * h) / 2} cm²`,
        `${2 * (b + h)} cm²`,
        `${b + h} cm²`
      ]), `A = b · h = ${b} · ${h} = ${b * h} cm².`);
    }
  },
  {
    id: 'trapezoid-area',
    label: 'Area of a trapezoid',
    section: 'geometry',
    make(rng, uid) {
      const a = 2 * int(rng, 2, 6);
      const b = a + 2 * int(rng, 1, 4);
      const h = int(rng, 3, 10);
      const area = ((a + b) / 2) * h;
      const correct = `${area} cm²`;
      return mc(uid, `A trapezoid has parallel sides ${a} cm and ${b} cm and height ${h} cm. Find its area.`, null, correct, options(correct, [
        `${a + b} cm²`,
        `${(a + b) * h} cm²`,
        `${area + a} cm²`
      ]), `A = ((a + b) / 2) · h = ((${a} + ${b}) / 2) · ${h} = ${area} cm².`);
    }
  },
  {
    id: 'circle-circumference',
    label: 'Circumference of a circle',
    section: 'geometry',
    make(rng, uid) {
      const r = int(rng, 2, 12);
      const correct = `${2 * r}\\pi cm`;
      return mc(uid, `A circle has radius ${r} cm. Find its circumference (in terms of π).`, null, correct, options(correct, [
        `${r}\\pi cm`,
        `${r * r}\\pi cm`,
        `${4 * r}\\pi cm`
      ]), `C = 2πr = 2 · π · ${r} = ${2 * r}π cm.`);
    }
  },
  {
    id: 'circle-area',
    label: 'Area of a circle',
    section: 'geometry',
    make(rng, uid) {
      const r = int(rng, 2, 10);
      const correct = `${r * r}\\pi cm²`;
      return mc(uid, `A circle has radius ${r} cm. Find its area (in terms of π).`, null, correct, options(correct, [
        `${2 * r}\\pi cm²`,
        `${r}\\pi cm²`,
        `${2 * r * r}\\pi cm²`
      ]), `A = πr² = π · ${r}² = ${r * r}π cm².`);
    }
  },
  {
    id: 'similar-triangles',
    label: 'Similar triangles',
    section: 'geometry',
    make(rng, uid) {
      const k = int(rng, 2, 5);
      const a = int(rng, 3, 8);
      const b = a + int(rng, 1, 4);
      const correct = `${b * k} cm`;
      return mc(uid, `Two triangles are similar. The first has sides ${a} cm and ${b} cm. The same sides of the second are ${a * k} cm and x. Find x.`, null, correct, options(correct, [
        `${b + k} cm`,
        `${b * k + 1} cm`,
        `${a * k} cm`
      ]), `The scale factor is ${k}, so x = ${b} · ${k} = ${b * k} cm.`);
    }
  },
  {
    id: 'inscribed-angle',
    label: 'Inscribed angle',
    section: 'geometry',
    make(rng, uid) {
      const angle = 5 * int(rng, 6, 34);
      const correct = deg(2 * angle);
      return mc(uid, `An inscribed angle is ${angle}°. Find the arc it subtends.`, null, correct, options(correct, [
        deg(angle),
        deg(180 - angle),
        deg(90 - angle)
      ]), `The arc is twice the inscribed angle: 2 · ${angle}° = ${2 * angle}°.`);
    }
  },
  {
    id: 'cube-volume',
    label: 'Volume of a cube',
    section: 'geometry',
    make(rng, uid) {
      const a = int(rng, 2, 9);
      const correct = `${a ** 3} cm³`;
      return mc(uid, `A cube has edge ${a} cm. Find its volume.`, null, correct, options(correct, [
        `${6 * a * a} cm³`,
        `${a * a} cm³`,
        `${12 * a} cm³`
      ]), `V = a³ = ${a}³ = ${a ** 3} cm³.`);
    }
  },
  {
    id: 'cube-surface',
    label: 'Surface area of a cube',
    section: 'geometry',
    make(rng, uid) {
      const a = int(rng, 2, 9);
      const correct = `${6 * a * a} cm²`;
      return mc(uid, `A cube has edge ${a} cm. Find its total surface area.`, null, correct, options(correct, [
        `${a ** 3} cm²`,
        `${a * a} cm²`,
        `${4 * a * a} cm²`
      ]), `S = 6a² = 6 · ${a}² = ${6 * a * a} cm².`);
    }
  }
];

const TOPIC_MAP = new Map(BANK_TOPICS.map((t) => [t.id, t]));

function getBankTopic(topicId) {
  return TOPIC_MAP.get(topicId) || null;
}

function listBankTopics() {
  return BANK_TOPICS.map((t) => ({ id: t.id, label: t.label, section: t.section }));
}

function bankTopicIds(section) {
  return BANK_TOPICS.filter((t) => !section || t.section === section).map((t) => t.id);
}

// Builds `count` different questions from the given topics.
function buildBankQuestions({ topicIds = [], count = 25, seed = 1, tag = 'bank' } = {}) {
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
function buildBankLesson({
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
    subtitle: subtitle || `${questions.length} question`,
    kind: 'chest',
    isTest: true,
    forgiving: true,
    sessionSize: questions.length,
    xp: xp ?? Math.max(30, questions.length * 2),
    questions
  };
}


// ==========================================
// Module: src/data/grade9Tests.js
// ==========================================

// 9-sinf testlari: algebra va geometriya — har biri alohida, aynan 50 savol.
// Savollar «Grade 9» test varaqalaridan olingan, javoblar kaliti bilan tekshirilgan.
// Har savol: q — savol matni, o — A, B, C, D variantlari, a — to‘g‘ri variant raqami (0 = A).

const GRADE9_ALGEBRA = [
  { q: 'Expand (x + 7)².', o: ['x² - 14x + 49', 'x² + 7x + 49', 'x² + 49', 'x² + 14x + 49'], a: 3 },
  { q: 'Expand (3a - 2)².', o: ['9a² - 4', '9a² + 12a + 4', '3a² - 12a + 4', '9a² - 12a + 4'], a: 3 },
  { q: 'Simplify (m - 5)(m + 5).', o: ['m² - 10m + 25', 'm² - 25', 'm² + 10m + 25', 'm² + 25'], a: 1 },
  { q: 'Use a special product formula to calculate 99².', o: ['9802', '9801', '9901', '9701'], a: 1 },
  { q: 'If p + q = 10 and pq = 21, find p² + q².', o: ['79', '100', '42', '58'], a: 3 },
  { q: 'Simplify 4x + 3x - 5.', o: ['7x - 5', '7x + 5', 'x - 5', '7x'], a: 0 },
  { q: 'Solve the equation: 5x - 7 = 18.', o: ['x = 25', 'x = 4', 'x = 6', 'x = 5'], a: 3 },
  { q: 'Solve the equation: 2(x + 3) = x + 11.', o: ['x = 5', 'x = 8', 'x = 11', 'x = 17'], a: 0 },
  { q: 'Solve the equation: x/3 + x/6 = 9.', o: ['x = 12', 'x = 18', 'x = 27', 'x = 9'], a: 1 },
  { q: 'How many solutions does the equation 3(x - 2) = 3x - 6 have?', o: ['Infinitely many solutions', 'One solution', 'No solution', 'Two solutions'], a: 0 },
  { q: 'Factorise x² - 49.', o: ['(x - 7)²', '(x - 7)(x + 7)', '(x + 49)(x - 1)', '(x + 7)²'], a: 1 },
  { q: "Factorize completely: 6x² + 9x.", o: ['3x(2x + 3)', '3(2x² + 9x)', '6x(x + 9)', 'x(6x + 9x)'], a: 0 },
  { q: 'Factorise x² + 7x + 12.', o: ['(x + 3)(x + 4)', '(x + 2)(x + 6)', '(x + 1)(x + 12)', '(x - 3)(x - 4)'], a: 0 },
  { q: 'Factorise x² - 10x + 25.', o: ['(x - 25)(x + 1)', '(x - 5)(x + 5)', '(x - 5)²', '(x + 5)²'], a: 2 },
  { q: 'Factorise 2ab + 2ac + 5b + 5c by grouping.', o: ['(2a + b)(2c + 5)', '(a + 5)(2b + 2c)', '(2a + 5b)(c + 1)', '(2a + 5)(b + c)'], a: 3 },
  { q: 'Factorise 4y² - 20y + 25.', o: ['(2y + 5)²', '(2y - 25)(2y - 1)', '(4y - 5)²', '(2y - 5)²'], a: 3 },
  { q: 'Factorise x² - 16.', o: ['(x - 4)(x + 4)', '(x - 8)(x + 2)', '(x + 4)²', '(x - 4)²'], a: 0 },
  { q: 'Factorise completely: 3m² + 12m.', o: ['3(m² + 4m)', '3m(m + 12)', '3m(m + 4)', 'm(3m + 12m)'], a: 2 },
  { q: 'Factorise x² - x - 12.', o: ['(x - 4)(x + 3)', '(x - 6)(x + 2)', '(x - 12)(x + 1)', '(x + 4)(x - 3)'], a: 0 },
  { q: 'Factorise completely: 5x² + 15x + 10.', o: ['5(x + 5)(x + 2)', '5(x + 1)(x + 2)', '(5x + 1)(x + 10)', '5x(x + 3)'], a: 1 },
  { q: 'Solve the equation: 7x + 4 = 39.', o: ['x = 4', 'x = 7', 'x = 6', 'x = 5'], a: 3 },
  { q: 'Solve the equation: 4(x - 2) = 2x + 10.', o: ['x = 8', 'x = 10', 'x = 6', 'x = 9'], a: 3 },
  { q: 'Solve the equation: 3x/4 = 9.', o: ['x = 9', 'x = 12', 'x = 15', 'x = 27'], a: 1 },
  { q: 'Solve the equation: 5x - 2 = 3x + 14.', o: ['x = 8', 'x = 9', 'x = 7', 'x = 6'], a: 0 },
  { q: 'Solve the equation: 2(3x + 1) = 4x + 10.', o: ['x = 4', 'x = 5', 'x = 3', 'x = 6'], a: 0 },
  { q: 'Solve the equation: (x + 2)/5 = 3.', o: ['x = 13', 'x = 10', 'x = 15', 'x = 17'], a: 0 },
  { q: 'Solve the equation: 6x - (2x + 3) = 13.', o: ['x = 4', 'x = 5', 'x = 6', 'x = 3'], a: 0 },
  { q: 'Solve the equation: 0.5x + 4 = 10.', o: ['x = 8', 'x = 10', 'x = 12', 'x = 14'], a: 2 },
  { q: 'How many solutions does the equation 2x + 5 = 2x + 1 have?', o: ['Infinitely many solutions', 'One solution', 'Two solutions', 'No solution'], a: 3 },
  { q: 'What is the solution set of the equation 4(x + 1) = 4x + 4?', o: ['Only x = 4', 'Infinitely many solutions', 'No solution', 'Only x = 0'], a: 1 },
  { q: 'If a - b = 5 and ab = 6, find a² + b².', o: ['37', '25', '13', '31'], a: 0 },
  { q: 'Simplify (x + 4)² - (x - 4)².', o: ['8x', 'x² - 16', '16', '16x'], a: 3 },
  { q: 'Expand (2x + 3)².', o: ['4x² + 6x + 9', '2x² + 12x + 9', '4x² + 9', '4x² + 12x + 9'], a: 3 },
  { q: 'Simplify (3y - 1)(3y + 1).', o: ['9y² + 1', '9y² - 1', '9y² - 6y + 1', '3y² - 1'], a: 1 },
  { q: 'Use a special product formula to calculate 102².', o: ['10404', '10304', '10402', '10204'], a: 0 },
  { q: 'Simplify (x + 3)(x - 3) + 9.', o: ['x² + 18', 'x² - 9', 'x²', 'x² + 9'], a: 2 },
  { q: 'Factorise x² + 6x + 9.', o: ['(x + 3)(x - 3)', '(x + 3)²', '(x - 3)²', '(x + 9)²'], a: 1 },
  { q: "Factorize 3x + 3y + ax + ay by grouping.", o: ['(a + x)(3 + y)', '(a + 3)(x + y)', '(a + 3)(x - y)', '(a - 3)(x + y)'], a: 1 },
  { q: 'Factorise completely: 8a² - 18.', o: ['2(2a - 3)²', '2(4a - 9)', '2(2a - 3)(2a + 3)', '(4a - 9)(2a + 2)'], a: 2 },
  { q: 'Expand (2x + 5)(x - 1).', o: ['2x² + 7x - 5', '2x² + 3x - 5', '2x² + 5x - 1', '2x² - 3x + 5'], a: 1 },
  { q: 'Solve the equation: 4(x - 3) + 2 = 2x + 8.', o: ['x = 10', 'x = 9', 'x = 8', 'x = 7'], a: 1 },
  { q: 'Solve the equation: 7 - 2(x - 1) = 3.', o: ['x = 4', 'x = 5', 'x = 3', 'x = 2'], a: 2 },
  { q: 'If x + y = 9 and xy = 14, find x² + y².', o: ['95', '67', '81', '53'], a: 3 },
  { q: 'Expand (x - 3)².', o: ['x² - 9', 'x² - 6x + 9', 'x² + 6x + 9', 'x² - 3x + 9'], a: 1 },
  { q: 'Factorise 9x² - 24x + 16.', o: ['(3x + 4)²', '(3x - 4)²', '(3x - 2)²', '(9x - 4)(x - 4)'], a: 1 },
  { q: 'Solve the equation: 3(2x - 1) = 5x + 7.', o: ['x = 9', 'x = 11', 'x = 10', 'x = 8'], a: 2 },
  { q: 'Simplify 2(x + 5) - 3(x - 2).', o: ['16 + 5x', 'x - 16', '16 - x', 'x + 16'], a: 2 },
  { q: 'Factorise 2x² + 7x + 3.', o: ['(2x + 3)(x + 1)', '(x + 1)(x + 3)', '(2x + 1)(x + 3)', '(2x - 1)(x - 3)'], a: 2 },
  { q: 'Solve the equation: x/2 - x/4 = 6.', o: ['x = 20', 'x = 12', 'x = 24', 'x = 18'], a: 2 },
  { q: 'Expand (x - 2)(x + 2).', o: ['x² + 4', 'x² + 4x + 4', 'x² - 4', 'x² - 4x + 4'], a: 2 }
];

const GRADE9_GEOMETRY = [
  { q: 'Two angles are supplementary. One angle is 64 degrees. What is the other angle?', o: ['116 degrees', '26 degrees', '124 degrees', '64 degrees'], a: 0 },
  { q: 'Two angles are complementary. One angle is 37 degrees. Find the other angle.', o: ['143 degrees', '53 degrees', '63 degrees', '37 degrees'], a: 1 },
  { q: 'Angles 5x degrees and 4x degrees are complementary. Find x.', o: ['10', '5', '15', '20'], a: 0 },
  { q: 'Angles 3x degrees and 6x degrees are supplementary. Find x.', o: ['10', '15', '20', '30'], a: 2 },
  { q: 'Two vertically opposite angles are formed. If one angle is 72 degrees, the opposite angle is:', o: ['108 degrees', '72 degrees', '36 degrees', '180 degrees'], a: 1 },
  { q: 'Two adjacent angles on a straight line are 128 degrees and x degrees. Find x.', o: ['128', '62', '52', '42'], a: 2 },
  { q: 'Angles around a point add up to 360 degrees. Three of them are 90, 85 and 95 degrees. Find the fourth angle.', o: ['80 degrees', '90 degrees', '95 degrees', '100 degrees'], a: 1 },
  { q: 'Two complementary angles are in the ratio 2:3. What is the larger angle?', o: ['36 degrees', '45 degrees', '54 degrees', '60 degrees'], a: 2 },
  { q: 'Two supplementary angles are in the ratio 4:5. What is the smaller angle?', o: ['70 degrees', '80 degrees', '90 degrees', '100 degrees'], a: 1 },
  { q: 'An angle and its adjacent angle on a straight line are equal. What is each angle?', o: ['45 degrees', '60 degrees', '90 degrees', '180 degrees'], a: 2 },
  { q: 'Two angles of a triangle are 48 degrees and 67 degrees. Find the third angle.', o: ['55 degrees', '65 degrees', '75 degrees', '115 degrees'], a: 1 },
  { q: 'A triangle has angles 2x, 3x and 4x. Find x.', o: ['15', '20', '25', '30'], a: 1 },
  { q: 'A triangle has angles 35 degrees and 80 degrees. The third angle is:', o: ['55 degrees', '65 degrees', '75 degrees', '115 degrees'], a: 1 },
  { q: 'Which set of lengths can form a triangle?', o: ['2, 3, 5', '4, 5, 10', '3, 4, 5', '1, 2, 4'], a: 2 },
  { q: 'A triangle has sides 5 cm and 11 cm. Which could be the third side?', o: ['6 cm', '16 cm', '4 cm', '12 cm'], a: 3 },
  { q: 'Two sides of a triangle are 7 cm and 9 cm. Which length could be the third side?', o: ['2 cm', '16 cm', '10 cm', '20 cm'], a: 2 },
  { q: 'The perimeter of a triangle is 24 cm. Two sides are 7 cm and 9 cm. Find the third side.', o: ['6 cm', '7 cm', '8 cm', '9 cm'], a: 2 },
  { q: 'An equilateral triangle has:', o: ['Three equal sides and three 60-degree angles', 'Two equal sides only', 'One 90-degree angle', 'Three different sides'], a: 0 },
  { q: 'A triangle has angles 90 degrees, 45 degrees and 45 degrees. It is:', o: ['Equilateral', 'Obtuse', 'Right isosceles', 'Acute'], a: 2 },
  { q: 'A triangle has one angle of 110 degrees. What type of triangle is it by angles?', o: ['Acute', 'Right', 'Obtuse', 'Equilateral'], a: 2 },
  { q: 'A triangle has three angles smaller than 90 degrees. It is:', o: ['Acute', 'Right', 'Obtuse', 'Isosceles'], a: 0 },
  { q: 'A triangle has sides 6 cm, 6 cm and 9 cm. It is:', o: ['Equilateral', 'Isosceles', 'Scalene', 'Right'], a: 1 },
  { q: 'A triangle has sides 4 cm, 5 cm and 6 cm. It is:', o: ['Equilateral', 'Isosceles', 'Scalene', 'Right'], a: 2 },
  { q: 'A triangle has a 90-degree angle. The other two angles add up to:', o: ['45 degrees', '60 degrees', '90 degrees', '180 degrees'], a: 2 },
  { q: 'The exterior angle of a triangle is 130 degrees. One remote interior angle is 50 degrees. Find the other remote interior angle.', o: ['60 degrees', '70 degrees', '80 degrees', '90 degrees'], a: 2 },
  { q: 'An exterior angle of a triangle is 120 degrees. What is the adjacent interior angle?', o: ['120 degrees', '90 degrees', '60 degrees', '30 degrees'], a: 2 },
  { q: 'The angles of a triangle are in the ratio 5:6:7. Find the largest angle.', o: ['50 degrees', '60 degrees', '70 degrees', '80 degrees'], a: 2 },
  { q: 'The angles of a triangle are in the ratio 2:3:4. Find the smallest angle.', o: ['20 degrees', '30 degrees', '40 degrees', '60 degrees'], a: 2 },
  { q: 'The angles of a triangle are in the ratio 1:1:2. What kind of triangle is it?', o: ['Equilateral', 'Right isosceles', 'Obtuse scalene', 'Acute scalene'], a: 1 },
  { q: 'An isosceles triangle has a vertex angle of 80 degrees. Find each base angle.', o: ['40 degrees', '50 degrees', '80 degrees', '100 degrees'], a: 1 },
  { q: 'An isosceles triangle has a base angle of 70 degrees. Find the vertex angle.', o: ['20 degrees', '40 degrees', '70 degrees', '80 degrees'], a: 1 },
  { q: 'The vertex angle of an isosceles triangle is d degrees. Which expression gives each base angle?', o: ['(180 - d) / 2', '180 - 2d', 'd / 2', '180 + d'], a: 0 },
  { q: 'An isosceles triangle has equal sides of 8 cm and a base of 5 cm. Find its perimeter.', o: ['13 cm', '16 cm', '21 cm', '24 cm'], a: 2 },
  { q: 'The perimeter of an isosceles triangle is 26 cm. Its base is 8 cm. Find the length of each equal side.', o: ['8 cm', '9 cm', '10 cm', '18 cm'], a: 1 },
  { q: 'An isosceles triangle has sides 3 cm, 8 cm and 8 cm. Its perimeter is:', o: ['14 cm', '19 cm', '11 cm', '24 cm'], a: 1 },
  { q: 'An isosceles triangle has sides 3 cm, 3 cm and 8 cm. Why is this not a possible triangle?', o: ['The angles are too large', '3 + 3 is not greater than 8', 'All sides must be different', 'The perimeter is too small'], a: 1 },
  { q: 'An equilateral triangle has a perimeter of 36 cm. Find the length of one side.', o: ['9 cm', '10 cm', '12 cm', '18 cm'], a: 2 },
  { q: 'A triangle has perimeter 31 cm. Two sides are 10 cm and 12 cm. Find the third side.', o: ['7 cm', '8 cm', '9 cm', '11 cm'], a: 2 },
  { q: 'The sides of a triangle are in the ratio 3:4:5. If the shortest side is 6 cm, what is the perimeter?', o: ['18 cm', '20 cm', '24 cm', '30 cm'], a: 2 },
  { q: 'The sides of a triangle are in the ratio 2:2:3. The perimeter is 21 cm. What is the longest side?', o: ['6 cm', '7 cm', '9 cm', '12 cm'], a: 2 },
  { q: 'Which statement about the angles of every triangle is true?', o: ['They add up to 90 degrees', 'They add up to 180 degrees', 'They add up to 270 degrees', 'They are always equal'], a: 1 },
  { q: 'Which statement about the sides of a triangle is always true?', o: ['The two shorter sides add to more than the longest side', 'The two shorter sides add to the longest side', 'Every side is longer than the perimeter', 'All sides must be equal'], a: 0 },
  { q: 'A triangle has angles 60 degrees, 60 degrees and 60 degrees. What can you conclude about its sides?', o: ['All sides are equal', 'Exactly two sides are equal', 'No sides are equal', 'It must be right-angled'], a: 0 },
  { q: 'A triangle has two equal angles. What can you conclude about its sides?', o: ['All three sides are equal', 'The sides opposite those angles are equal', 'The longest side is opposite the smallest angle', 'It cannot be a triangle'], a: 1 },
  { q: 'In a triangle, the largest angle is opposite:', o: ['The shortest side', 'The longest side', 'An equal side', 'The perimeter'], a: 1 },
  { q: 'In a triangle, the shortest side is opposite:', o: ['The largest angle', 'The right angle only', 'The smallest angle', 'An angle of 90 degrees'], a: 2 },
  { q: 'A triangle has sides 9 cm, 12 cm and 15 cm. What is its perimeter?', o: ['27 cm', '30 cm', '36 cm', '40 cm'], a: 2 },
  { q: 'A triangle has sides 10 cm, 10 cm and 12 cm. What is its perimeter?', o: ['22 cm', '30 cm', '32 cm', '34 cm'], a: 2 },
  { q: 'A triangle has angles x degrees, x degrees and 40 degrees. Find x.', o: ['60', '70', '80', '100'], a: 1 },
  { q: 'A triangle has angles x degrees, 2x degrees and 3x degrees. Find the largest angle.', o: ['30 degrees', '60 degrees', '90 degrees', '120 degrees'], a: 2 }
];

const LABELS = ['A', 'B', 'C', 'D'];

function toQuestion(item, index, prefix, section) {
  return {
    id: `${prefix}_${index + 1}`,
    type: EXERCISE_TYPES.SAT_MC,
    question: item.q,
    math: null,
    topicId: `${section}-grade9`,
    topicLabel: section === 'geometry' ? 'Geometry' : 'Algebra',
    topicSection: section,
    options: item.o.map((text, optIndex) => ({
      id: `opt_${LABELS[optIndex].toLowerCase()}`,
      label: LABELS[optIndex],
      text,
      correct: optIndex === item.a
    })),
    explanation: `Correct answer: ${LABELS[item.a]}.`
  };
}

// Algebra yoki geometriya testi — 50 ta savol, tayyor varaqdan.
function buildGrade9TestLesson(section = 'algebra') {
  const isGeometry = section === 'geometry';
  const items = isGeometry ? GRADE9_GEOMETRY : GRADE9_ALGEBRA;
  const questions = items.map((item, index) =>
    toQuestion(item, index, isGeometry ? 'geo9' : 'alg9', isGeometry ? 'geometry' : 'algebra')
  );
  return {
    id: isGeometry ? 'g9-weekly-geometry' : 'g9-weekly-algebra',
    title: isGeometry ? "9th grade. Geometry test" : "9th grade. Algebra test",
    subtitle: "50 questions • only " + (isGeometry ? "geometry" : 'algebra'),
    kind: 'chest',
    isTest: true,
    forgiving: true,
    sessionSize: questions.length,
    xp: 100,
    questions
  };
}


// ==========================================
// Module: src/data/algebra160.js
// ==========================================

// Algebra160 — the quarter exam bank: 160 questions from 16 algebra topics.
// Every item: t — topic number, q — question, o — options A–D, a — index of the correct option (0 = A).

const ALGEBRA160_TOPICS = {
  1: "Transformation of algebraic expressions",
  2: "Linear equations with one variable",
  3: "Properties of expressions",
  4: "Monomials",
  5: "Adding and subtracting polynomials",
  6: "Multiplying a polynomial by a monomial",
  7: "Factoring polynomials",
  8: "Multiplying polynomials",
  9: "Square of sum and difference",
  10: "Cube of sum and difference",
  11: "Difference of squares",
  12: "Sum and difference of cubes",
  13: "Simplifying expressions",
  14: "Operations with algebraic expressions",
  15: "Systems of linear equations",
  16: "Linear functions",
};

const ALGEBRA160 = [
  // 1. Transformation of algebraic expressions
  { t: 1, q: "Simplify: 4a + 7b − 2a + 3b.", o: ["6a + 4b", "2a + 4b", "2a + 10b", "6a + 10b"], a: 2 },
  { t: 1, q: "Simplify: 5m − 3n + 2m + 8n.", o: ["3m + 5n", "7m + 5n", "7m + 11n", "7m − 5n"], a: 1 },
  { t: 1, q: "Transform the expression: 3(2x − 5) + 4x.", o: ["10x + 15", "6x − 15", "10x − 15", "2x − 15"], a: 2 },
  { t: 1, q: "Simplify: 2(a + 3) − 3(a − 1).", o: ["5a + 3", "−a + 9", "a + 9", "−a + 3"], a: 1 },
  { t: 1, q: "Expand the brackets: 4p − 2(3p − 5).", o: ["−2p − 10", "10p − 10", "−2p + 10", "2p + 10"], a: 2 },
  { t: 1, q: "Simplify: 7x + 2(3 − x) − 4.", o: ["5x + 10", "9x − 2", "9x + 2", "5x + 2"], a: 3 },
  { t: 1, q: "Expand the brackets and collect like terms: 3(2y + 1) − 2(y − 4).", o: ["8y + 11", "4y + 11", "4y − 5", "8y − 5"], a: 1 },
  { t: 1, q: "Simplify: 5(a − 2b) + 2(3a + b).", o: ["11a − 12b", "11a + 8b", "8a − 8b", "11a − 8b"], a: 3 },
  { t: 1, q: "Simplify: 2x − [3x − (4 − x)].", o: ["−2x + 4", "2x − 4", "−4x + 4", "−2x − 4"], a: 0 },
  { t: 1, q: "Simplify: 6r − 2(2r + 3) + 5.", o: ["2r + 11", "2r − 1", "2r + 1", "4r − 1"], a: 1 },
  // 2. Linear equations with one variable
  { t: 2, q: "Solve the equation: 3x + 7 = 28.", o: ["x = 5", "x = 11", "x = 9", "x = 7"], a: 3 },
  { t: 2, q: "Solve the equation: 5(x − 2) = 3x + 8.", o: ["x = 7", "x = 6", "x = 12", "x = 9"], a: 3 },
  { t: 2, q: "Solve the equation: 4(2x − 1) = 3x + 16.", o: ["x = 3", "x = 6", "x = 5", "x = 4"], a: 3 },
  { t: 2, q: "Solve the equation: (x − 3)/2 + 4 = 9.", o: ["x = 15", "x = 10", "x = 11", "x = 13"], a: 3 },
  { t: 2, q: "Solve the equation: 7 − 2(x + 1) = −5.", o: ["x = 4", "x = 5", "x = 6", "x = −5"], a: 1 },
  { t: 2, q: "Solve the equation: 3(x + 4) − 2 = 4x + 9.", o: ["x = 2", "x = −1", "x = 1", "x = 7"], a: 2 },
  { t: 2, q: "Solve the equation: 5 − (2x − 3)/4 = 3.", o: ["x = 4", "x = 5", "x = 7", "x = 11/2"], a: 3 },
  { t: 2, q: "Solve the equation: 0.4x + 3 = 7.", o: ["x = 15", "x = 12", "x = 10", "x = 8"], a: 2 },
  { t: 2, q: "Solve the equation: 2(3x − 5) − 4(x + 1) = 12.", o: ["x = 14", "x = 10", "x = 13", "x = 12"], a: 2 },
  { t: 2, q: "Solve the equation: (3/5)x − 2 = 7.", o: ["x = 10", "x = 12", "x = 15", "x = 18"], a: 2 },
  // 3. Properties of expressions
  { t: 3, q: "Which property is used in the equality 7 + (a + 3) = (7 + a) + 3?", o: ["Commutative property of addition", "Identity property of multiplication", "Distributive property of multiplication", "Associative property of addition"], a: 3 },
  { t: 3, q: "Which property does the equality 8(x + y) = 8x + 8y show?", o: ["Commutative property of multiplication", "Associative property of addition", "Distributive property", "Subtraction property"], a: 2 },
  { t: 3, q: "Which property is the equality a + b = b + a?", o: ["Identity property of multiplication", "Commutative property of addition", "Associative property of addition", "Distributive property"], a: 1 },
  { t: 3, q: "Which property is the equality (x · 4) · 5 = x · (4 · 5)?", o: ["Distributive property", "Identity property of addition", "Commutative property of multiplication", "Associative property of multiplication"], a: 3 },
  { t: 3, q: "Which property is the equality 9 · 1 = 9 based on?", o: ["Zero property of multiplication", "Identity property of addition", "Identity property of multiplication", "Distributive property"], a: 2 },
  { t: 3, q: "Which property does the equality t + 0 = t express?", o: ["Commutative property of addition", "Distributive property", "Identity property of multiplication", "Identity property of addition"], a: 3 },
  { t: 3, q: "What operation is done in the equality 3(x + 2) = 3x + 6?", o: ["Identity property of multiplication is used", "Multiplication is distributed over addition", "The terms are swapped", "The terms inside the brackets are subtracted"], a: 1 },
  { t: 3, q: "Which property does the equality ab = ba show?", o: ["Associative property of addition", "Distributive property", "Associative property of multiplication", "Commutative property of multiplication"], a: 3 },
  { t: 3, q: "Which idea does the equality −5 + 5 = 0 show?", o: ["Identity element of multiplication", "The sum of opposite numbers is zero", "Distributive property", "Number grouping"], a: 1 },
  { t: 3, q: "Which property is the equality 2 · (3 · x) = (2 · 3) · x?", o: ["Associative property of subtraction", "Distributive property of multiplication", "Associative property of multiplication", "Commutative property of addition"], a: 2 },
  // 4. Monomials
  { t: 4, q: "What is the degree of the monomial −7x³y²?", o: ["5", "3", "2", "6"], a: 0 },
  { t: 4, q: "Find the product (3a²b)(−4ab³).", o: ["12a³b⁴", "−12a²b³", "−7a³b⁴", "−12a³b⁴"], a: 3 },
  { t: 4, q: "Simplify the expression 5x² · 2x³.", o: ["10x⁵", "10x", "10x⁶", "7x⁵"], a: 0 },
  { t: 4, q: "Calculate (−2m³n)².", o: ["−2m⁶n", "−4m⁶n²", "4m⁶n²", "4m⁹n²"], a: 2 },
  { t: 4, q: "What is the degree of the monomial 8p²q⁴?", o: ["8", "6", "2", "4"], a: 1 },
  { t: 4, q: "Simplify the expression 18x⁵y³ : 6x²y.", o: ["3x³y²", "12x³y²", "3x⁷y⁴", "3x²y³"], a: 0 },
  { t: 4, q: "What is the coefficient of the monomial (2/3)a³b?", o: ["2", "3", "2/3", "1/3"], a: 2 },
  { t: 4, q: "Which monomials are like terms?", o: ["3ab and 3a²b", "−4x²y and 7x²y", "x³y and xy³", "−4x²y and 7xy²"], a: 1 },
  { t: 4, q: "If a = −2 and b = 3, find the value of 3a²b.", o: ["−18", "−36", "18", "36"], a: 3 },
  { t: 4, q: "Find the product (−3x²y)(5xy²).", o: ["15x³y³", "−8x³y³", "−15x²y²", "−15x³y³"], a: 3 },
  // 5. Adding and subtracting polynomials
  { t: 5, q: "Simplify (3x² + 5x − 2) + (2x² − 7x + 6).", o: ["5x² + 12x + 4", "5x² − 2x − 8", "x² − 2x + 4", "5x² − 2x + 4"], a: 3 },
  { t: 5, q: "Simplify (6a² − 3a + 8) − (2a² + 4a − 5).", o: ["4a² − 7a + 13", "4a² − 7a + 3", "8a² − 7a + 13", "4a² + a + 3"], a: 0 },
  { t: 5, q: "Find (7y² + 2y − 9) + (y² − 5y + 4).", o: ["8y² − 3y + 13", "6y² − 3y − 5", "8y² − 3y − 5", "8y² + 7y − 5"], a: 2 },
  { t: 5, q: "Find (5m² − 4m + 1) − (3m² − 6m − 2).", o: ["2m² − 10m − 1", "2m² + 2m + 3", "2m² + 2m − 1", "8m² + 2m + 3"], a: 1 },
  { t: 5, q: "Simplify (2x³ + x² − 4x) + (−x³ + 3x² + 6x).", o: ["x³ + 4x² + 2x", "x³ + 4x² − 10x", "x³ − 2x² + 2x", "3x³ + 4x² + 2x"], a: 0 },
  { t: 5, q: "Simplify (4p² − 3p + 7) − (p² + 2p − 5).", o: ["3p² − p + 2", "3p² − 5p + 12", "5p² − 5p + 12", "3p² − 5p + 2"], a: 1 },
  { t: 5, q: "Find (a² + 2ab + b²) + (3a² − ab − 4b²).", o: ["4a² + ab − 3b²", "4a² + 3ab − 3b²", "4a² + ab + 5b²", "2a² + ab − 3b²"], a: 0 },
  { t: 5, q: "Simplify (8x² − 5x + 3) − (3x² + x + 9).", o: ["11x² − 6x − 6", "5x² − 4x + 12", "5x² − 6x + 12", "5x² − 6x − 6"], a: 3 },
  { t: 5, q: "Find (2t³ − 3t² + t) + (5t³ + t² − 4t).", o: ["3t³ − 2t² − 3t", "7t³ − 2t² + 5t", "7t³ − 2t² − 3t", "7t³ − 4t² + 5t"], a: 2 },
  { t: 5, q: "Simplify (9z² + 4z − 6) − (2z² − 7z + 1).", o: ["7z² − 3z − 5", "7z² + 11z − 7", "7z² + 11z − 5", "11z² + 11z − 7"], a: 1 },
  // 6. Multiplying a polynomial by a monomial
  { t: 6, q: "Expand 3x(2x² − 5x + 4).", o: ["6x³ − 5x² + 4x", "5x³ − 15x² + 12x", "6x³ + 15x² + 12x", "6x³ − 15x² + 12x"], a: 3 },
  { t: 6, q: "Expand −2a(3a² + 4a − 5).", o: ["−6a³ − 8a² − 10a", "−6a³ − 8a² + 10a", "−6a³ + 8a² − 10a", "−6a² − 8a + 10"], a: 1 },
  { t: 6, q: "Expand 5y²(2y³ − y + 6).", o: ["10y⁶ − 5y³ + 30y²", "10y⁵ − 5y + 30y²", "7y⁵ − 5y³ + 30y²", "10y⁵ − 5y³ + 30y²"], a: 3 },
  { t: 6, q: "Expand 4m(3m² − 2m + 7).", o: ["12m³ + 8m² + 28m", "12m³ − 8m + 28", "7m³ − 8m² + 28m", "12m³ − 8m² + 28m"], a: 3 },
  { t: 6, q: "Expand −3p²(2p² − 5p + 1).", o: ["−6p⁴ + 15p³ − 3p²", "−6p⁴ − 15p³ − 3p²", "−6p³ + 15p² − 3p", "−5p⁴ + 15p³ − 3p²"], a: 0 },
  { t: 6, q: "Expand 2ab(3a² − 4ab + b²).", o: ["6a²b − 8ab² + 2b³", "6a³b − 8a²b + 2ab³", "6a³b + 8a²b² + 2ab³", "6a³b − 8a²b² + 2ab³"], a: 3 },
  { t: 6, q: "Expand −5x²y(2x − 3y + 4).", o: ["−10x³y + 15x²y² − 20x²y", "−7x³y + 15x²y² − 20x²y", "−10x²y + 15xy² − 20xy", "−10x³y − 15x²y² − 20x²y"], a: 0 },
  { t: 6, q: "Expand 7r(2r² + r − 3).", o: ["14r³ + 7r² − 21r", "14r³ + 7r − 21", "9r³ + 7r² − 21r", "14r³ − 7r² − 21r"], a: 0 },
  { t: 6, q: "Expand −2x³(4x² − 3x + 8).", o: ["−6x⁵ + 6x⁴ − 16x³", "−8x⁵ − 6x⁴ − 16x³", "−8x⁶ + 6x⁴ − 16x³", "−8x⁵ + 6x⁴ − 16x³"], a: 3 },
  { t: 6, q: "Expand 3mn²(2m² − 5mn + 4n²).", o: ["6m²n² − 15mn³ + 12n⁴", "6m³n³ − 15m²n³ + 12mn⁴", "6m³n² + 15m²n³ + 12mn⁴", "6m³n² − 15m²n³ + 12mn⁴"], a: 3 },
  // 7. Factoring polynomials
  { t: 7, q: "Factorise: 6x² + 9x.", o: ["3x(2x + 3)", "3(2x² + 3x)", "3x(2x − 3)", "x(6x + 9)"], a: 0 },
  { t: 7, q: "Factorise: x² + 7x + 12.", o: ["(x + 3)(x + 4)", "(x − 3)(x − 4)", "(x + 2)(x + 6)", "(x + 1)(x + 12)"], a: 0 },
  { t: 7, q: "Factorise: 4a² − 12a.", o: ["4a(a − 3)", "4(a² − 3)", "2a(2a − 3)", "4a(a + 3)"], a: 0 },
  { t: 7, q: "Factorise: 2x² + 10x + 12.", o: ["2(x + 2)(x + 3)", "(2x + 3)(x + 4)", "2(x + 1)(x + 6)", "2(x − 2)(x − 3)"], a: 0 },
  { t: 7, q: "Factorise: 3y² − 27.", o: ["3(y − 9)(y + 9)", "3(y − 3)(y + 3)", "3(y − 3)²", "(3y − 3)(y + 3)"], a: 1 },
  { t: 7, q: "Factorise: x² − 5x + 6.", o: ["(x − 2)(x − 3)", "(x − 2)(x + 3)", "(x + 2)(x + 3)", "(x − 1)(x − 6)"], a: 0 },
  { t: 7, q: "Factorise: 6m² + 15m + 9.", o: ["3(2m + 3)(m + 1)", "3(2m + 1)(m + 3)", "(6m + 3)(m + 3)", "3(2m − 3)(m − 1)"], a: 0 },
  { t: 7, q: "Factorise: x² + 2x − 15.", o: ["(x + 5)(x − 3)", "(x − 1)(x + 15)", "(x − 5)(x + 3)", "(x + 1)(x − 15)"], a: 0 },
  { t: 7, q: "Factorise: 4p² − 25.", o: ["(2p − 5)²", "(2p + 5)²", "(2p − 5)(2p + 5)", "(4p − 5)(p + 5)"], a: 2 },
  { t: 7, q: "Factorise: 3x² − 12x + 12.", o: ["3(x − 2)²", "3(x − 2)(x + 2)", "3(x + 2)²", "(3x − 6)(x − 2)"], a: 0 },
  // 8. Multiplying polynomials
  { t: 8, q: "Expand the product (x + 3)(x + 5).", o: ["x² + 8x + 15", "x² + 8x − 15", "x² + 15x + 8", "x² + 2x + 15"], a: 0 },
  { t: 8, q: "Expand (2x − 1)(x + 4).", o: ["2x² + 7x − 4", "2x² + 8x − 1", "2x² + 7x + 4", "2x² − 7x − 4"], a: 0 },
  { t: 8, q: "Expand (x − 2)(x − 6).", o: ["x² + 8x + 12", "x² − 8x + 12", "x² − 8x − 12", "x² − 4x + 12"], a: 1 },
  { t: 8, q: "Expand (3a + 2)(a − 5).", o: ["3a² − 13a − 10", "3a² − 15a + 2", "3a² − 13a + 10", "3a² + 13a − 10"], a: 0 },
  { t: 8, q: "Expand (2y + 3)(2y − 3).", o: ["4y² − 9", "4y² − 12y + 9", "4y² + 9", "2y² − 9"], a: 0 },
  { t: 8, q: "Expand (x² + x + 1)(x + 2).", o: ["x³ + 2x² + 3x + 2", "x³ + 3x² + x + 2", "x³ + 3x² + 3x + 2", "x³ + x² + 3x + 2"], a: 2 },
  { t: 8, q: "Expand (x + 1)(x² − 2x + 3).", o: ["x³ − x² + x + 3", "x³ − x² + 5x + 3", "x³ − 2x² + 3x + 1", "x³ + x² + x + 3"], a: 0 },
  { t: 8, q: "Expand (2x + 3)(x² − x + 4).", o: ["2x³ − x² + 5x + 12", "2x³ + 5x² + 4x + 12", "2x³ + x² + 11x + 12", "2x³ + x² + 5x + 12"], a: 3 },
  { t: 8, q: "Expand (a − 2b)(a + 3b).", o: ["a² + ab − 6b²", "a² + ab + 6b²", "a² + 5ab + 6b²", "a² − ab − 6b²"], a: 0 },
  { t: 8, q: "Expand (3m − 2n)(m + 4n).", o: ["3m² + 10mn + 8n²", "3m² + 12mn − 8n²", "3m² + 10mn − 8n²", "3m² − 10mn − 8n²"], a: 2 },
  // 9. Square of sum and difference
  { t: 9, q: "Expand (x + 4)².", o: ["x² − 8x + 16", "x² + 16", "x² + 8x + 16", "x² + 4x + 16"], a: 2 },
  { t: 9, q: "Expand (x − 7)².", o: ["x² − 14x + 49", "x² − 7x + 49", "x² − 49", "x² + 14x + 49"], a: 0 },
  { t: 9, q: "Expand (2x + 3)².", o: ["2x² + 12x + 9", "4x² + 12x + 9", "4x² − 12x + 9", "4x² + 6x + 9"], a: 1 },
  { t: 9, q: "Expand (3a − 2)².", o: ["9a² − 6a + 4", "3a² − 12a + 4", "9a² − 12a + 4", "9a² + 12a + 4"], a: 2 },
  { t: 9, q: "Expand (m + 5n)².", o: ["m² + 5mn + 25n²", "m² + 10mn + 25n²", "m² − 10mn + 25n²", "m² + 25n²"], a: 1 },
  { t: 9, q: "Expand (2p − 3q)².", o: ["2p² − 12pq + 9q²", "4p² − 12pq + 9q²", "4p² − 6pq + 9q²", "4p² + 12pq + 9q²"], a: 1 },
  { t: 9, q: "Expand (4x + y)².", o: ["16x² − 8xy + y²", "16x² + 4xy + y²", "16x² + 8xy + y²", "4x² + 8xy + y²"], a: 2 },
  { t: 9, q: "Expand (a − 6b)².", o: ["a² − 36b²", "a² + 12ab + 36b²", "a² − 6ab + 36b²", "a² − 12ab + 36b²"], a: 3 },
  { t: 9, q: "Expand (5r + 2s)².", o: ["25r² + 20rs + 4s²", "25r² − 20rs + 4s²", "5r² + 20rs + 4s²", "25r² + 10rs + 4s²"], a: 0 },
  { t: 9, q: "Expand (3u − 4v)².", o: ["9u² − 12uv + 16v²", "9u² + 24uv + 16v²", "9u² − 24uv + 16v²", "3u² − 24uv + 16v²"], a: 2 },
  // 10. Cube of sum and difference
  { t: 10, q: "Expand (x + 2)³.", o: ["x³ + 4x² + 8x + 8", "x³ + 6x² + 8x + 8", "x³ + 6x² + 12x + 8", "x³ − 6x² + 12x − 8"], a: 2 },
  { t: 10, q: "Expand (x − 3)³.", o: ["x³ − 9x² + 9x − 27", "x³ − 9x² + 27x − 27", "x³ − 3x² + 9x − 27", "x³ + 9x² + 27x + 27"], a: 1 },
  { t: 10, q: "Expand (2x + 1)³.", o: ["8x³ − 12x² + 6x − 1", "8x³ + 6x² + 6x + 1", "8x³ + 12x² + 6x + 1", "8x³ + 12x² + 1"], a: 2 },
  { t: 10, q: "Expand (a − 2b)³.", o: ["a³ − 6a²b + 8ab² − 8b³", "a³ − 6a²b + 12ab² − 8b³", "a³ + 6a²b + 12ab² + 8b³", "a³ − 2a²b + 4ab² − 8b³"], a: 1 },
  { t: 10, q: "Expand (3m + n)³.", o: ["27m³ − 27m²n + 9mn² − n³", "9m³ + 27m²n + 9mn² + n³", "27m³ + 9m²n + 9mn² + n³", "27m³ + 27m²n + 9mn² + n³"], a: 3 },
  { t: 10, q: "Expand (2p − 3q)³.", o: ["8p³ − 36p²q + 27pq² − 27q³", "8p³ − 12p²q + 18pq² − 27q³", "8p³ + 36p²q + 54pq² + 27q³", "8p³ − 36p²q + 54pq² − 27q³"], a: 3 },
  { t: 10, q: "Expand (y + 4)³.", o: ["y³ + 4y² + 16y + 64", "y³ + 12y² + 16y + 64", "y³ − 12y² + 48y − 64", "y³ + 12y² + 48y + 64"], a: 3 },
  { t: 10, q: "Expand (r − 5)³.", o: ["r³ + 15r² + 75r + 125", "r³ − 15r² + 75r − 125", "r³ − 5r² + 25r − 125", "r³ − 15r² + 25r − 125"], a: 1 },
  { t: 10, q: "Expand (2a + 3b)³.", o: ["8a³ − 36a²b + 54ab² − 27b³", "8a³ + 36a²b + 27ab² + 27b³", "8a³ + 36a²b + 54ab² + 27b³", "8a³ + 18a²b + 27ab² + 27b³"], a: 2 },
  { t: 10, q: "Expand (x − 2y)³.", o: ["x³ + 6x²y + 12xy² + 8y³", "x³ − 6x²y + 12xy² − 8y³", "x³ − 2x²y + 4xy² − 8y³", "x³ − 6x²y + 8xy² − 8y³"], a: 1 },
  // 11. Difference of squares
  { t: 11, q: "Factorise: x² − 49.", o: ["(x + 7)²", "(x − 7)(x + 7)", "(x − 7)²", "(x − 49)(x + 1)"], a: 1 },
  { t: 11, q: "Factorise: 9a² − 16b².", o: ["(3a − 4b)²", "(3a + 4b)²", "(9a − 4b)(a + 4b)", "(3a − 4b)(3a + 4b)"], a: 3 },
  { t: 11, q: "Factorise: 25m² − n².", o: ["(5m − n)(5m + n)", "(5m + n)²", "(25m − n)(m + n)", "(5m − n)²"], a: 0 },
  { t: 11, q: "Factorise: 4x² − 81.", o: ["(2x − 9)(2x + 9)", "(2x − 9)²", "(4x − 9)(x + 9)", "(2x + 9)²"], a: 0 },
  { t: 11, q: "Factorise: 49p² − 64q².", o: ["(49p − 8q)(p + 8q)", "(7p − 8q)²", "(7p − 8q)(7p + 8q)", "(7p + 8q)²"], a: 2 },
  { t: 11, q: "Factorise: 100r² − 9s².", o: ["(10r − 3s)²", "(10r + 3s)²", "(10r − 3s)(10r + 3s)", "(10r − 9s)(10r + s)"], a: 2 },
  { t: 11, q: "Factorise: 36a² − 121b².", o: ["(6a − 11b)²", "(36a − 11b)(a + 11b)", "(6a − 11b)(6a + 11b)", "(6a + 11b)²"], a: 2 },
  { t: 11, q: "Factorise: 81x² − 100y².", o: ["(9x − 10y)²", "(81x − 10y)(x + 10y)", "(9x + 10y)²", "(9x − 10y)(9x + 10y)"], a: 3 },
  { t: 11, q: "Factorise: 16u² − 25v².", o: ["(4u − 5v)(4u + 5v)", "(16u − 5v)(u + 5v)", "(4u − 5v)²", "(4u + 5v)²"], a: 0 },
  { t: 11, q: "Factorise: 121c² − 4d².", o: ["(121c − 2d)(c + 2d)", "(11c − 2d)(11c + 2d)", "(11c − 2d)²", "(11c + 2d)²"], a: 1 },
  // 12. Sum and difference of cubes
  { t: 12, q: "Factorise: x³ + 27.", o: ["(x + 3)(x² − 9)", "(x + 3)(x² + 3x + 9)", "(x + 3)(x² − 3x + 9)", "(x − 3)(x² + 3x + 9)"], a: 2 },
  { t: 12, q: "Factorise: 8a³ − b³.", o: ["(2a − b)(4a² + 2ab + b²)", "(2a − b)(4a² + b²)", "(2a + b)(4a² − 2ab + b²)", "(2a − b)(4a² − 2ab + b²)"], a: 0 },
  { t: 12, q: "Factorise: 27m³ + 8n³.", o: ["(3m + 2n)(9m² − 6mn + 4n²)", "(3m − 2n)(9m² + 6mn + 4n²)", "(3m + 2n)(9m² − 4n²)", "(3m + 2n)(9m² + 6mn + 4n²)"], a: 0 },
  { t: 12, q: "Factorise: y³ − 125.", o: ["(y − 5)(y² + 5y + 25)", "(y − 5)(y² + 25)", "(y − 5)(y² − 5y + 25)", "(y + 5)(y² − 5y + 25)"], a: 0 },
  { t: 12, q: "Factorise: 64p³ − q³.", o: ["(4p − q)(16p² − 4pq + q²)", "(4p − q)(16p² + q²)", "(4p − q)(16p² + 4pq + q²)", "(4p + q)(16p² − 4pq + q²)"], a: 2 },
  { t: 12, q: "Factorise: a³ + 8b³.", o: ["(a − 2b)(a² + 2ab + 4b²)", "(a + 2b)(a² − 2ab + 4b²)", "(a + 2b)(a² − 4b²)", "(a + 2b)(a² + 2ab + 4b²)"], a: 1 },
  { t: 12, q: "Factorise: x³ − 1.", o: ["(x + 1)(x² − x + 1)", "(x − 1)(x² + 1)", "(x − 1)(x² − x + 1)", "(x − 1)(x² + x + 1)"], a: 3 },
  { t: 12, q: "Factorise: 8x³ + 27y³.", o: ["(2x − 3y)(4x² + 6xy + 9y²)", "(2x + 3y)(4x² − 9y²)", "(2x + 3y)(4x² + 6xy + 9y²)", "(2x + 3y)(4x² − 6xy + 9y²)"], a: 3 },
  { t: 12, q: "Factorise: 125a³ − 8b³.", o: ["(5a + 2b)(25a² − 10ab + 4b²)", "(5a − 2b)(25a² − 10ab + 4b²)", "(5a − 2b)(25a² + 4b²)", "(5a − 2b)(25a² + 10ab + 4b²)"], a: 3 },
  { t: 12, q: "Factorise: x³ + 64.", o: ["(x + 4)(x² − 16)", "(x + 4)(x² − 4x + 16)", "(x + 4)(x² + 4x + 16)", "(x − 4)(x² + 4x + 16)"], a: 1 },
  // 13. Simplifying expressions
  { t: 13, q: "Simplify: 4x − (2x − 7) + 3.", o: ["6x − 4", "6x + 10", "2x − 4", "2x + 10"], a: 3 },
  { t: 13, q: "Simplify: 5a − [2a − (3 − a)].", o: ["2a − 3", "4a + 3", "2a + 3", "8a − 3"], a: 2 },
  { t: 13, q: "Simplify: 3(2x − 1) − (x + 4).", o: ["6x − 5", "5x + 1", "7x − 7", "5x − 7"], a: 3 },
  { t: 13, q: "Simplify: 2[3y − (y − 5)].", o: ["8y + 10", "4y − 10", "2y + 10", "4y + 10"], a: 3 },
  { t: 13, q: "Simplify: 7m − 2[3m − (m + 4)].", o: ["11m − 8", "3m − 8", "5m + 8", "3m + 8"], a: 3 },
  { t: 13, q: "Simplify: 4(2p + 1) − 3(p − 2).", o: ["11p + 10", "5p − 2", "5p + 4", "5p + 10"], a: 3 },
  { t: 13, q: "Simplify: 6 − {2x − [3 − (x + 1)]}.", o: ["4 − 3x", "2x + 8", "8 − x", "8 − 3x"], a: 3 },
  { t: 13, q: "Simplify: 2(a − 3b) − 3(2a + b).", o: ["−4a − 9b", "−4a − 3b", "−4a + 9b", "8a − 9b"], a: 0 },
  { t: 13, q: "Simplify: 5x − 2[3 − (2x − 1)].", o: ["9x − 4", "9x − 8", "9x + 8", "x − 8"], a: 1 },
  { t: 13, q: "Simplify: 3[2r − (r − 4)] − 2r.", o: ["r − 12", "r + 12", "5r + 12", "3r + 12"], a: 1 },
  // 14. Operations with algebraic expressions
  { t: 14, q: "If x = 2 and y = −1, find the value of the expression 3x² − 2y.", o: ["10", "12", "16", "14"], a: 3 },
  { t: 14, q: "If a = 3 and b = 2, what is the value of the expression (a² − b²)/(a − b)?", o: ["1", "13", "9", "5"], a: 3 },
  { t: 14, q: "If x = 3, find the value of (x + 2)/(x − 1).", o: ["3/2", "2", "5", "5/2"], a: 3 },
  { t: 14, q: "P = 2x + y and Q = x − 3y. Find P + Q.", o: ["3x + 4y", "3x − 2y", "x − 2y", "2x − 2y"], a: 1 },
  { t: 14, q: "A = 3a − 2b and B = a + 4b. Find A − B.", o: ["4a + 2b", "4a − 6b", "2a + 2b", "2a − 6b"], a: 3 },
  { t: 14, q: "If m = −2 and n = 3, calculate 2m² + 3mn − n².", o: ["−19", "17", "−5", "11"], a: 0 },
  { t: 14, q: "If x = 4, what is the value of the expression (x² − 16)/(x − 4)?", o: ["Undefined", "0", "4", "8"], a: 0 },
  { t: 14, q: "If a = 2, find the value of (a + 1)² − (a² + 1).", o: ["6", "8", "4", "2"], a: 2 },
  { t: 14, q: "If x = −1 and y = 2, find the value of 2x³ − xy + y².", o: ["4", "0", "6", "2"], a: 0 },
  { t: 14, q: "P = x² − 3x + 1 and Q = 2x² + x − 4. Find P + Q.", o: ["3x² − 2x − 3", "3x² + 4x − 3", "x² − 2x − 3", "3x² − 2x + 5"], a: 0 },
  // 15. Systems of linear equations
  { t: 15, q: "Solve the system: x + y = 7; x − y = 1.", o: ["x = 5, y = 2", "x = 3, y = 4", "x = 4, y = 3", "x = 2, y = 5"], a: 2 },
  { t: 15, q: "Solve the system: 2x + y = 11; x + 2y = 10.", o: ["x = 2, y = 7", "x = 5, y = 1", "x = 3, y = 4", "x = 4, y = 3"], a: 3 },
  { t: 15, q: "Solve the system: x + 2y = 8; 3x − y = 3.", o: ["x = 3, y = 2", "x = 4, y = 2", "x = 1, y = 4", "x = 2, y = 3"], a: 3 },
  { t: 15, q: "Solve the system: 3x + y = 11; x − y = 1.", o: ["x = 2, y = 3", "x = 3, y = 2", "x = 4, y = 1", "x = 1, y = 4"], a: 1 },
  { t: 15, q: "Solve the system: 2x − y = 1; x + y = 8.", o: ["x = 4, y = 4", "x = 2, y = 6", "x = 5, y = 3", "x = 3, y = 5"], a: 3 },
  { t: 15, q: "Solve the system: 4x + y = 14; x + y = 5.", o: ["x = 1, y = 4", "x = 3, y = 2", "x = 4, y = 1", "x = 2, y = 3"], a: 1 },
  { t: 15, q: "Solve the system: 2x + 3y = 12; x − y = 1.", o: ["x = 4, y = 1", "x = 3, y = 2", "x = 2, y = 3", "x = 1, y = 4"], a: 1 },
  { t: 15, q: "Solve the system: 5x − 2y = −4; x + y = 2.", o: ["x = −1, y = 3", "x = 1, y = 1", "x = 0, y = 2", "x = 2, y = 0"], a: 2 },
  { t: 15, q: "Solve the system: 3x + 2y = 16; x + y = 6.", o: ["x = 5, y = 1", "x = 2, y = 4", "x = 4, y = 2", "x = 3, y = 3"], a: 2 },
  { t: 15, q: "Solve the system: 2x − 3y = −8; x + y = 6.", o: ["x = 3, y = 3", "x = 1, y = 5", "x = 2, y = 4", "x = 4, y = 2"], a: 2 },
  // 16. Linear functions
  { t: 16, q: "If f(x) = 3x − 2, find f(4).", o: ["14", "8", "12", "10"], a: 3 },
  { t: 16, q: "What is the slope of the function y = −2x + 5?", o: ["−2", "2", "5", "−5"], a: 0 },
  { t: 16, q: "What is the y-intercept of the line y = 4x − 7?", o: ["7", "−7", "4", "−4"], a: 1 },
  { t: 16, q: "If f(x) = 2x + 1, find x from the equation f(x) = 9.", o: ["5", "8", "3", "4"], a: 3 },
  { t: 16, q: "Find the slope of the line through the points (0, 3) and (2, 7).", o: ["−2", "2", "4", "7"], a: 1 },
  { t: 16, q: "Choose the function with slope −3 and y-intercept 4.", o: ["y = 3x + 4", "y = −3x − 4", "y = −3x + 4", "y = 4x − 3"], a: 2 },
  { t: 16, q: "If f(x) = −x + 6, find f(−2).", o: ["6", "4", "8", "−8"], a: 2 },
  { t: 16, q: "At what point does the graph of y = 5x + 2 cross the x-axis?", o: ["x = 5/2", "x = −5/2", "x = −2/5", "x = 2/5"], a: 2 },
  { t: 16, q: "Which function is parallel to y = 2x + 1?", o: ["y = −2x + 5", "y = x + 2", "y = 5x + 2", "y = 2x − 5"], a: 3 },
  { t: 16, q: "If f(x) = ax + 3 and f(2) = 11, find a.", o: ["7", "5", "3", "4"], a: 3 },
];

const A160_LABELS = ['A', 'B', 'C', 'D'];

function a160ToQuestion(item, index) {
  return {
    id: `a160_${index + 1}`,
    type: EXERCISE_TYPES.SAT_MC,
    question: item.q,
    math: null,
    topicId: `algebra160-t${item.t}`,
    topicLabel: ALGEBRA160_TOPICS[item.t],
    topicSection: 'algebra',
    options: item.o.map((text, optIndex) => ({
      id: `opt_${A160_LABELS[optIndex].toLowerCase()}`,
      label: A160_LABELS[optIndex],
      text,
      correct: optIndex === item.a
    })),
    explanation: `Correct answer: ${A160_LABELS[item.a]}.`
  };
}

function a160Shuffle(items, seed) {
  let state = (seed >>> 0) || 1;
  const rng = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Number of questions in the algebra quarter exam bank.
function countAlgebra160Pool() {
  return ALGEBRA160.length;
}

// Algebra quarter exam lesson: 50 random questions from the 160-question bank.
function buildAlgebra160Lesson(seed = Date.now(), count = 50) {
  const all = ALGEBRA160.map(a160ToQuestion);
  const picked = a160Shuffle(all, seed).slice(0, Math.min(count, all.length));
  return {
    id: 'quarter_test',
    title: 'Quarter test',
    subtitle: `${picked.length} question • Algebra160 (16 topics)`,
    kind: 'chest',
    isTest: true,
    forgiving: true,
    sessionSize: picked.length,
    xp: 100,
    questions: picked
  };
}


// ==========================================
// Module: src/data/testSets.js
// ==========================================

// Test markazi uchun to‘plamlar:
// - haftalik test: algebra va geometriya alohida (har biri 50 savol),
// - 300 savollik qo‘shimcha (majburiy emas) to‘plamlar (6 × 50),
// - «Testga tayyorgarlik» to‘plamlari (10 × 50),
// - xato qilingan mavzu bo‘yicha 25 savollik mashq,
// - tugatilgan darslar savollaridan test.
// Savollar ingliz tilida (testBank.js).

const ALGEBRA_TOPICS = bankTopicIds('algebra');
const GEOMETRY_TOPICS = bankTopicIds('geometry');

const WEEKLY_TEST_INFO = {
  note: "Ready 50 questions. Each question has one correct answer (A–D)."
};

// Algebra va geometriya — alohida sahifa va alohida test.
const WEEKLY_TEST_SECTIONS = [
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

const QUARTER_TEST_INFO = {
  title: "Quarter test",
  subtitle: "Algebra160 • 50 of 160 questions • 16 topics",
  note: "Preparation for the quarterly exam. 50 questions are picked at random from the 160-question Algebra160 bank on each attempt."
};

const OPTIONAL_TEST_SETS = [
  { id: 'alg-1', title: "Additional set A1", section: 'algebra', count: 50 },
  { id: 'alg-2', title: "Additional set A2", section: 'algebra', count: 50 },
  { id: 'alg-3', title: "Additional set A3", section: 'algebra', count: 50 },
  { id: 'geo-1', title: "Additional set G1", section: 'geometry', count: 50 },
  { id: 'geo-2', title: "Additional set G2", section: 'geometry', count: 50 },
  { id: 'geo-3', title: "Add-on kit G3", section: 'geometry', count: 50 }
];

const PREP_TEST_SETS = [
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
function buildWeeklyTestLesson(section = 'algebra') {
  return buildGrade9TestLesson(section);
}

function buildOptionalTestLesson(setId, seed = Date.now()) {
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

function buildPrepTestLesson(setId, seed = Date.now()) {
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
function buildPracticeLesson(topicId, seed = Date.now(), count = 25) {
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
function buildCompletedLessonsTest(units = [], completedLessons = [], seed = Date.now()) {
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
function buildUnitTestLesson(unit, seed = Date.now(), count = 10) {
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
function countUnitTestQuestions(unit) {
  const seen = new Set();
  (unit?.lessons || []).forEach((lesson) => {
    if (lesson.kind === 'theory') return;
    (lesson.questions || []).forEach((q) => {
      if (q.type === EXERCISE_TYPES.SAT_MC) seen.add(q.id);
    });
  });
  return seen.size;
}

// Quarter test: 50 random questions from the Algebra160 bank (16 topics).
function buildQuarterTestLesson(seed = Date.now(), count = 50) {
  return buildAlgebra160Lesson(seed, count);
}

// Number of questions in the Algebra160 bank used by the quarter test.
function countQuarterTestPool() {
  return countAlgebra160Pool();
}

function countCompletedLessonQuestions(units = [], completedLessons = []) {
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


// ==========================================
// Module: src/data/unit1.js
// ==========================================

const unit1Data = {
  id: 1,
  title: "Unit 1: Transformation of Algebraic Expressions",
  titleUz: "Transforming Algebraic Expressions",
  desc: "Unbracketing, Collapsing Like Terms, GCF and SAT Tests (Book Pages 8–11)",
  color: "green",
  bannerBg: "bg-gradient-to-r from-[#2563eb] to-[#1e40af]",
  lessons: [
    {
      id: "1-1",
      title: "Open parentheses (+ / - parentheses)",
      subtitle: "Stage 1",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        fb("u1_n1_q1", "Complete the minus sign rule before the parenthesis (p. 8):", "-(2x - 3y + 4) = -2x ", "+", " 3y - 4", ["+", "-", "\\times", "\\div"], "If there is a minus in front of the parenthesis, each term inside is reversed: -(-3y) = +3y."),
        fb("u1_n1_q2", "Complete the bracketing rule (p. 8):", "-(x - 4y + 2) = -x + ", "4y", " - 2", ["4y", "-4y", "2y", "y"], "-(-4y) = +4y."),
        mc("u1_n1_q3", "Open the brackets (p. 8, ex 2c):", "x + y - (b + c - m)", "x + y - b - c + m", ["x + y - b + c - m", "x + y - b - c - m", "x + y + b + c - m"], "Minus before parenthesis: b -> -b, +c -> -c, -m -> +m."),
        mc("u1_n1_q4", "Open the brackets (p. 8, ex 2b):", "a - (b - c - d)", "a - b + c + d", ["a - b - c - d", "a - b + c - d", "a + b - c - d"], "A minus sign replaces each term in parentheses: a - b + c + d."),
        mc("u1_n1_q5", "Open the bracket (p. 8, ex 2j):", "-(m - n + 5)", "-m + n - 5", ["-m - n + 5", "-m + n + 5", "m - n - 5"], "Each term goes to the opposite sign: -m + n - 5."),
        mc("u1_n1_q6", "Open the brackets (p. 8, ex 2l):", "-(2a - b) + (m - 1)", "-2a + b + m - 1", ["-2a - b + m - 1", "-2a + b - m + 1", "2a - b + m - 1"], "The signs of the first parenthesis will change, and the second parenthesis will be opened unchanged because it is + in front of it."),
        mc("u1_n1_q7", "Open the inner brackets (p. 8, ex 2m):", "a + (b - (c - d))", "a + b - c + d", ["a + b - c - d", "a + b + c - d", "a - b + c - d"], "First the inner parenthesis: b - c + d, then a + b - c + d."),
        mc("u1_n1_q8", "Open the inner brackets (p. 8, ex 2n):", "x - (y - (p + k))", "x - y + p + k", ["x - y - p - k", "x - y + p - k", "x + y - p - k"], "y - p - k with a minus in front of the parenthesis: x - y + p + k."),
        mc("u1_n1_q9", "Simplify by opening the parentheses (p. 11, ex 11):", "(3a - 1) + (2a + 4)", "5a + 3", ["5a + 5", "6a + 3", "6a + 5"], "(3a + 2a) + (-1 + 4) = 5a + 3."),
        mc("u1_n1_q10", "Calculate the difference (p. 11, ex 12):", "(8y + 6) - (3y + 2)", "5y + 4", ["5y + 8", "11y + 4", "11y + 8"], "8y + 6 - 3y - 2 = 5y + 4.")
      ]
    },
    {
      id: "1-2",
      title: "Consolidation of like terms",
      subtitle: "Stage 2",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u1_n2_q1", "Add similar terms (p. 11, ex 10):", "2x + 3x + 4x", "9x", ["7x", "8x", "10x"], "(2 + 3 + 4)x = 9x."),
        mc("u1_n2_q2", "Simplify (p. 10, ex 1):", "5x + 12x - 3x", "14x", ["15x", "16x", "17x"], "(5 + 12 - 3)x = 14x."),
        mc("u1_n2_q3", "Collapse (p. 10, ex 2):", "9a - 4a + 7a", "12a", ["10a", "11a", "13a"], "(9 - 4 + 7)a = 12a."),
        mc("u1_n2_q4", "Summarize similar terms (p. 10, ex 3):", "3y + 8 - 5y + 2", "-2y + 10", ["8y + 10", "-2y + 6", "2y + 10"], "(3y - 5y) + (8 + 2) = -2y + 10."),
        mc("u1_n2_q5", "Collapse (p. 8, ex 1a):", "5a + 27a - a", "31a", ["32a", "33a", "30a"], "5 + 27 - 1 = 31 => 31a."),
        mc("u1_n2_q6", "Summarize similar terms (p. 8, ex 1b):", "12b - 17b - b", "-6b", ["-5b", "6b", "-4b"], "(12 - 17 - 1)b = -6b."),
        mc("u1_n2_q7", "Simplify (p. 8, ex 1c):", "6x - 14 - 13x + 26", "-7x + 12", ["7x + 12", "-7x - 12", "19x + 12"], "(6x - 13x) + (-14 + 26) = -7x + 12."),
        mc("u1_n2_q8", "Simplify (p. 8, ex 1d):", "-8 - y + 17 - 10y", "9 - 11y", ["9 - 9y", "-25 - 11y", "9 + 11y"], "(-8 + 17) + (-y - 10y) = 9 - 11y."),
        mc("u1_n2_q9", "Collapse (p. 8, ex 1e):", "13a + 2b - 2a - b", "11a + b", ["11a - b", "15a + b", "11a + 3b"], "(13a - 2a) + (2b - b) = 11a + b."),
        fb("u1_n2_q10", "Write the sum of similar terms (p. 8):", "7x + 2x = ", "9x", "", ["9x", "14x", "5x", "9x^2"], "7x + 2x = (7 + 2)x = 9x.")
      ]
    },
    {
      id: "1-3",
      title: "Distributive Law & Decimal Terms",
      subtitle: "Stage 3",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u1_n3_q1", "Fill in the formula of the distribution law (p. 8):", "a(b + c) = ab + ", "ac", "", ["ac", "bc", "a^2", "c"], "The multiplier outside the parentheses is multiplied by each term: ab + ac."),
        mc("u1_n3_q2", "Expand the expression (p. 10, ex 6):", "3(2x + 5)", "6x + 15", ["6x + 5", "5x + 15", "6x + 10"], "3·2x + 3·5 = 6x + 15."),
        mc("u1_n3_q3", "Simplify (p. 10, ex 7):", "4(3a - 2) + a", "13a - 8", ["12a - 8", "12a - 2", "13a - 2"], "12a - 8 + a = 13a - 8."),
        mc("u1_n3_q4", "Simplify (p. 10, ex 8):", "5(2y + 3) - 3y", "7y + 15", ["10y + 15", "7y + 3", "13y + 15"], "10y + 15 - 3y = 7y + 15."),
        mc("u1_n3_q5", "Simplify (p. 11, ex 13):", "6(2x - 1) + x", "13x - 6", ["12x - 6", "13x - 1", "12x - 1"], "12x - 6 + x = 13x - 6."),
        mc("u1_n3_q6", "Simplify (p. 11, ex 14):", "4(3y + 2) - 5y", "7y + 8", ["12y + 8", "7y + 2", "12y + 2"], "12y + 8 - 5y = 7y + 8."),
        mc("u1_n3_q7", "Open the brackets with decimal coefficients (p. 9, ex 3a):", "(x - 1) + (12 - 7.5x)", "-6.5x + 11", ["8.5x + 11", "-6.5x + 13", "-8.5x + 11"], "(x - 7.5x) + (-1 + 12) = -6.5x + 11."),
        mc("u1_n3_q8", "Simplify the decimal terms (p. 9, ex 3b):", "(2p + 1.9) - (7 - p)", "3p - 5.1", ["p - 5.1", "3p + 8.9", "p + 5.1"], "2p + 1.9 - 7 + p = 3p - 5.1."),
        mc("u1_n3_q9", "Open the bracket (p. 9, ex 5a):", "3(6 - 5x) + 17x - 10", "2x + 8", ["-2x + 8", "2x + 28", "32x + 8"], "18 - 15x + 17x - 10 = 2x + 8."),
        mc("u1_n3_q10", "Simplify (p. 9, ex 5b):", "2(7.3 - 1.6a) + 3.2a - 9.6", "5", ["6.4a + 5", "14.6", "5 - 3.2a"], "14.6 - 3.2a + 3.2a - 9.6 = 5 (-3.2a and +3.2a are reduced!).")
      ]
    },
    {
      id: "1-4",
      title: "Vocabulary and GCF rules",
      subtitle: "Stage 4 • Vocabulary",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u1_n4_q1", "Match each term with its meaning (p. 10):", [
          { en: "distributive property", uz: "distributive law" },
          { en: "combine like terms", uz: "combining like terms" },
          { en: "remove parentheses", uz: "expanding brackets" },
          { en: "constant", uz: "constant" }
        ], "Distributive property — a(b+c) = ab + ac."),
        gl("u1_n4_q2", "Pair the algebraic terms (p. 10):", [
          { en: "common factor", uz: "common multiplier" },
          { en: "coefficient", uz: "coefficient" },
          { en: "expression", uz: "expression" },
          { en: "evaluate", uz: "find the value of" }
        ], "Common factor — a common multiplier, Evaluate — to calculate a value."),
        gl("u1_n4_q3", "Pair the concepts (p. 10):", [
          { en: "term", uz: "had" },
          { en: "like terms", uz: "similar terms" },
          { en: "variable", uz: "variable" },
          { en: "simplified form", uz: "simplified view" }
        ], "Like terms are terms with the same letter part."),
        gl("u1_n4_q4", "Match the verbs with their translation (p. 10):", [
          { en: "simplify", uz: "simplification" },
          { en: "expand", uz: "expand brackets" },
          { en: "subtract", uz: "subtract" },
          { en: "factor", uz: "factor" }
        ], "Expand - to open brackets, Factor - to divide into multipliers."),
        fb("u1_n4_q5", "Derive the common factor (GCF) (p. 8):", "6x + 9 = 3 \\cdot (2x + ", "3", ")", ["2", "3", "6", "9"], "ECU of 6x and 9 is 3."),
        fb("u1_n4_q6", "Find the common factor (p. 8):", "12a^2b + 8ab^2 = ", "4ab", "(3a + 2b)", ["2ab", "4ab", "4a", "8ab"], "ECUBi 4 of 12 and 8, common letters ab."),
        fb("u1_n4_q7", "Divide by GCF (p. 8):", "15x + 20 = 5(", "3x", " + 4)", ["3x", "5x", "10x", "x"], "15x / 5 = 3x."),
        mc("u1_n4_q8", "Compact the decimal terms (p. 8, ex 1f):", "-5.1a - 4b - 4.9a + b", "-10a - 3b", ["-10a - 5b", "-0.2a - 3b", "10a - 3b"], "(-5.1 - 4.9)a + (-4 + 1)b = -10a - 3b."),
        mc("u1_n4_q9", "Summarize similar terms (p. 8, ex 1h):", "7.5x + y - 8.5x - 3.5y", "-x - 2.5y", ["-x + 2.5y", "x - 2.5y", "-16x - 2.5y"], "(7.5 - 8.5)x + (1 - 3.5)y = -x - 2.5y."),
        mc("u1_n4_q10", "Simplify (p. 8, ex 1l):", "1.6a + 4x - 2.8a - 7.5x", "-1.2a - 3.5x", ["1.2a - 3.5x", "-1.2a + 3.5x", "-4.4a - 3.5x"], "(1.6 - 2.8)a + (4 - 7.5)x = -1.2a - 3.5x.")
      ]
    },
    {
      id: "1-5",
      title: "SAT Sprint: Bracketing & Condensing",
      subtitle: "Phase 5 • Sprint",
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
      title: "Unit 1 Final Test",
      subtitle: "Step 6 • Testing",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u1_n6_q1", "SAT Practice (p. 11, ex 22):", "3(4a + 1) - 2(a - 5)", "10a + 13", ["14a - 7", "10a - 7", "12a + 13"], "12a + 3 - 2a + 10 = 10a + 13."),
        mc("u1_n6_q2", "SAT Practice (p. 11, ex 23):", "6(2m - 1) - 3(m + 4)", "9m - 18", ["9m + 6", "15m - 18", "9m - 12"], "12m - 6 - 3m - 12 = 9m - 18."),
        mc("u1_n6_q3", "SAT Practice (p. 11, ex 29):", "6(3p + 2) - 4(2p - 1) - 5", "10p + 11", ["10p + 9", "26p + 1", "14p + 9"], "18p + 12 - 8p + 4 - 5 = 10p + 11."),
        mc("u1_n6_q4", "SAT Practice (p. 11, ex 34):", "5(2b + 1) - 7 + (3 - 4b)", "6b + 1", ["6b - 3", "14b - 3", "6b + 11"], "10b + 5 - 7 + 3 - 4b = 6b + 1."),
        mc("u1_n6_q5", "SAT Practice (p. 11, ex 36):", "3(4n - 5) - 2(3n - 1) + 8", "6n - 5", ["18n - 20", "6n - 4", "12n + 4"], "12n - 15 - 6n + 2 + 8 = 6n - 5."),
        mc("u1_n6_q6", "Parentheses (p. 11, ex 42):", "4(3t + 1) - 2[5 - (t - 2)]", "14t - 10", ["14t - 6", "10t + 6", "12t - 6"], "12t + 4 - 2(7 - t) = 12t + 4 - 14 + 2t = 14t - 10."),
        mc("u1_n6_q7", "Parentheses (p. 11, ex 43):", "3(2x - 5) - 2[4 - (x - 3)] + 7", "8x - 22", ["8x - 5", "4x - 8", "6x - 5"], "6x - 15 - 2(7 - x) + 7 = 6x - 15 - 14 + 2x + 7 = 8x - 22."),
        mc("u1_n6_q8", "Parentheses (p. 11, ex 44):", "5(3a - 2) - 4[a - (2a - 1)]", "19a - 14", ["11a - 6", "19a - 6", "15a - 14"], "15a - 10 - 4(-a + 1) = 15a - 10 + 4a - 4 = 19a - 14."),
        mc("u1_n6_q9", "Parentheses (p. 11, ex 47):", "6m - [3(2m - 5) - 2(m + 4)]", "2m + 23", ["2m + 7", "4m + 7", "2m - 7"], "6m - [6m - 15 - 2m - 8] = 6m - 4m + 23 = 2m + 23."),
        mc("u1_n6_q10", "Parentheses (p. 11, ex 49):", "2(4k - 1) + 5[3 - (k - 2)]", "3k + 23", ["13k + 13", "3k + 13", "8k + 23"], "8k - 2 + 5(5 - k) = 8k - 2 + 25 - 5k = 3k + 23.")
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
  titleUz: "Linear Equations in One Variable",
  desc: "Equations, Decimals and Parentheses, and SAT Problems (Book Pages 12-22)",
  color: "blue",
  bannerBg: "bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]",
  lessons: [
    {
      id: "2-1",
      title: "Fundamentals of Equation & Balance Method",
      subtitle: "Stage 1",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u2_n1_q1", "Solve the equation (p. 12, ex 1):", "5x = -60 \\implies x = ?", "-12", ["12", "-15", "-10"], "We divide both sides by 5: x = -60 / 5 = -12."),
        fb("u2_n1_q2", "Complete the Balance method step:", "12x - 1 = 35 \\implies 12x = 35 ", "+", " 1", ["+", "-", "\\times", "\\div"], "1 is added to both sides: 12x = 36 => x = 3."),
        mc("u2_n1_q3", "Solve the equation (p. 12):", "3x + 2x = 25 \\implies x = ?", "5", ["4", "6", "25"], "5x = 25 => x = 5."),
        mc("u2_n1_q4", "Solve the equation with brackets (p. 12):", "2(x + 5) = 14 \\implies x = ?", "2", ["4.5", "7", "9"], "x + 5 = 7 => x = 2."),
        mc("u2_n1_q5", "SAT Practice (p. 15, ex 1): A multiple of 18 from n is 125:", "n + 18 = 125 \\implies n = ?", "107", ["117", "143", "125"], "n = 125 - 18 = 107."),
        mc("u2_n1_q6", "Solve the equation (p. 13, ex a):", "2x + 9 = 13 - x", "\\frac{4}{3}", ["4", "\\frac{3}{4}", "2"], "2x + x = 13 - 9 => 3x = 4 => x = 4/3."),
        mc("u2_n1_q7", "The large number equation (p. 13, ex c):", "100000 - x = 25609", "74391", ["75391", "74491", "125609"], "x = 100000 - 25609 = 74391."),
        mc("u2_n1_q8", "Solve the equation (p. 13, ex d):", "15036 - x = 7204", "7832", ["7822", "8832", "22240"], "x = 15036 - 7204 = 7832."),
        fb("u2_n1_q9", "The general solution of the linear equation (p. 12):", "ax + b = 0 \\implies x = ", "-\\frac{b}{a}", "\\; (a \\neq 0)", ["-\\frac{b}{a}", "\\frac{b}{a}", "-\\frac{a}{b}", "a - b"], "ax = -b => x = -b/a."),
        mc("u2_n1_q10", "Solve the equation (p. 13, ex f):", "7000 - (3000 + x) = 909", "3091", ["4091", "3909", "2091"], "4000 - x = 909 => x = 4000 - 909 = 3091.")
      ]
    },
    {
      id: "2-2",
      title: "Decimal equations",
      subtitle: "Stage 2",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        fb("u2_n2_q1", "Solve the decimal equation (p. 12):", "0.5x + 3 = 8 \\implies 0.5x = 5 \\implies x = ", "10", "", ["2.5", "5", "10", "16"], "x = 5 / 0.5 = 10."),
        mc("u2_n2_q2", "Solve the equation (p. 13, ex b):", "1.7 - 0.3m = 2 + 1.7m", "-0.15", ["0.15", "-0.3", "1.5"], "-0.3m - 1.7m = 2 - 1.7 => -2m = 0.3 => m = -0.15."),
        mc("u2_n2_q3", "Solve the equation (p. 13, ex d):", "14 - y = 19 - 11y", "0.5", ["2", "-0.5", "5"], "10y = 5 => y = 0.5."),
        mc("u2_n2_q4", "Solve the equation (p. 13, ex e):", "0.8x + 14 = 2 - 1.6x", "-5", ["5", "-12", "-6"], "2.4x = -12 => x = -12 / 2.4 = -5."),
        mc("u2_n2_q5", "Solve the equation (p. 13, ex g):", "0.5a + 11 = 4 - 3a", "-2", ["2", "-3.5", "4"], "3.5a = -7 => a = -2."),
        mc("u2_n2_q6", "Solve the equation (p. 13, ex j):", "1.2n + 1 = 1 - n", "0", ["1", "-1", "2.2"], "2.2n = 0 => n = 0."),
        mc("u2_n2_q7", "Solve the decimal equation (p. 13, ex 6a):", "x + 12.4 = 15.83", "3.43", ["2.43", "3.83", "28.23"], "x = 15.83 - 12.4 = 3.43."),
        mc("u2_n2_q8", "Solve the equation (p. 13, ex 6g):", "14.2 - (x + 3.4) = 10.8", "0", ["3.4", "1.4", "2"], "10.8 - x = 10.8 => x = 0."),
        mc("u2_n2_q9", "Decimal equation with brackets (p. 14, ex 11b):", "3(2.5 - 2x) = 13.5 - 14x", "0.75", ["1.5", "-0.75", "2.25"], "7.5 - 6x = 13.5 - 14x => 8x = 6 => x = 0.75."),
        mc("u2_n2_q10", "Solve the equation (p. 14, ex 11d):", "0.6y - 1.5 = 0.3(y - 4)", "1", ["0.1", "3", "-1"], "0.6y - 1.5 = 0.3y - 1.2 => 0.3y = 0.3 => y = 1.")
      ]
    },
    {
      id: "2-3",
      title: "Brackets and multi-step equations",
      subtitle: "Stage 3",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u2_n3_q1", "Solve the equation (p. 14, ex 9b):", "(x - 7) - (2x + 9) = -13", "-3", ["3", "-29", "11"], "x - 7 - 2x - 9 = -13 => -x - 16 = -13 => x = -3."),
        mc("u2_n3_q2", "Solve the equation (p. 14, ex 9c):", "3a - (10 + 5a) = 54", "-32", ["32", "-22", "22"], "-2a - 10 = 54 => -2a = 64 => a = -32."),
        mc("u2_n3_q3", "Solve the equation (p. 14, ex 9a):", "5x + (3x - 3) = 6x + 11", "7", ["4", "-7", "14"], "8x - 3 = 6x + 11 => 2x = 14 => x = 7."),
        mc("u2_n3_q4", "Solve the equation (p. 14, ex 9e):", "15(x + 2) - 30 = 12x", "0", ["2", "-2", "10"], "15x + 30 - 30 = 12x => 3x = 0 => x = 0."),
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
      title: "Equation Terms & Properties",
      subtitle: "Stage 4 • Vocabulary",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u2_n4_q1", "Pair the terms of the equation (p. 15):", [
          { en: "linear equation", uz: "linear equation" },
          { en: "opposite operation", uz: "reverse action" },
          { en: "root of equation", uz: "root of the equation" },
          { en: "check the solution", uz: "check the solution" }
        ], "Root of equation is an unknown value that satisfies the equation."),
        gl("u2_n4_q2", "Match the properties of the equation (p. 15):", [
          { en: "properties of equality", uz: "properties of equality" },
          { en: "equivalent equations", uz: "equal power equations" },
          { en: "solution set", uz: "a set of solutions" },
          { en: "left-hand side (LHS)", uz: "left side" }
        ], "Equivalent equations are equations with exactly the same solution."),
        gl("u2_n4_q3", "Match the terms (p. 15):", [
          { en: "equality", uz: "equality" },
          { en: "right-hand side (RHS)", uz: "right side" },
          { en: "one-variable equation", uz: "equation in one unknown" },
          { en: "solve an equation", uz: "solve the equation" }
        ], "RHS is the right side of the equation."),
        gl("u2_n4_q4", "Match the special case terms (pp. 15–21):", [
          { en: "identity equation", uz: "identity" },
          { en: "no solution", uz: "there is no solution" },
          { en: "infinitely many solutions", uz: "infinitely many solutions" },
          { en: "balance method", uz: "equalization method" }
        ], "0x = 0 has infinitely many solutions."),
        mc("u2_n4_q5", "Determine the number of solutions to the equation (p. 14, ex 8g):", "5(2y - 4) = 2(5y - 10)", "\\text{Infinitely many solutions}", ["\\text{No solution}", "y = 0", "y = 2"], "10y - 20 = 10y - 20 is valid for all y's."),
        mc("u2_n4_q6", "Check the equation (p. 14, ex 9h):", "6x = 1 - (4 - 6x)", "\\text{No solution}", ["\\text{Infinitely many solutions}", "x = 3", "x = -3"], "6x = -3 + 6x => 0 = -3 (false equality), so there is no solution."),
        mc("u2_n4_q7", "Find the number of solutions (p. 14, ex 9f):", "3y - (y - 19) = 2y", "\\text{No solution}", ["y = 19", "y = 0", "\\text{Infinitely many solutions}"], "2y + 19 = 2y => 19 = 0, so there is no solution."),
        mc("u2_n4_q8", "Find the equivalent power equation (p. 14, ex 8h):", "6(1 + 5x) = 5(1 + 6x)", "\\text{No solution}", ["x = 1", "x = 0", "\\text{Infinitely many solutions}"], "6 + 30x = 5 + 30x => 6 = 5, so there is no solution."),
        fb("u2_n4_q9", "Complete the property of equality (p. 12):", "x - a = b \\implies x = b ", "+", " a", ["+", "-", "\\times", "\\div"], "Add a to both sides."),
        mc("u2_n4_q10", "The number of solutions to the equation (p. 14, ex 8j):", "3y + (y - 2) = 2(2y - 1)", "\\text{Infinitely many solutions}", ["\\text{No solution}", "y = 1", "y = 2"], "4y - 2 = 4y - 2 is an exact equation.")
      ]
    },
    {
      id: "2-5",
      title: "Separation of Variables & Fractional Equations",
      subtitle: "Step 5",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u2_n5_q1", "SAT Practice (p. 21, ex 100):", "\\frac{1}{2}x = 13 \\implies x - 1 = ?", "25", ["5", "10", "26"], "x = 26 => x - 1 = 25."),
        mc("u2_n5_q2", "SAT Practice (p. 16, ex 13):", "\\frac{3}{4}n - 20 = n - 25 \\implies n = ?", "20", ["15", "16", "24"], "5 = (1/4)n => n = 20."),
        fb("u2_n5_q3", "Isolate the variable (p. 17, ex 36): find b from the equation ab - 1 = c:", "b = \\frac{", "c + 1", "}{a}", ["c + 1", "c - 1", "ac + 1", "1 - c"], "ab = c + 1 => b = (c + 1)/a."),
        mc("u2_n5_q4", "SAT Practice (p. 17, ex 37): Find g in terms of f and h:", "gh - f = g - h \\implies g = ?", "\\frac{f - h}{h - 1}", ["\\frac{f + h}{h - 1}", "\\frac{f - h}{h + 1}", "\\frac{h - f}{h + 1}"], "g(h - 1) = f - h => g = (f - h)/(h - 1)."),
        mc("u2_n5_q5", "SAT Practice (p. 18, ex 44): Find b from the given equation:", "a = \\frac{1}{2}c - b \\implies b = ?", "\\frac{1}{2}c - a", ["a - \\frac{1}{2}c", "2a - c", "c - 2a"], "b = (1/2)c - a."),
        mc("u2_n5_q6", "SAT Practice (p. 18, ex 53): Find c + d:", "3(c + d) = 5 \\implies c + d = ?", "\\frac{5}{3}", ["\\frac{3}{5}", "2", "15"], "If we divide both sides by 3: c + d = 5/3."),
        mc("u2_n5_q7", "SAT Practice (p. 18, ex 62): Find the value of ax - 0.5:", "12ax - 6 = 36 \\implies ax - 0.5 = ?", "3", ["6", "12", "24"], "We divide both sides by 12: ax - 0.5 = 36/12 = 3."),
        mc("u2_n5_q8", "SAT Practice (p. 18, ex 57):", "2x + 8 = 16 \\implies x + 4 = ?", "8", ["4", "12", "16"], "Divide both sides by 2: x + 4 = 8."),
        mc("u2_n5_q9", "SAT Practice (p. 21, ex 99):", "5k + 15 = 35 \\implies 10k = ?", "40", ["4", "10", "100"], "5k = 20 => 10k = 40."),
        mc("u2_n5_q10", "SAT Practice (p. 30, ex 52): If 3x + 1 = a, what is 6x + 5?", "6x + 5 = ?", "2a + 3", ["a + 3", "a - 3", "2a"], "6x + 5 = 2(3x + 1) + 3 = 2a + 3.")
      ]
    },
    {
      id: "2-6",
      title: "SAT Word Problems Sprint",
      subtitle: "Phase 6 • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u2_n6_q1", "SAT Practice (p. 15, ex 2): 20 is 7 less than the double of w:", "2w - 7 = 20 \\implies w = ?", "13.5", ["6.5", "5", "10"], "2w = 27 => w = 13.5."),
        mc("u2_n6_q2", "SAT Practice (p. 16, ex 22): From the equation 2n + 11 = 6n - 9, n = ?", "2n + 11 = 6n - 9", "5", ["3", "4", "6"], "20 = 4n => n = 5."),
        fb("u2_n6_q3", "Write an equation including: \"2n plus 11 equals 6n less than 9\":", "2n + 11 = 6n ", "-", " 9", ["+", "-", "\\times", "="], "\"9 less\" means subtraction."),
        mc("u2_n6_q4", "SAT Problem (p. 16, ex 21): A $48 shirt is $22 more than half the price of a pair of pants. How much are pants?", "48 = \\frac{1}{2}p + 22", "\\$52", ["\\$40", "\\$60", "\\$80"], "0.5p = 26 => p = $52."),
        mc("u2_n6_q5", "SAT Problem (p. 18, ex 46): Dividing a number by 5 is less than its half by 9:", "\\frac{x}{5} = \\frac{x}{2} - 9", "30", ["-20", "-10", "20"], "3x/10 = 9 => x = 30."),
        mc("u2_n6_q6", "SAT Tank Problem (p. 22, ex 108): An empty 1200 gallon tank is filling at 6 gal/min, a full 1200 gallon tank is emptying at 9 gal/min. How many minutes will it equal?", "6t = 1200 - 9t \\implies t = ?", "80", ["60", "100", "120"], "15t = 1200 => t = 80 minutes."),
        mc("u2_n6_q7", "SAT Shopping problem (p. 22, ex 111): The first 6 buns are 55 cents, the rest are c cents. Paid $5.70 for a total of 12. c = ?", "6(55) + 6c = 570 \\implies c = ?", "40", ["25", "30", "35"], "330 + 6c = 570 => 6c = 240 => c = 40 sent."),
        mc("u2_n6_q8", "SAT Running Problem (p. 22, ex 109): Distance to finish: Jason = -8t + 200, Mary = -7.5t + 200. How many meters behind Mary is Jason when he reaches the finish line?", "t = 25 \\implies -7.5(25) + 200 = ?", "12.5", ["10.5", "11.5", "13.5"], "200 - 187.5 = 12.5 meters."),
        mc("u2_n6_q9", "Consecutive odd numbers (p. 22, ex 119): The sum of four consecutive odd numbers is 48. Find the largest:", "x + (x+2) + (x+4) + (x+6) = 48", "15", ["9", "11", "13"], "4x + 12 = 48 => x = 9. The numbers are: 9, 11, 13, 15. The largest is 15."),
        mc("u2_n6_q10", "SAT Club Membership (p. 21, ex 104): One-time fee d, monthly w, first month free. x monthly total payment y:", "y(x) = ?", "w(x - 1) + d", ["wx - 1 + d", "d(x - 1) + w", "dx - 1 + w"], "Since month 1 is free, the payment w is calculated for (x - 1) months: w(x - 1) + d.")
      ]
    },
    {
      id: "2-7",
      title: "Unit 2 Final Test",
      subtitle: "Step 7 • Testing",
      kind: "chest",
      sessionSize: 8,
      xp: 40,
      questions: [
        mc("u2_n7_q1", "SAT Practice (p. 21, ex 97): If the equation has no solution, r = ?", "4x + 2 = rx + 8", "4", ["2", "6", "8"], "x coefficients are equal (r = 4), free terms are different (2 ≠ 8)."),
        mc("u2_n7_q2", "SAT Practice (p. 21, ex 98): Find a and b if there are infinitely many solutions:", "a(3 - x) - b = -1 - 2x", "a = 2,\\; b = 7", ["a = 2,\\; b = 1", "a = -2,\\; b = 5", "a = -2,\\; b = -5"], "-a = -2 => a = 2; 3(2) - b = -1 => b = 7."),
        mc("u2_n7_q3", "SAT Practice (p. 20, ex 82): If no x satisfies a = ?", "2ax - 15 = 3(x + 5) + 5(x - 1)", "4", ["2", "8", "-4"], "2ax - 15 = 8x + 10 => 2a = 8 => a = 4."),
        mc("u2_n7_q4", "SAT Practice (p. 19, ex 65): 1 - Find the value of ax:", "2(10ax - 5) = 2ax + 26 \\implies 1 - ax = ?", "-1", ["-3", "-2", "0"], "20ax - 10 = 2ax + 26 => 18ax = 36 => ax = 2 => 1 - 2 = -1."),
        mc("u2_n7_q5", "SAT Practice (p. 20, ex 90): Find the value of 4ax:", "2(2ax - 4) = 12 \\implies 4ax = ?", "20", ["6", "12", "16"], "4ax - 8 = 12 => 4ax = 20."),
        mc("u2_n7_q6", "SAT Sistema (p. 18, ex 45): find x:", "x = 1 - y,\\; 3x = 8 - 5y \\implies x = ?", "-\\frac{3}{2}", ["\\frac{3}{2}", "-2", "\\frac{5}{2}"], "3x = 8 - 5(1 - x) = 3 + 5x => -2x = 3 => x = -3/2."),
        mc("u2_n7_q7", "SAT Limitation Problem (p. 19, ex 71): If C = 10x + 4y, C ≤ 2000, and y = 150, the largest value of x is:", "10x + 4(150) \\le 2000", "140", ["125", "500", "1400"], "10x + 600 ≤ 2000 => 10x ≤ 1400 => x ≤ 140."),
        mc("u2_n7_q8", "SAT Parameter (p. 20, ex 89): If the situation is appropriate, a = ?", "(3x + a) - 4(ax - 3) = 7x + 11", "-1", ["6", "4", "1"], "3 - 4a = 7 => -4a = 4 => a = -1 (va -1 + 12 = 11!)."),
        mc("u2_n7_q9", "SAT Maximum (p. 18, ex 52): a = 0.8c, b = 0.4c - 3 and -100 ≤ c ≤ 200. The largest value of a + b:", "a + b = 1.2c - 3", "237", ["117", "120", "177"], "Largest at c = 200: 1.2(200) - 3 = 237."),
        mc("u2_n7_q10", "SAT Unsolved equation (p. 17, ex 28): To have no solution b = ?", "4x + 13 = 7(x - 2) + bx", "-3", ["3", "4", "-7"], "4x + 13 = (7 + b)x - 14 => 7 + b = 4 => b = -3.")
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
  titleUz: "Level Properties",
  desc: "Multiplication, Division of Powers, Powers and Exponential Equations (Book pages 23–30)",
  color: "purple",
  bannerBg: "bg-gradient-to-r from-[#ce82ff] to-[#993aff]",
  lessons: [
    {
      id: "3-1",
      title: "Multiplication and division of degrees",
      subtitle: "Stage 1",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u3_n1_q1", "Calculate the product of degrees (p. 23):", "2^3 \\cdot 2^4 = ?", "2^7", ["2^{12}", "4^7", "4^{12}"], "Exponents are added when the bases are the same: 2^(3+4) = 2^7."),
        fb("u3_n1_q2", "Complete the rule for increasing degrees (p. 23):", "a^m \\cdot a^n = a^{", "m+n", "}", ["m+n", "m-n", "m \\cdot n", "\\frac{m}{n}"], "The base remains the same, the levels are added."),
        fb("u3_n1_q3", "Complete the formula for the division of degrees (p. 23):", "\\frac{a^m}{a^n} = a^{", "m-n", "}\\; (a \\neq 0)", ["m-n", "m+n", "m \\cdot n", "n-m"], "In division, the denominator is subtracted from the numerator."),
        mc("u3_n1_q4", "Calculate the division of degrees (p. 23):", "5^6 \\div 5^2 = ?", "5^4", ["5^3", "5^8", "1^4"], "5^(6-2) = 5^4 = 625."),
        mc("u3_n1_q5", "SAT Practice (p. 27, ex 1): Simplify multiplication:", "(2x^4)(9x^9)", "18x^{13}", ["11x^{14}", "11x^{36}", "18x^{36}"], "2 · 9 = 18 va x^(4+9) = x^13."),
        mc("u3_n1_q6", "Write in the form of a 4-base degree (p. 25, ex 11a):", "4^6 \\cdot 16 = ?", "4^8", ["4^{12}", "4^7", "16^7"], "Since 16 = 4^2, 4^6 · 4^2 = 4^8."),
        mc("u3_n1_q7", "Write in the form of a 3-base degree (p. 25, ex 11b):", "3^7 \\cdot 27 = ?", "3^{10}", ["3^{21}", "3^9", "9^{10}"], "27 = 3^3 => 3^7 · 3^3 = 3^10."),
        mc("u3_n1_q8", "Write in 5-base degree form (p. 25, ex 11d):", "5^4 \\cdot 125 = ?", "5^7", ["5^{12}", "5^6", "25^4"], "125 = 5^3 => 5^4 · 5^3 = 5^7."),
        mc("u3_n1_q9", "Write the division in degree form (p. 25, ex 12b):", "a^{18} : a^6 = ?", "a^{12}", ["a^3", "a^{24}", "a^{-12}"], "a^(18-6) = a^12."),
        mc("u3_n1_q10", "Calculate the value (p. 25, ex 13a):", "4^7 : 4^3 = ?", "256", ["16", "64", "1024"], "4^(7-3) = 4^4 = 256.")
      ]
    },
    {
      id: "3-2",
      title: "Level up",
      subtitle: "Stage 2",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u3_n2_q1", "Level up (p. 23):", "(3^2)^4 = ?", "3^8", ["3^6", "3^{16}", "6^4"], "The exponents are multiplied: 3^(2·4) = 3^8."),
        mc("u3_n2_q2", "Calculate the degree of multiplication (p. 23):", "(2 \\cdot 3)^4 = ?", "1296", ["216", "24", "64"], "2^4 · 3^4 = 16 · 81 = 1296."),
        fb("u3_n2_q3", "Complete the rule of the degree of multiplication (p. 23):", "(ab)^n = a^n \\cdot ", "b^n", "", ["b^n", "b", "n", "ab"], "Each multiplier is raised to the nth power."),
        mc("u3_n2_q4", "Level up (p. 26, ex 19a):", "(x^4)^3 = ?", "x^{12}", ["x^7", "x^{64}", "3x^4"], "x^(4·3) = x^12."),
        mc("u3_n2_q5", "Level up (p. 26, ex 17):", "(-3x^2)^2 = ?", "9x^4", ["-9x^4", "6x^4", "-6x^4"], "(-3)^2 = 9, (x^2)^2 = x^4."),
        mc("u3_n2_q6", "Do the deed (p. 26, ex 20a):", "x^4 \\cdot (x^3)^2 = ?", "x^{10}", ["x^9", "x^{24}", "x^{11}"], "x^4 · x^6 = x^10."),
        mc("u3_n2_q7", "Do the action (p. 26, ex 20b):", "(a^2)^5 \\cdot (a^3)^2 = ?", "a^{16}", ["a^{12}", "a^{30}", "a^{60}"], "a^10 · a^6 = a^16."),
        mc("u3_n2_q8", "Do the deed (p. 26, ex 20d):", "(b^4)^2 \\cdot b^3 = ?", "b^{11}", ["b^9", "b^{24}", "b^{14}"], "b^8 · b^3 = b^11."),
        mc("u3_n2_q9", "Level up (p. 26, ex 20c):", "(m^3n^2)^2 = ?", "m^6n^4", ["m^5n^4", "m^9n^4", "2m^3n^2"], "m^(3·2) n^(2·2) = m^6 n^4."),
        mc("u3_n2_q10", "SAT Practice (p. 28, ex 22): Write the expression in single degree form:", "a^3 b^6 = ?", "(ab^2)^3", ["(ab)^9", "(a^2b)^3", "(a^2b^2)^3"], "(ab^2)^3 = a^3 · (b^2)^3 = a^3 b^6.")
      ]
    },
    {
      id: "3-3",
      title: "Zero, negative and fractional degrees",
      subtitle: "Stage 3",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u3_n3_q1", "Complete the property of zero degree (p. 23):", "a^0 = ", "1", "\\; (a \\neq 0)", ["0", "1", "a", "-1"], "The 0th power of any non-zero number is 1."),
        fb("u3_n3_q2", "Complete the negative degree formula (p. 23):", "a^{-n} = ", "\\frac{1}{a^n}", "\\; (a \\neq 0)", ["\\frac{1}{a^n}", "-a^n", "a^n", "-\\frac{1}{a^n}"], "a^(-n) = 1 / a^n."),
        fb("u3_n3_q3", "Complete the rule for the negative degree of the fraction (p. 23):", "\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^{", "n", "}", ["n", "-n", "\\frac{1}{n}", "0"], "The numerator and denominator change places, and the degree becomes positive."),
        mc("u3_n3_q4", "Calculate (p. 29, ex 37):", "0^3 + (-3)^0 - 2^{-2} = ?", "\\frac{3}{4}", ["-\\frac{1}{4}", "\\frac{5}{4}", "-3"], "0 + 1 - 1/4 = 3/4."),
        mc("u3_n3_q5", "Pay attention to the sign and calculate (p. 24, ex 5a):", "-2^4 + (-3)^2 = ?", "-7", ["25", "-25", "7"], "-16 + 9 = -7."),
        mc("u3_n3_q6", "SAT Practice (p. 28, ex 10): Simplify the fraction:", "(27x^3)^{2/3}", "9x^2", ["18x^2", "9x^3", "3x^2"], "(3^3 · x^3)^(2/3) = 3^2 x^2 = 9x^2."),
        mc("u3_n3_q7", "SAT Practice (p. 27, ex 4): Simplify the fraction:", "\\frac{3a^7b^2c^5}{6a^2b^5c}", "\\frac{a^5c^4}{2b^3}", ["\\frac{a^5b^3}{2c^4}", "\\frac{2a^5c^4}{b^3}", "\\frac{a^9c^6}{2b^7}"], "3/6 = 1/2, a^5, b^(-3), c^4 => a^5c^4 / (2b^3)."),
        mc("u3_n3_q8", "SAT Practice (p. 28, ex 9): Simplify:", "\\frac{(4a^{-3}b^2)^3}{16ab^{-4}}", "\\frac{4b^{10}}{a^{10}}", ["\\frac{4a^{10}}{b^{10}}", "\\frac{64b^2}{16a^8}", "\\frac{4b^2}{a^{10}}"], "64a^(-9)b^6 / (16ab^(-4)) = 4 · a^(-10) · b^10."),
        mc("u3_n3_q9", "Calculate (p. 24, ex 5d):", "-7^2 - (-2)^4 = ?", "-65", ["33", "-33", "65"], "-49 - 16 = -65."),
        mc("u3_n3_q10", "Calculate (p. 24, ex 4m+n):", "(8 - 5)^3 + (7 - 10)^4 = ?", "108", ["0", "54", "-54"], "3^3 + (-3)^4 = 27 + 81 = 108.")
      ]
    },
    {
      id: "3-4",
      title: "Level Laws & Glossary",
      subtitle: "Stage 4 • Vocabulary",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u3_n4_q1", "Pair the key terms of the degree (p. 27):", [
          { en: "base", uz: "base" },
          { en: "exponent", uz: "degree indicator" },
          { en: "product of powers", uz: "product of degrees" },
          { en: "quotient of powers", uz: "division of degrees" }
        ], "Base is the number or letter below the level."),
        gl("u3_n4_q2", "Match the rules with the appropriate translation (p. 27):", [
          { en: "power of a power", uz: "level of degree" },
          { en: "power of a product", uz: "degree of multiplication" },
          { en: "power of a quotient", uz: "degree of the fraction" },
          { en: "law of exponents", uz: "laws of degrees" }
        ], "Power of a quotient — raising the numerator and denominator of a fraction to a power."),
        gl("u3_n4_q3", "Match the special degree terms (p. 27):", [
          { en: "negative exponent", uz: "negative exponent" },
          { en: "nonzero base", uz: "non-zero base" },
          { en: "reciprocal power", uz: "inverse exponent" },
          { en: "fractional exponent", uz: "fractional exponent" }
        ], "Nonzero base - the condition that the base is different from 0."),
        gl("u3_n4_q4", "Match the root and degree terms (p. 27):", [
          { en: "square root", uz: "square root" },
          { en: "cube root", uz: "cube root" },
          { en: "exponential form", uz: "level view" },
          { en: "nth root", uz: "root of degree n" }
        ], "Cube root is a tertiary root."),
        fb("u3_n4_q5", "Decimal level and root connection (p. 27):", "a^{m/n} = \\sqrt[n]{a^{", "m", "}}", ["m", "n", "-m", "m+n"], "The denominator n is the root level and the numerator m is the inner level."),
        fb("u3_n4_q6", "The rule for leveling up (p. 23):", "(a^m)^n = a^{", "mn", "}", ["mn", "m+n", "m-n", "m^n"], "Indicators are multiplied."),
        fb("u3_n4_q7", "Complete the formula for the degree of the fraction (p. 23):", "\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{", "b^n", "}\\; (b \\neq 0)", ["b^n", "b", "nb", "a^n"], "The numerator and denominator are raised to the nth power separately."),
        mc("u3_n4_q8", "Compare (p. 27, ex 23c): Which number is greater?", "6^{12} \\quad \\text{va} \\quad 2^{13} \\cdot 3^{11}", "6^{12} > 2^{13} \\cdot 3^{11}", ["6^{12} < 2^{13} \\cdot 3^{11}", "6^{12} = 2^{13} \\cdot 3^{11}", "\\text{Undetectable}"], "6^12 = 3 · (2^12 · 3^11), and the other is 2 · (2^12 · 3^11)."),
        mc("u3_n4_q9", "Calculate (p. 23):", "(-0.7)^0 + 5^0 = ?", "2", ["0", "1", "-0.7"], "Both are equal to 1: 1 + 1 = 2."),
        mc("u3_n4_q10", "Calculate the fractional degree (p. 27):", "16^{1/4} = ?", "2", ["4", "8", "1"], "Since 2^4 = 16, 16^(1/4) = 2.")
      ]
    },
    {
      id: "3-5",
      title: "Exponential Equations & SAT Sprint",
      subtitle: "Phase 5 • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u3_n5_q1", "SAT Practice (p. 28, ex 12): If x > 0, find the value of:", "x^4 = 4 \\implies x^8 = ?", "16", ["2", "8", "64"], "x^8 = (x^4)^2 = 4^2 = 16."),
        mc("u3_n5_q2", "SAT Practice (p. 28, ex 11): for the function g(x) if g(5) = 9·g(4) (c > 1), then c = ?", "c^5 = 9 \\cdot c^4", "9", ["3", "4", "5"], "c^5 / c^4 = 9 => c = 9."),
        mc("u3_n5_q3", "SAT Practice (p. 28, ex 21): Find the value of the product given the condition:", "3x + 4y = 16 \\implies 8^x \\cdot 16^y = ?", "2^{16}", ["2^8", "2^{12}", "2^{20}"], "(2^3)^x · (2^4)^y = 2^(3x+4y) = 2^16."),
        mc("u3_n5_q4", "SAT Practice (p. 29, ex 28): Find x:", "9^{x+1} = 27^{x-1}", "5", ["-4", "-2", "1"], "3^(2x+2) = 3^(3x-3) => 2x + 2 = 3x - 3 => x = 5."),
        mc("u3_n5_q5", "Find x (p. 29, ex 29):", "4^2 \\cdot 8^2 = 2^x \\implies x = ?", "10", ["8", "6", "12"], "(2^2)^2 · (2^3)^2 = 2^4 · 2^6 = 2^10."),
        mc("u3_n5_q6", "Solve the equation (p. 29, ex 33):", "5^{x+1} + 2 \\cdot 5^x = 35", "1", ["2", "3", "4"], "5^x(5 + 2) = 35 => 7 · 5^x = 35 => 5^x = 5 => x = 1."),
        mc("u3_n5_q7", "Simplify the fraction (p. 29, ex 34):", "\\frac{3^{x+3}}{3^{x+2}} = ?", "3", ["9", "27", "3^x"], "3^(x+3 - x - 2) = 3^1 = 3."),
        mc("u3_n5_q8", "SAT Practice (p. 28, ex 18): Find the value of the fraction based on the given condition:", "2x - 3y = 7 \\implies \\frac{9^x}{27^y} = ?", "3^7", ["3^3", "9^7", "27^7"], "3^(2x) / 3^(3y) = 3^(2x-3y) = 3^7."),
        mc("u3_n5_q9", "Multiplication of letter degrees (p. 26, ex 21c):", "a^{2m} \\cdot a^{m-3} = ?", "a^{3m-3}", ["a^{2m-3}", "a^{m+3}", "a^{3m+3}"], "a^(2m + m - 3) = a^(3m - 3)."),
        mc("u3_n5_q10", "Division of letter grades (p. 26, ex 21h):", "x^{m+5} : x^{m-2} = ?", "x^7", ["x^3", "x^{2m+3}", "x^{-7}"], "x^((m+5)-(m-2)) = x^7.")
      ]
    },
    {
      id: "3-6",
      title: "Unit 3 Final Test",
      subtitle: "Step 6 • Testing",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u3_n6_q1", "SAT Practice (p. 35, ex 27): Find x:", "2^x \\cdot 4^{x+1} = 32^2", "\\frac{8}{3}", ["2", "\\frac{10}{3}", "4"], "2^x · 2^(2x+2) = 2^10 => 3x + 2 = 10 => x = 8/3."),
        mc("u3_n6_q2", "SAT Practice (p. 30, ex 41): Solve the equation:", "(x - 2)^3 = (3x + 4)^3", "-3", ["-2", "-1", "1"], "x - 2 = 3x + 4 => -2x = 6 => x = -3."),
        mc("u3_n6_q3", "SAT Practice (p. 30, ex 45): Roots of an even-degree equation:", "x^6 = (2x - 1)^6", "1 \\text{ va } \\frac{1}{3}", ["\\text{Only } 1", "-1 \\text{ va } 2", "1 \\text{ va } -\\frac{1}{3}"], "x = 2x - 1 => x = 1; or x = -(2x - 1) => 3x = 1 => x = 1/3."),
        mc("u3_n6_q4", "SAT Practice (p. 30, ex 46): Find x:", "x^3 = (9 - 2x)^3", "3", ["9", "-3", "4.5"], "x = 9 - 2x => 3x = 9 => x = 3."),
        mc("u3_n6_q5", "SAT Practice (p. 30, ex 47): Find x:", "27x^3 = (x - 12)^3", "-6", ["3", "9", "12"], "(3x)^3 = (x - 12)^3 => 3x = x - 12 => x = -6."),
        mc("u3_n6_q6", "SAT Practice (p. 28, ex 13): Find the value of the given equation:", "x^5y = 10 \\implies x^{10}y^2 = ?", "100", ["20", "50", "80"], "10^2 = 100."),
        mc("u3_n6_q7", "SAT System (p. 28, ex 14): Find b from the system of equations:", "3^{a+1} = 27,\\; 4^{a+b} = 64 \\implies b = ?", "1", ["2", "3", "0"], "a + 1 = 3 => a = 2. Then 2 + b = 3 => b = 1."),
        mc("u3_n6_q8", "Find the positive root of the equation (p. 30, ex 48):", "(x^2 + 2)^2 = (x + 8)^2 \\; (x > 0)", "3", ["2", "4", "6"], "x^2 + 2 = x + 8 => x^2 - x - 6 = 0 => (x - 3)(x + 2) = 0 => x = 3."),
        mc("u3_n6_q9", "Solve the equation (p. 30, ex 42):", "(2x)^5 = 32^2 \\implies x = ?", "2", ["1", "4", "8"], "2^5 x^5 = 2^10 => x^5 = 32 => x = 2."),
        mc("u3_n6_q10", "Solve the equation (p. 30, ex 49): if x > 1 then x = ?", "(x + 1)^2 = (3x - 3)^2 \\; (x > 1)", "2", ["3", "4", "1.5"], "x + 1 = 3x - 3 => 2x = 4 => x = 2.")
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
  titleUz: "Uniforms and Standard Form",
  desc: "Exponents, primes, multiplication and exponentiation (Book pages 31–34)",
  color: "yellow",
  bannerBg: "bg-gradient-to-r from-[#ffc800] to-[#e6a800]",
  lessons: [
    {
      id: "4-1",
      title: "Birhad concept, coefficient and degree",
      subtitle: "Stage 1",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u4_n1_q1", "Find the prime factor (LC) and degree (p. 31):", "-7x^2y^3", "\\text{LC} = -7,\\; \\text{level} = 5", ["\\text{LC} = 7,\\; \\text{level} = 5", "\\text{LC} = -7,\\; \\text{level} = 6", "\\text{LC} = 5,\\; \\text{level} = -7"], "The main coefficient is -7, and the degree is the sum of the degrees of the variables: 2 + 3 = 5."),
        fb("u4_n1_q2", "Determine the level of Birhad (p. 31):", "\\text{deg}(5x^3y^2z) = 3 + 2 + 1 = ", "6", "", ["5", "6", "11", "3"], "The power of z is 1, total: 3 + 2 + 1 = 6."),
        fb("u4_n1_q3", "Add similar terms (p. 31):", "4x^2y + 7x^2y = ", "11", "x^2y", ["11", "28", "3", "11x"], "4 + 7 = 11."),
        mc("u4_n1_q4", "Find a pair of similar terms (p. 31):", "\\text{Which terms are similar to } 3x^2y \\text{?}", "-5x^2y", ["3xy^2", "3x^2", "-5xy"], "The variables and their powers (x^2y) must be the same."),
        mc("u4_n1_q5", "Calculate the Birhad degree (p. 31):", "3x^2y^3z", "6", ["5", "3", "7"], "2 + 3 + 1 = 6."),
        mc("u4_n1_q6", "Which expression is NOT UNIQUE? (p. 31):", "\\text{Find by definition:}", "x^2 + 3y", ["-7x^3y", "0.5a^4", "12"], "x^2 + 3y is a polynomial because it is split into two terms by the plus sign (+)."),
        mc("u4_n1_q7", "Find the coefficient:", "-abc", "-1", ["0", "1", "-3"], "If the letter is not preceded by a number, it is equal to 1 or -1."),
        mc("u4_n1_q8", "Find the difference of units (p. 31):", "9m^3n - 14m^3n", "-5m^3n", ["5m^3n", "-5m^6n^2", "23m^3n"], "9 - 14 = -5."),
        mc("u4_n1_q9", "What is the degree of an arbitrary number?", "25 \\; (= 25x^0)", "0", ["1", "25", "2"], "The level of the variable is 0."),
        mc("u4_n1_q10", "Summarize three similar units:", "2a^2b - 7a^2b + 9a^2b", "4a^2b", ["18a^2b", "-4a^2b", "4a^6b^3"], "(2 - 7 + 9)a^2b = 4a^2b.")
      ]
    },
    {
      id: "4-2",
      title: "Breeding of Birds",
      subtitle: "Stage 2",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u4_n2_q1", "Multiply the units (p. 31, ex 1a):", "-6x^2y^3 \\cdot 0.5xy^2", "-3x^3y^5", ["3x^3y^5", "-3x^2y^6", "-12x^3y^5"], "-6 · 0.5 = -3, x^3, y^5."),
        mc("u4_n2_q2", "Multiply the units (p. 31, ex 2b):", "3a^4b \\cdot (-2ab^2)", "-6a^5b^3", ["-6a^4b^2", "6a^5b^3", "-5a^5b^3"], "3 · (-2) = -6, a^(4+1)=a^5, b^(1+2)=b^3."),
        mc("u4_n2_q3", "Multiply the units (p. 31, ex 1c):", "-1.2a^3b \\cdot 4ab^2", "-4.8a^4b^3", ["4.8a^4b^3", "-4.8a^3b^2", "-3.6a^4b^3"], "-1.2 · 4 = -4.8, a^4b^3."),
        mc("u4_n2_q4", "Multiply the units (p. 31, ex 1d):", "0.8x^2z \\cdot (-5xz^3)", "-4x^3z^4", ["4x^3z^4", "-40x^3z^4", "-4x^2z^3"], "0.8 · (-5) = -4, x^3z^4."),
        mc("u4_n2_q5", "Multiply the units (p. 31, ex 1f):", "2.5p^3q^2 \\cdot (-4pq)", "-10p^4q^3", ["10p^4q^3", "-10p^3q^2", "-1.5p^4q^3"], "2.5 · (-4) = -10, p^4q^3."),
        fb("u4_n2_q6", "Put in standard form (p. 32, ex 4b):", "0.6x^3y \\cdot (-0.5xy^3) = ", "-0.3", "x^4y^4", ["-0.3", "0.3", "-3", "0.1"], "0.6 · (-0.5) = -0.3."),
        mc("u4_n2_q7", "Multiply the units (p. 31, ex 2f):", "-9x^3y^2 \\cdot (-0.2xy)", "1.8x^4y^3", ["-1.8x^4y^3", "18x^4y^3", "1.8x^3y^2"], "(-9) · (-0.2) = +1.8."),
        mc("u4_n2_q8", "Multiply the units (p. 31, ex 2h):", "-3m^5 \\cdot 6m^2n", "-18m^7n", ["18m^7n", "-18m^{10}n", "3m^7n"], "-18m^7n."),
        mc("u4_n2_q9", "Put in standard form (p. 32, ex 4a):", "5ab \\cdot 0.7bc \\cdot 40ac", "140a^2b^2c^2", ["14a^2b^2c^2", "140abc", "280a^2b^2c^2"], "5 · 40 · 0.7 = 140, each letter on the 2nd level."),
        mc("u4_n2_q10", "Multiply the units (p. 32, ex 4d):", "-a^3b \\cdot 3a^2b^4", "-3a^5b^5", ["3a^5b^5", "-3a^6b^4", "-3ab"], "-3a^5b^5.")
      ]
    },
    {
      id: "4-3",
      title: "Raising Birhad to a level",
      subtitle: "Stage 3",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u4_n3_q1", "Cube (p. 33, ex a):", "(-4a^2b)^3", "-64a^6b^3", ["64a^6b^3", "-12a^6b^3", "-64a^5b^4"], "(-4)^3 = -64, a^6b^3."),
        mc("u4_n3_q2", "Square up (p. 33, ex c):", "(-3m^4n)^2", "9m^8n^2", ["-9m^8n^2", "9m^6n^2", "-6m^8n^2"], "Even the minus disappears: 9m^8n^2."),
        fb("u4_n3_q3", "Find the coefficient (p. 33, ex f):", "(-6x^2y^4)^2 = ", "36", "x^4y^8", ["36", "-36", "12", "-12"], "(-6)^2 = 36."),
        mc("u4_n3_q4", "Raise to level 4 (p. 33, ex d):", "(5ab^3)^4", "625a^4b^{12}", ["20a^4b^{12}", "625a^4b^7", "125a^4b^{12}"], "5^4 = 625, b^(3·4) = b^12."),
        mc("u4_n3_q5", "Raise to level 5 (p. 33, ex g):", "(2p^3q)^5", "32p^{15}q^5", ["10p^{15}q^5", "32p^8q^5", "16p^{15}q^5"], "2^5 = 32, p^(3·5) = p^15, q^5."),
        mc("u4_n3_q6", "Cube (p. 33, ex k):", "(-2cd)^3", "-8c^3d^3", ["8c^3d^3", "-6c^3d^3", "-8cd^3"], "(-2)^3 = -8, c^3d^3."),
        fb("u4_n3_q7", "Find the degree of s (p. 33, ex l):", "(9rs^2)^2 = 81r^2s^{", "4", "}", ["2", "4", "6", "8"], "(s^2)^2 = s^4."),
        mc("u4_n3_q8", "Cube (p. 33, ex n):", "(-8x^2y^3)^3", "-512x^6y^9", ["512x^6y^9", "-24x^6y^9", "-512x^5y^6"], "(-8)^3 = -512, x^6y^9."),
        mc("u4_n3_q9", "Simplify (p. 32, ex 5a):", "(-0.2y)^3 \\cdot 50y^2", "-0.4y^5", ["0.4y^5", "-4y^5", "-0.04y^6"], "-0.008y^3 · 50y^2 = -0.4y^5."),
        mc("u4_n3_q10", "Simplify (p. 32, ex 5c):", "(-0.6x^3)^2 \\cdot (-5x^4)", "-1.8x^{10}", ["1.8x^{10}", "-3x^{10}", "-1.8x^{24}"], "0.36x^6 · (-5x^4) = -1.8x^10.")
      ]
    },
    {
      id: "4-4",
      title: "Birhad Terms & Standard Form",
      subtitle: "Stage 4 • Vocabulary",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u4_n4_q1", "Pair the common terms (p. 33):", [
          { en: "monomial", uz: "monomial" },
          { en: "degree of a term", uz: "degree of a term" },
          { en: "numerical factor", uz: "numerical multiplier" },
          { en: "literal factor", uz: "letter multiplier" }
        ], "Numerical factor — coefficient."),
        gl("u4_n4_q2", "Match the properties of Birhad (p. 33):", [
          { en: "standard form of a monomial", uz: "the default view of the entity" },
          { en: "like monomials", uz: "similar entities" },
          { en: "leading coefficient", uz: "prime factor" },
          { en: "power of variable", uz: "level of the variable" }
        ], "Like monomials are terms with the same degree and the same letter."),
        gl("u4_n4_q3", "Match the Birhad types (p. 33):", [
          { en: "simplest term", uz: "simplest term" },
          { en: "negative term", uz: "negative term" },
          { en: "positive term", uz: "positive term" },
          { en: "product form", uz: "multiplicative form" }
        ], "Product form is a multiplicative entry."),
        gl("u4_n4_q4", "Match the terms (p. 33):", [
          { en: "coefficient sign", uz: "coefficient sign" },
          { en: "algebraic term", uz: "algebraic term" },
          { en: "term with variables", uz: "variable term" },
          { en: "degree of monomial", uz: "unity level" }
        ], "An algebraic term is a term."),
        fb("u4_n4_q5", "The rule for multiplying units (p. 31):", "(ax^m)(bx^n) = (ab)x^{", "m+n", "}", ["m+n", "mn", "m-n", "2m"], "Numbers are multiplied, degrees are added."),
        mc("u4_n4_q6", "Put in standard form (p. 32, ex 7a):", "(2ab)^2 \\cdot (-3ab)^3", "-108a^5b^5", ["108a^5b^5", "-36a^5b^5", "-108a^6b^6"], "4a^2b^2 · (-27a^3b^3) = -108a^5b^5."),
        mc("u4_n4_q7", "Put into standard form (p. 33, ex w):", "(a^{n+2})^2 = ?", "a^{2n+4}", ["a^{n+4}", "a^{2n+2}", "a^{n^2+4}"], "2(n + 2) = 2n + 4."),
        mc("u4_n4_q8", "Bring to standard form (p. 33, ex z):", "(-3x^4y)^3 = ?", "-27x^{12}y^3", ["27x^{12}y^3", "-9x^{12}y^3", "-27x^7y^3"], "(-3)^3 = -27, (x^4)^3 = x^12."),
        fb("u4_n4_q9", "Level sum (p. 33, ex x):", "(c^{3n})^3 = c^{", "9n", "}", ["9n", "6n", "3n", "27n"], "3n · 3 = 9n."),
        mc("u4_n4_q10", "Simplify (p. 31, ex 2i):", "-8p^2q \\cdot 0.25pq^3", "-2p^3q^4", ["2p^3q^4", "-4p^3q^4", "-2p^2q^3"], "-8 · 0.25 = -2, p^3q^4.")
      ]
    },
    {
      id: "4-5",
      title: "Decimals & SAT Practice",
      subtitle: "Phase 5 • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u4_n5_q1", "SAT Practice (p. 33, ex 2): Simplify:", "\\frac{(2a^3b^{-2})^2}{8a^4b^{-1}}", "\\frac{a^2}{2b^3}", ["\\frac{2a^2}{b^3}", "\\frac{a^2b^3}{2}", "\\frac{a^{10}}{2b^5}"], "4a^6b^(-4) / (8a^4b^(-1)) = a^2 / (2b^3)."),
        mc("u4_n5_q2", "SAT Practice (p. 34, ex 5): Simplify:", "\\frac{12x^3y}{(3x^{-1}y)^2}", "\\frac{4x^5}{3y}", ["\\frac{4x}{3y}", "\\frac{4x^5y}{3}", "\\frac{3x^5}{4y}"], "12x^3y / (9x^(-2)y^2) = 4x^5 / (3y)."),
        fb("u4_n5_q3", "Determine the degree indicator (p. 34, ex 8):", "(x^4)^3 \\cdot x^5 = x^{", "17", "}", ["12", "15", "17", "20"], "x^12 · x^5 = x^17."),
        mc("u4_n5_q4", "SAT Practice (p. 34, ex 11): Simplify the fraction:", "\\frac{(9x^2y^3)^2}{3xy^4}", "27x^3y^2", ["27x^3y^6", "81x^3y^2", "27x^4y^2"], "81x^4y^6 / (3xy^4) = 27x^3y^2."),
        mc("u4_n5_q5", "SAT Practice (p. 34, ex 3): Find k for x > 0:", "(x^k)^2 \\cdot (x^5)^3 = x^{21} \\implies k = ?", "3", ["2", "4", "5"], "2k + 15 = 21 => k = 3."),
        mc("u4_n5_q6", "SAT Practice (p. 34, ex 4): Multiply:", "(mn^{-3})^{-2} \\cdot (mn^2)^3", "mn^{12}", ["m^{-1}n^{12}", "m^{-1}n^6", "m^5n^6"], "m^(-2)n^6 · m^3n^6 = mn^12."),
        mc("u4_n5_q7", "SAT Practice (p. 34, ex 6): Simplify for x > 0:", "(x^7 \\cdot x^3)^{1/2}", "x^5", ["x^2", "x^{10}", "x^{21}"], "(x^10)^(1/2) = x^5."),
        mc("u4_n5_q8", "SAT Practice (p. 34, ex 16): If x > 0, find the value of the cube of x:", "x^4 = 81,\\; x > 0 \\implies x^3 = ?", "27", ["9", "81", "243"], "x = 3 => 3^3 = 27."),
        mc("u4_n5_q9", "SAT Practice (p. 34, ex 9): Find the values ​​of t and s:", "a^2b^{-1} \\cdot a^{-5}b^3 = a^tb^s", "t = -3,\\; s = 2", ["t = 3,\\; s = 2", "t = -7,\\; s = 2", "t = -3,\\; s = -2"], "2 + (-5) = -3, -1 + 3 = 2."),
        mc("u4_n5_q10", "SAT Practice (p. 34, ex 7): if x > 0 and x ≠ 1, then a = ?", "\\frac{x^{a-6}}{x^2} = x^{11} \\implies a = ?", "19", ["15", "17", "13"], "a - 6 - 2 = 11 => a = 19.")
      ]
    },
    {
      id: "4-6",
      title: "Unit 4 Final Test",
      subtitle: "Step 6 • Testing",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u4_n6_q1", "Book problem (p. 32, ex 6): There are 80x⁵ ice cubes in the lake. If (0.4x³)² melts every day, how many days will it last?", "\\frac{80x^5}{(0.4x^3)^2} = ?", "\\frac{500}{x}", ["500x", "\\frac{200}{x}", "320x"], "(0.4x^3)^2 = 0.16x^6 => 80x^5 / 0.16x^6 = 500/x."),
        mc("u4_n6_q2", "Complex multiplication (p. 32, ex 5f):", "(-0.4x^5y^6)^3 \\cdot (-1000x^5y^{10})", "64x^{20}y^{28}", ["-64x^{20}y^{28}", "64x^{15}y^{28}", "40x^{20}y^{28}"], "(-0.4)^3 = -0.064; -0.064 · (-1000) = 64. x^(15+5)=x^20, y^(18+10)=y^28."),
        mc("u4_n6_q3", "Simplify (p. 32, ex 7b):", "(-0.2xy)^3 \\cdot (-5xy)^2", "-0.2x^5y^5", ["0.2x^5y^5", "-2x^5y^5", "-0.04x^5y^5"], "-0.008x^3y^3 · 25x^2y^2 = -0.2x^5y^5."),
        mc("u4_n6_q4", "Simplify (p. 32, ex 7c):", "-(3xy)^2 \\cdot (-3x)^3", "243x^5y^2", ["-243x^5y^2", "81x^5y^2", "-81x^5y^2"], "-(9x^2y^2) · (-27x^3) = +243x^5y^2."),
        mc("u4_n6_q5", "Simplify (p. 32, ex 7d):", "(-0.5ac^2)^2 \\cdot (-2a^2c)^4", "4a^{10}c^8", ["-4a^{10}c^8", "2a^{10}c^8", "4a^8c^8"], "0.25a^2c^4 · 16a^8c^4 = 4a^10c^8."),
        mc("u4_n6_q6", "SAT Practice (p. 34, ex 18): Find t for x > 0:", "\\frac{x^{2t} \\cdot x^5}{x^3} = x^{17} \\implies t = ?", "7.5", ["6", "7", "8"], "2t + 5 - 3 = 17 => 2t = 15 => t = 7.5."),
        mc("u4_n6_q7", "Multiply (p. 33, ex 10g):", "12p^2q^3 \\cdot (0.1pq^2)^3", "0.012p^5q^9", ["0.12p^5q^9", "1.2p^5q^9", "0.012p^3q^6"], "12p^2q^3 · 0.001p^3q^6 = 0.012p^5q^9."),
        mc("u4_n6_q8", "Simplify (p. 33, ex 10f):", "-0.5x^3y^2 \\cdot (0.2xy^3)^2", "-0.02x^5y^8", ["0.02x^5y^8", "-0.2x^5y^8", "-0.02x^4y^6"], "-0.5x^3y^2 · 0.04x^2y^6 = -0.02x^5y^8."),
        mc("u4_n6_q9", "Simplify division (p. 34):", "\\frac{36m^5n^4}{-9m^2n}", "-4m^3n^3", ["4m^3n^3", "-4m^7n^5", "-27m^3n^3"], "36/(-9) = -4, m^(5-2)=m^3, n^(4-1)=n^3."),
        mc("u4_n6_q10", "Simplify (p. 32, ex 7e):", "(-3mn^2)^4 \\cdot (-mn)^3", "-81m^7n^{11}", ["81m^7n^{11}", "-27m^7n^{11}", "-81m^7n^9"], "81m^4n^8 · (-m^3n^3) = -81m^7n^11.")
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
  titleUz: "Adding and Subtracting Polynomials",
  desc: "Summing like terms, adding polynomials in standard form, subtracting, and equations (Book pages 35–38)",
  color: "green",
  bannerBg: "bg-gradient-to-r from-[#2563eb] to-[#1e40af]",
  lessons: [
    {
      id: "5-1",
      title: "Summing polynomials and like terms",
      subtitle: "Stage 1",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u5_n1_q1", "SAT Practice (p. 37, ex 1): Add similar terms:", "7x + 5x - 3xy + 9xy", "12x + 6xy", ["12x + 12xy", "2x + 6xy", "12x + xy"], "7x + 5x = 12x va -3xy + 9xy = +6xy."),
        mc("u5_n1_q2", "SAT Practice (p. 37, ex 2): Simplify:", "4a^2 + 3a - 2a^2 - 5a", "2a^2 - 2a", ["6a^2 - 2a", "2a^2 + 2a", "-2a"], "(4a^2 - 2a^2) + (3a - 5a) = 2a^2 - 2a."),
        mc("u5_n1_q3", "SAT Practice (p. 37, ex 3): Simplify:", "6x^2 - 4x + 3x^2 + 7x", "9x^2 + 3x", ["3x^2 + 3x", "9x^2 - 3x", "6x^2 + 3x"], "9x^2 + 3x."),
        mc("u5_n1_q4", "SAT Practice (p. 37, ex 5): Simplify:", "5a^2 - 3a + 2a^2 + 7a", "7a^2 + 4a", ["3a^2 + 4a", "7a^2 - 4a", "5a^2 + 4a"], "7a^2 + 4a."),
        mc("u5_n1_q5", "SAT Practice (p. 37, ex 9): Simplify:", "7x^3 - 5x^2 + 2x^3 + 3x^2", "9x^3 - 2x^2", ["5x^3 - 2x^2", "9x^3 + 2x^2", "5x^3 + 2x^2"], "9x^3 - 2x^2."),
        mc("u5_n1_q6", "Summarize similar terms (p. 36, ex 1d):", "5x^2 - 3x^2 + 6x - 4x + 7", "2x^2 + 2x + 7", ["8x^2 + 2x + 7", "2x^2 + 10x + 7", "2x^2 - 2x + 7"], "(5-3)x^2 + (6-4)x + 7 = 2x^2 + 2x + 7."),
        mc("u5_n1_q7", "Collapse (p. 36, ex 1e):", "4a^3 + 2a^2 - a^3 + 5a^2 - a", "3a^3 + 7a^2 - a", ["5a^3 + 7a^2 - a", "3a^3 + 3a^2 - a", "3a^3 + 7a^2 + a"], "3a^3 + 7a^2 - a."),
        mc("u5_n1_q8", "Simplify (p. 36, ex 1g):", "6a^2b - 3ab^2 + 2a^2b - 5ab^2 + 4", "8a^2b - 8ab^2 + 4", ["8a^2b + 2ab^2 + 4", "4a^2b - 8ab^2 + 4", "4"], "8a^2b - 8ab^2 + 4."),
        mc("u5_n1_q9", "SAT Practice (p. 37, ex 10):", "4ab - 3a^2 + 6ab - 2a^2", "10ab - 5a^2", ["2ab - 5a^2", "10ab + 5a^2", "2ab + 5a^2"], "10ab - 5a^2."),
        mc("u5_n1_q10", "SAT Practice (p. 38, ex 19):", "6x^3y - 2x^2y^2 + 4x^3y + 3x^2y^2 - 5x^3y", "5x^3y + x^2y^2", ["5x^3y - x^2y^2", "5x^3y + 5x^2y^2", "5x^3y - 5x^2y^2"], "(6+4-5)x^3y + (-2+3)x^2y^2 = 5x^3y + x^2y^2.")
      ]
    },
    {
      id: "5-2",
      title: "Adding polynomials and standard form",
      subtitle: "Stage 2",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        fb("u5_n2_q1", "Put a sign in the sum of polynomials (p. 35):", "(3x^3 + 2x^2) + (x^3 - 4x^2) = 4x^3 ", "-", " 2x^2", ["+", "-", "\\times", "\\div"], "2x^2 - 4x^2 = -2x^2."),
        fb("u5_n2_q2", "Put in standard form (p. 36, ex 3a):", "(1 + 3a) + (a^2 - 2a) = a^2 + ", "a", " + 1", ["a", "5a", "-a", "3a"], "In descending order of rank: a^2 + a + 1."),
        fb("u5_n2_q3", "Sum with decimal coefficients (p. 36, ex 4b):", "(-0.8b^2 + 7.4b) + (5.6b - 0.2b^2) = ", "-b^2", " + 13b", ["-b^2", "b^2", "-0.6b^2", "-b"], "-0.8b^2 - 0.2b^2 = -b^2."),
        mc("u5_n2_q4", "Do the addition (p. 36, ex 5e):", "9a^2b + (-4a^2b + 3b^2) + (2a^2b - 6b^2 + 1)", "7a^2b - 3b^2 + 1", ["7a^2b + 3b^2 + 1", "15a^2b - 3b^2 + 1", "7a^2b - 9b^2 + 1"], "(9 - 4 + 2)a^2b + (3 - 6)b^2 + 1 = 7a^2b - 3b^2 + 1."),
        fb("u5_n2_q5", "Complete the sum of polynomials (p. 35):", "(3x^2 - 5x + 1) + (2x^2 + 5x - 4) = 5x^2 ", "-", " 3", ["+", "-", "\\times", "="], "-5x + 5x = 0, 1 - 4 = -3."),
        mc("u5_n2_q6", "Write in standard form (p. 36, ex 4c):", "8x^2 + (4.5 - x^2) - (5.4x^2 - 1)", "1.6x^2 + 5.5", ["1.6x^2 + 3.5", "3.6x^2 + 5.5", "12.4x^2 + 5.5"], "(8 - 1 - 5.4)x^2 + (4.5 + 1) = 1.6x^2 + 5.5."),
        mc("u5_n2_q7", "Put in standard form (p. 36, ex 4d):", "(7.3y - y^2 + 4) + 0.5y^2 - (8.7y - 2.4y^2)", "1.9y^2 - 1.4y + 4", ["-2.9y^2 - 1.4y + 4", "1.9y^2 + 16y + 4", "2.9y^2 - 1.4y + 4"], "(-1 + 0.5 + 2.4)y^2 + (7.3 - 8.7)y + 4 = 1.9y^2 - 1.4y + 4."),
        mc("u5_n2_q8", "Add (p. 35 example):", "(3x^3 + 2x^2 - 5x + 4) + (x^3 - 4x^2 + 3x - 7)", "4x^3 - 2x^2 - 2x - 3", ["4x^3 + 6x^2 - 2x - 3", "2x^3 - 2x^2 - 2x - 3", "4x^3 - 2x^2 + 8x - 3"], "(3+1)x^3 + (2-4)x^2 + (-5+3)x + (4-7) = 4x^3 - 2x^2 - 2x - 3."),
        mc("u5_n2_q9", "Simplify (p. 36, ex 5a):", "(a^2 - 0.6a + 1.5) + (0.9a^2 - 1.4a) - (1.8a^2 - 2a)", "0.1a^2 + 1.5", ["-0.1a^2 + 1.5", "0.1a^2 - 4a + 1.5", "3.7a^2 + 1.5"], "(1 + 0.9 - 1.8)a^2 + (-0.6 - 1.4 + 2)a + 1.5 = 0.1a^2 + 1.5."),
        mc("u5_n2_q10", "Simplify (p. 37, ex 7):", "(3a^2 + 5a - 2) + (2a^2 - 3a + 4)", "5a^2 + 2a + 2", ["a^2 + 2a + 2", "5a^2 - 2a + 2", "5a^2 + 8a + 2"], "5a^2 + 2a + 2.")
      ]
    },
    {
      id: "5-3",
      title: "Subtraction of polynomials",
      subtitle: "Stage 3",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u5_n3_q1", "SAT Practice (p. 37, ex 4): Subtract:", "(2x^2 + 3x) - (x^2 - 5x)", "x^2 + 8x", ["3x^2 - 2x", "x^2 - 2x", "3x^2 + 8x"], "2x^2 + 3x - x^2 + 5x = x^2 + 8x."),
        fb("u5_n3_q2", "Find the coefficient in the difference (p. 35):", "(5x^3 - 3x^2) - (2x^3 + x^2) = 3x^3 - ", "4", "x^2", ["2", "3", "4", "6"], "-3x^2 - x^2 = -4x^2."),
        mc("u5_n3_q3", "SAT Practice (p. 37, ex 8):", "(x^2 - 3x + 4) - (2x^2 - x - 1)", "-x^2 - 2x + 5", ["x^2 - 2x + 5", "-x^2 + 2x + 5", "x^2 + 2x + 5"], "-x^2 - 2x + 5."),
        mc("u5_n3_q4", "Write the difference (p. 36, ex 3c):", "(b^2 - b + 7) - (6b^2 + b + 8)", "-5b^2 - 2b - 1", ["-5b^2 - 1", "7b^2 - 2b - 1", "-5b^2 + 2b - 1"], "-5b^2 - 2b - 1."),
        mc("u5_n3_q5", "Calculate the difference (p. 36, ex 3d):", "(8n^3 - 3n^2) - (7 + 8n^3 - 2n^2)", "-n^2 - 7", ["-5n^2 - 7", "-n^2 + 7", "16n^3 - n^2 - 7"], "8n^3 - 8n^3 = 0; -3n^2 + 2n^2 = -n^2; -7."),
        mc("u5_n3_q6", "SAT Practice (p. 37, ex 11):", "(3x^2 - 2x + 5) - (5x^2 - 7x + 3) + (2x^2 - x)", "4x + 2", ["4x - 2", "10x^2 + 4x + 2", "-4x + 2"], "(3-5+2)x^2 + (-2+7-1)x + (5-3) = 4x + 2."),
        fb("u5_n3_q7", "Simplify (p. 36, ex 5f):", "(xy + x^2 + y^2) - (x^2 + y^2 - 3xy) - 2xy = ", "2xy", "", ["2xy", "0", "-2xy", "4xy"], "x^2 and y^2 are reduced, xy + 3xy - 2xy = 2xy."),
        mc("u5_n3_q8", "SAT Practice (p. 38, ex 13):", "(2x^3 + x^2 - 3) - (x^3 - 4x^2 + 2) + (3x^3 - x^2 + 1)", "4x^3 + 4x^2 - 4", ["6x^3 - 2x^2 - 4", "4x^3 - 4x^2 - 4", "6x^3 + 4x^2 - 4"], "4x^3 + 4x^2 - 4."),
        mc("u5_n3_q9", "SAT Practice (p. 38, ex 16):", "3x^4 - 2x^3 + 5x^2 - (x^4 - 4x^3 + 2x^2) + (2x^4 - x^2)", "4x^4 + 2x^3 + 2x^2", ["6x^4 + 2x^3 + 4x^2", "4x^4 - 2x^3 + 2x^2", "6x^4 - 2x^3 + 4x^2"], "(3-1+2)x^4 + (-2+4)x^3 + (5-2-1)x^2 = 4x^4 + 2x^3 + 2x^2."),
        mc("u5_n3_q10", "SAT Practice (p. 38, ex 18):", "(x^2 + y^2) - (2xy + x^2 + y^2) + (3xy - x^2)", "xy - x^2", ["0", "-2xy", "x^2"], "x^2+y^2 - 2xy - x^2 - y^2 + 3xy - x^2 = xy - x^2.")
      ]
    },
    {
      id: "5-4",
      title: "Polynomials & Finding Value",
      subtitle: "Stage 4 • Vocabulary",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u5_n4_q1", "Pair polynomial terms (p. 37):", [
          { en: "polynomial", uz: "polynomial" },
          { en: "leading term", uz: "leading term" },
          { en: "polynomial sum", uz: "sum of polynomials" },
          { en: "reorder terms", uz: "rearrange the terms" }
        ], "Leading term is the highest term."),
        gl("u5_n4_q2", "Match the verbs with their translation (p. 37):", [
          { en: "subtract polynomials", uz: "Subtract polynomials" },
          { en: "reduce expression", uz: "shorten the expression" },
          { en: "standard form", uz: "standard view" },
          { en: "trinomial", uz: "trinomial" }
        ], "A trinomial is a polynomial with 3 terms."),
        gl("u5_n4_q3", "Match the concepts (p. 35–37):", [
          { en: "degree of polynomial", uz: "polynomial level" },
          { en: "descending order", uz: "descending order" },
          { en: "opposite polynomial", uz: "opposite polynomial" },
          { en: "collect like terms", uz: "sum similar terms" }
        ], "Descending order is sorting from the highest level."),
        mc("u5_n4_q4", "First simplify, then find the value at a = -3 (p. 36, ex 2c):", "6a^3 - a^3 + 4a^3 + a^4 - 8a^3", "54", ["108", "-54", "27"], "a^4 + a^3 = (-3)^4 + (-3)^3 = 81 - 27 = 54."),
        mc("u5_n4_q5", "First simplify, then find the value at x = -10 (p. 36, ex 2a):", "5x^6 - 3x^2 + 7 - 2x^6 - 3x^6 + 4x^2", "107", ["-93", "93", "1007"], "x^6 reduces to: x^2 + 7 => (-10)^2 + 7 = 107."),
        mc("u5_n4_q6", "Simplify (p. 36, ex 2b):", "4a^2b - ab^2 - 3a^2b + ab^2 - ab + 6", "a^2b - ab + 6", ["a^2b - 2ab^2 - ab + 6", "7a^2b - ab + 6", "a^2b + ab + 6"], "a^2b - ab + 6."),
        mc("u5_n4_q7", "Find the value if a = -3, b = 2 (p. 36, ex 2b continued):", "a^2b - ab + 6", "30", ["18", "24", "12"], "(-3)^2·(2) - (-3)(2) + 6 = 18 + 6 + 6 = 30."),
        mc("u5_n4_q8", "Find the value at x = -2, y = -1 (p. 36, ex 2d simplified):", "2x^2y^2 - x^2y + y", "11", ["5", "3", "13"], "2(4)(1) - (4)(-1) + (-1) = 8 + 4 - 1 = 11."),
        fb("u5_n4_q9", "Find the degree of the polynomial:", "\\text{deg}(4x^5 - 2x^3y^4 + 9) = ", "7", "", ["5", "7", "12", "4"], "The degree of the second term 3 + 4 = 7 is the largest."),
        mc("u5_n4_q10", "Simplify (p. 36, ex 4a):", "5.2a - (4.5a + 4.8a^2)", "-4.8a^2 + 0.7a", ["4.8a^2 + 0.7a", "-4.8a^2 + 9.7a", "-4.1a^2"], "-4.8a^2 + 0.7a.")
      ]
    },
    {
      id: "5-5",
      title: "Polynomial Equations & SAT Sprint",
      subtitle: "Phase 5 • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u5_n5_q1", "SAT Practice (p. 38, ex 21): Solve the equation:", "(18 + 4x) + (7x - 29) = 33", "x = 4", ["x = 2", "x = 5", "x = 6"], "11x - 11 = 33 => x = 4."),
        mc("u5_n5_q2", "SAT Practice (p. 38, ex 22): Solve the equation:", "(25 + 3x) - (2x - 9) = 41", "x = 7", ["x = 5", "x = 6", "x = 8"], "x + 34 = 41 => x = 7."),
        mc("u5_n5_q3", "Solve the equation (p. 36, ex 6a):", "(23 + 3x) + (8x - 41) = 15", "x = 3", ["x = 2", "x = 5", "x = -3"], "11x - 18 = 15 => 11x = 33 => x = 3."),
        mc("u5_n5_q4", "Solve the equation (p. 36, ex 6b):", "(19 + 2x) - (5x - 11) = 25", "x = \\frac{5}{3}", ["x = 5", "x = -\\frac{5}{3}", "x = 3"], "30 - 3x = 25 => 3x = 5 => x = 5/3."),
        mc("u5_n5_q5", "Solve the equation (p. 36, ex 6c):", "(3.2y - 1.8) - (5.2y + 3.4) = -5.8", "y = 0.3", ["y = 3", "y = -0.3", "y = 0.6"], "-2y - 5.2 = -5.8 => -2y = -0.6 => y = 0.3."),
        mc("u5_n5_q6", "Solve the equation (p. 36, ex 6d):", "1 - (0.5x - 15.8) = 12.8 - 0.7x", "x = -20", ["x = 20", "x = -4", "x = 15"], "16.8 - 0.5x = 12.8 - 0.7x => 0.2x = -4 => x = -20."),
        mc("u5_n5_q7", "SAT Practice (p. 39, ex 29):", "-7x + (5 + 2x) = 15 - x", "x = -2.5", ["x = -2", "x = -3.5", "x = -2.4"], "-5x + 5 = 15 - x => -4x = 10 => x = -2.5."),
        mc("u5_n5_q8", "SAT Practice (p. 39, ex 30):", "1.4x - 3 - (2.6x + 4) = 1.8x - 5", "x = -\\frac{2}{3}", ["x = -1", "x = \\frac{2}{3}", "x = -1.5"], "-1.2x - 7 = 1.8x - 5 => -3x = 2 => x = -2/3."),
        mc("u5_n5_q9", "SAT Practice (p. 38, ex 27):", "9y - 4 - (6 - 3y) = 8", "y = 1.5", ["y = 2", "y = 3", "y = 0.5"], "12y - 10 = 8 => 12y = 18 => y = 1.5."),
        mc("u5_n5_q10", "SAT Practice (p. 38, ex 28):", "0.8y - 2 - (1.2y + 3) = y - 7", "y = \\frac{10}{7}", ["y = 2", "y = 1", "y = \\frac{7}{10}"], "-0.4y - 5 = y - 7 => 1.4y = 2 => y = 2 / 1.4 = 10/7.")
      ]
    },
    {
      id: "5-6",
      title: "Unit 5 Final Test",
      subtitle: "Step 6 • Testing",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u5_n6_q1", "SAT Practice (p. 38, ex 14):", "7x^2y - 5xy^2 + 3x^2y - 2xy^2 - 4x^2y", "6x^2y - 7xy^2", ["6x^2y - 3xy^2", "10x^2y - 7xy^2", "6x^2y + 7xy^2"], "(7+3-4)x^2y + (-5-2)xy^2 = 6x^2y - 7xy^2."),
        mc("u5_n6_q2", "SAT Practice (p. 38, ex 17):", "(4a^2b - 3ab^2 + 2) - (2a^2b - 5ab^2 + 1) + (a^2b + ab^2)", "3a^2b + 3ab^2 + 1", ["3a^2b - 3ab^2 + 1", "7a^2b + 3ab^2 + 1", "3a^2b + 3ab^2 + 3"], "(4-2+1)a^2b + (-3+5+1)ab^2 + (2-1) = 3a^2b + 3ab^2 + 1."),
        mc("u5_n6_q3", "SAT Practice (p. 38, ex 20): Simplify:", "(2x^2 - 3x + 1) - (x^2 - 5x + 2) - (x^2 + 2x - 3)", "2", ["0", "2x", "-2x"], "x^2: 2-1-1=0; x: -3+5-2=0; free term: 1-2+3 = 2!"),
        mc("u5_n6_q4", "SAT Practice (p. 38, ex 24): Find y or x:", "2 - (0.4x - 12.6) = 10.8 - 0.6x", "x = -19", ["x = 19", "x = -2", "x = -1.9"], "14.6 - 0.4x = 10.8 - 0.6x => 0.2x = -3.8 => x = -19."),
        mc("u5_n6_q5", "SAT Practice (p. 38, ex 26):", "3.6y + 1.2 = 5.4y - (0.9y + 0.6) + 0.9", "y = 1", ["y = 2.5", "y = 3", "y = 3.5"], "3.6y + 1.2 = 4.5y + 0.3 => 0.9y = 0.9 => y = 1."),
        mc("u5_n6_q6", "SAT Practice (p. 38, ex 25):", "5.4 - 1.2y + (3.8y - 1.4) = 2.1y + 0.8", "y = -6.4", ["y = 6.4", "y = -3.2", "y = 3.2"], "4 + 2.6y = 2.1y + 0.8 => 0.5y = -3.2 => y = -6.4."),
        mc("u5_n6_q7", "Find the unknown polynomial P (p. 36):", "P + (x^2 - 3x) = 4x^2 + 2x - 5 \\implies P = ?", "3x^2 + 5x - 5", ["3x^2 - x - 5", "5x^2 - x - 5", "3x^2 + 5x + 5"], "4x^2 - x^2 = 3x^2; 2x - (-3x) = 5x; -5."),
        mc("u5_n6_q8", "Solve the equation (p. 36, ex 6e):", "3.8 - 1.5y + (4.5y - 0.8) = 2.4y + 3", "y = 0", ["y = 1", "y = 3", "\\text{No solution}"], "3 + 3y = 2.4y + 3 => 0.6y = 0 => y = 0."),
        mc("u5_n6_q9", "Solve the equation (p. 36, ex 6f):", "4.2y + 0.8 = 6.2y - (1.1y + 0.8) + 1.2", "y = \\frac{4}{9}", ["y = \\frac{9}{4}", "y = 0.4", "y = 2"], "4.2y + 0.8 = 5.1y + 0.4 => 0.9y = 0.4 => y = 4/9."),
        mc("u5_n6_q10", "Simplify (p. 36, ex 5c):", "7xy - 3x^2 - (4xy + 5x^2 + 2) - (xy - 3x^2 - 2)", "2xy - 5x^2", ["2xy - 11x^2", "10xy - 5x^2", "2xy - 5x^2 - 4"], "xy: 7-4-1 = 2xy; x^2: -3-5+3 = -5x^2; -2+2 = 0.")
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
  titleUz: "Multiplication of polynomials",
  desc: "Dividing monomials by polynomials, negative signs, and multiplying polynomials by polynomials (Book pages 39–52)",
  color: "blue",
  bannerBg: "bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]",
  lessons: [
    {
      id: "6-1",
      title: "Multiplying a unit by a multiple",
      subtitle: "Stage 1",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u6_n1_q1", "SAT Practice (p. 41, ex 1): Open the bracket:", "3x(2x^2 - 5x + 4)", "6x^3 - 15x^2 + 12x", ["6x^3 - 15x + 12x", "6x^3 - 5x^2 + 12x", "6x^3 - 15x^2 + 4x"], "We multiply 3x by each term."),
        fb("u6_n1_q2", "Put the sign correctly (p. 39):", "3(2x^3 - 4x^2 + 5x) = 6x^3 ", "-", " 12x^2 + 15x", ["+", "-", "\\times", "\\div"], "3 · (-4x^2) = -12x^2."),
        mc("u6_n1_q3", "SAT Practice (p. 41, ex 3): Do the multiplication:", "5y(3y^2 - 2y + 7)", "15y^3 - 10y^2 + 35y", ["15y^3 - 10y + 35y", "15y^3 - 2y^2 + 35y", "15y^2 - 10y^2 + 35y"], "15y^3 - 10y^2 + 35y."),
        mc("u6_n1_q4", "SAT Practice (p. 42, ex 5): Do the multiplication:", "6m(m^2 - 4m + 2)", "6m^3 - 24m^2 + 12m", ["6m^3 - 4m^2 + 12m", "6m^3 - 24m + 12m", "12m^3 - 24m^2 + 12m"], "6m^3 - 24m^2 + 12m."),
        fb("u6_n1_q5", "Find the omitted term (p. 42, ex 7):", "2x^2(3x - 4) = 6x^3 - ", "8x^2", "", ["8x^2", "8x", "4x^2", "6x^2"], "2x^2 · 4 = 8x^2."),
        mc("u6_n1_q6", "SAT Practice (p. 42, ex 9):", "4a^2(3a - 5)", "12a^3 - 20a^2", ["12a^2 - 20a^2", "12a^3 - 5a^2", "12a^3 - 20a"], "12a^3 - 20a^2."),
        mc("u6_n1_q7", "SAT Practice (p. 42, ex 10):", "7x(2x^2 - x + 3)", "14x^3 - 7x^2 + 21x", ["14x^3 - x^2 + 21x", "9x^3 - 7x^2 + 10x", "14x^3 - 7x + 21"], "14x^3 - 7x^2 + 21x."),
        mc("u6_n1_q8", "SAT Practice (p. 42, ex 13):", "3m^2(2m - 7)", "6m^3 - 21m^2", ["6m^2 - 21m^2", "6m^3 - 7m^2", "6m^3 - 21m"], "6m^3 - 21m^2."),
        mc("u6_n1_q9", "SAT Practice (p. 42, ex 15):", "9x(x^2 - 2x + 5)", "9x^3 - 18x^2 + 45x", ["9x^3 - 2x^2 + 45x", "9x^3 - 18x + 45x", "18x^3 - 18x^2 + 45x"], "9x^3 - 18x^2 + 45x."),
        mc("u6_n1_q10", "Multiply (p. 39, ex 1a):", "2x(x^2 - 7x - 3)", "2x^3 - 14x^2 - 6x", ["2x^3 - 7x^2 - 3", "2x^3 + 14x^2 - 6x", "2x^2 - 14x - 6"], "2x · x^2 - 2x · 7x - 2x · 3 = 2x^3 - 14x^2 - 6x.")
      ]
    },
    {
      id: "6-2",
      title: "Opening negative brackets and parentheses",
      subtitle: "Stage 2",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u6_n2_q1", "SAT Practice (p. 41, ex 2): Open the bracket:", "-2a(4a^2 - 3a + 5)", "-8a^3 + 6a^2 - 10a", ["-8a^3 - 6a^2 + 10a", "8a^3 - 6a^2 + 10a", "-8a^3 + 6a - 10a"], "A negative multiplier reverses all signs."),
        mc("u6_n2_q2", "SAT Practice (p. 41, ex 4):", "-4x(2x^2 + 3x - 1)", "-8x^3 - 12x^2 + 4x", ["-8x^3 + 12x^2 + 4x", "8x^3 - 12x^2 + 4x", "-8x^3 - 12x + 4x"], "-8x^3 - 12x^2 + 4x."),
        mc("u6_n2_q3", "SAT Practice (p. 42, ex 6):", "-3b(5b^2 - 2b + 4)", "-15b^3 + 6b^2 - 12b", ["-15b^3 - 6b^2 + 12b", "15b^3 + 6b^2 - 12b", "-15b^3 + 6b - 12b"], "-15b^3 + 6b^2 - 12b."),
        fb("u6_n2_q4", "Fill in the blank (p. 42, ex 8):", "-5y^2(2y + 3) = -10y^3 - ", "15y^2", "", ["15y^2", "15y", "3y^2", "8y^2"], "-5y^2 · 3 = -15y^2."),
        mc("u6_n2_q5", "SAT Practice (p. 42, ex 14):", "-4y(5y^2 + y - 2)", "-20y^3 - 4y^2 + 8y", ["-20y^3 + 4y^2 + 8y", "20y^3 - 4y^2 + 8y", "-20y^3 - 4y^2 - 8y"], "-20y^3 - 4y^2 + 8y."),
        mc("u6_n2_q6", "SAT Practice (p. 42, ex 16):", "-2b(7b^2 - 4b + 1)", "-14b^3 + 8b^2 - 2b", ["-14b^3 - 8b^2 - 2b", "14b^3 + 8b^2 - 2b", "-14b^3 + 8b - 2b"], "-14b^3 + 8b^2 - 2b."),
        mc("u6_n2_q7", "SAT Practice (p. 43, ex 21):", "-5x^2(2x^2 - 3x + 4)", "-10x^4 + 15x^3 - 20x^2", ["-10x^4 - 15x^3 - 20x^2", "10x^4 + 15x^3 - 20x^2", "-10x^4 + 15x^2 - 20x"], "-10x^4 + 15x^3 - 20x^2."),
        mc("u6_n2_q8", "Multiplication with decimal coefficients (p. 39, ex 1c):", "-0.5x^2(-2x^2 - 3x + 4)", "x^4 + 1.5x^3 - 2x^2", ["-x^4 + 1.5x^3 - 2x^2", "x^4 - 1.5x^3 + 2x^2", "x^4 + 3x^3 - 2x^2"], "(-0.5)(-2)=1, (-0.5)(-3)=+1.5, (-0.5)(4)=-2."),
        mc("u6_n2_q9", "Multiply (p. 40, ex 3a):", "-3x^2(-x^3 + x - 5)", "3x^5 - 3x^3 + 15x^2", ["-3x^5 - 3x^3 + 15x^2", "3x^5 + 3x^3 - 15x^2", "3x^6 - 3x^3 + 15x^2"], "3x^5 - 3x^3 + 15x^2."),
        mc("u6_n2_q10", "Simplify (p. 40, ex 5a):", "14b + 1 - 6(2 - 11b)", "80b - 11", ["-52b - 11", "80b + 13", "80b - 12"], "14b + 1 - 12 + 66b = 80b - 11.")
      ]
    },
    {
      id: "6-3",
      title: "Multiplying a Polynomial by a Polynomial (FOIL)",
      subtitle: "Stage 3",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u6_n3_q1", "Multiply the two binomials:", "(x + 3)(x + 5)", "x^2 + 8x + 15", ["x^2 + 15x + 8", "x^2 + 8x + 8", "x^2 + 2x + 15"], "x^2 + 5x + 3x + 15 = x^2 + 8x + 15."),
        fb("u6_n3_q2", "Complete the FOIL rule (p. 49):", "(a + b)(c + d) = ac + ad + ", "bc", " + bd", ["bc", "ab", "cd", "bd"], "ac + ad + bc + bd."),
        mc("u6_n3_q3", "Write in threes (p. 50, ex 9a):", "(x - 2)(5 + x)", "x^2 + 3x - 10", ["x^2 - 3x - 10", "x^2 + 7x - 10", "x^2 + 3x + 10"], "x^2 + 5x - 2x - 10 = x^2 + 3x - 10."),
        mc("u6_n3_q4", "Open the multiplication (p. 50, ex 9d):", "(5c + 2)(2c - 1)", "10c^2 - c - 2", ["10c^2 + c - 2", "10c^2 - 9c - 2", "10c^2 - c + 2"], "10c^2 - 5c + 4c - 2 = 10c^2 - c - 2."),
        mc("u6_n3_q5", "Write in standard form (p. 50, ex 9f):", "(3n - 2)(1 - 4n)", "-12n^2 + 11n - 2", ["-12n^2 - 5n - 2", "12n^2 + 11n - 2", "-12n^2 + 5n - 2"], "3n - 12n^2 - 2 + 8n = -12n^2 + 11n - 2."),
        mc("u6_n3_q6", "Multiply (p. 50, ex 9c):", "(10 - z)(z - 4)", "-z^2 + 14z - 40", ["z^2 - 14z - 40", "-z^2 + 6z - 40", "-z^2 - 14z + 40"], "10z - 40 - z^2 + 4z = -z^2 + 14z - 40."),
        mc("u6_n3_q7", "Multiply (p. 50, ex 9e):", "(3a + 4)(8 - a)", "-3a^2 + 20a + 32", ["-3a^2 + 28a + 32", "3a^2 - 20a + 32", "-3a^2 - 20a + 32"], "24a - 3a^2 + 32 - 4a = -3a^2 + 20a + 32."),
        mc("u6_n3_q8", "SAT Practice (p. 51, ex 1): Which expression is as strong as the one given?", "(x + 3)(x - 5)", "(x - 1)^2 - 16", ["(x + 1)^2 - 14", "(x - 1)^2 - 12", "(x - 2)^2 - 12"], "x^2 - 2x - 15 = (x^2 - 2x + 1) - 16 = (x - 1)^2 - 16."),
        mc("u6_n3_q9", "SAT Practice (p. 51, ex 2): Find the product:", "(2 - 5x)(5x + 2)", "-25x^2 + 4", ["25x^2 - 4", "25x^2 - 10x + 4", "-25x^2 + 10x + 4"], "(2 - 5x)(2 + 5x) = 4 - 25x^2 = -25x^2 + 4."),
        mc("u6_n3_q10", "Multiply (p. 50, ex 9b):", "(y + 7)(y - 11)", "y^2 - 4y - 77", ["y^2 + 4y - 77", "y^2 - 18y - 77", "y^2 - 4y + 77"], "y^2 - 11y + 7y - 77 = y^2 - 4y - 77.")
      ]
    },
    {
      id: "6-4",
      title: "Multiplication Terms & Special Forms",
      subtitle: "Stage 4 • Vocabulary",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u6_n4_q1", "Pair the multiplication terms (p. 41):", [
          { en: "multiplier", uz: "multiplier" },
          { en: "partial product", uz: "fractional multiplication" },
          { en: "sign distribution", uz: "signal distribution" },
          { en: "term-by-term multiplication", uz: "multiply" }
        ], "A multiplier is a term that is multiplied by a number."),
        gl("u6_n4_q2", "Match the two terms (pp. 49–51):", [
          { en: "expand the brackets", uz: "expanding brackets" },
          { en: "binomial", uz: "binomial" },
          { en: "standard order", uz: "standard procedure" },
          { en: "equivalent form", uz: "equally strong appearance" }
        ], "Expand the brackets."),
        gl("u6_n4_q3", "Pair the FOIL terms (p. 51):", [
          { en: "outer terms", uz: "external terms" },
          { en: "inner terms", uz: "internal terms" },
          { en: "double distribution", uz: "double distribution" },
          { en: "quadratic expansion", uz: "expanding a quadratic polynomial" }
        ], "Outer & Inner terms — ad and bc terms in (a+b)(c+d)."),
        gl("u6_n4_q4", "Match the terms (p. 41 & 51):", [
          { en: "single-term multiplier", uz: "unitary multiplier" },
          { en: "special products", uz: "special multiplications" },
          { en: "resulting polynomial", uz: "formed polynomial" },
          { en: "middle term", uz: "middle term" }
        ], "Special products — short multiplication rules."),
        fb("u6_n4_q5", "Complete the multiplication (p. 50, ex 10a):", "(x + y)(x^2 - xy + y^2) = x^3 + ", "y^3", "", ["y^3", "-y^3", "x^2y", "xy^2"], "x^3 - x^2y + xy^2 + x^2y - xy^2 + y^3 = x^3 + y^3."),
        fb("u6_n4_q6", "Complete the result (p. 49, ex 5c):", "(5x - 2y)(25x^2 + 10xy + 4y^2) = 125x^3 - ", "8y^3", "", ["8y^3", "4y^3", "2y^3", "16y^3"], "(5x)^3 - (2y)^3 = 125x^3 - 8y^3."),
        mc("u6_n4_q7", "Open the bracket (p. 49, ex 5i):", "(x - 1)(x^2 + x + 1)", "x^3 - 1", ["x^3 + 1", "x^3 + 2x^2 - 1", "x^3 - 2x - 1"], "x^3 - 1."),
        mc("u6_n4_q8", "Open the bracket (p. 49, ex 5j):", "(a - 1)(a^2 + a + 1)", "a^3 - 1", ["a^3 + 1", "a^3 + 2a^2 - 1", "a^3 - a^2 - 1"], "a^3 - 1."),
        mc("u6_n4_q9", "Proof (p. 41): Find the value of the expression:", "a(b + c - bc) - b(c + a - ac) + c(b - a)", "0", ["2ab", "abc", "-2ac"], "ab+ac-abc - bc-ab+abc + bc-ac = 0 (all terms reduce!)."),
        mc("u6_n4_q10", "Simplify (p. 40, ex 5c):", "14(7x - 1) - 7(14x + 1)", "-21", ["-7", "0", "196x - 21"], "98x - 14 - 98x - 7 = -21.")
      ]
    },
    {
      id: "6-5",
      title: "Advanced Brackets & SAT Sprint",
      subtitle: "Phase 5 • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u6_n5_q1", "SAT Practice (p. 43, ex 23):", "-4y(3y^2 - 2y + 5) + 6y^2(y - 1)", "-6y^3 + 2y^2 - 20y", ["-18y^3 + 2y^2 - 20y", "-6y^3 - 2y^2 - 20y", "6y^3 + 2y^2 - 20y"], "-12y^3 + 8y^2 - 20y + 6y^3 - 6y^2 = -6y^3 + 2y^2 - 20y."),
        mc("u6_n5_q2", "SAT Practice (p. 43, ex 24):", "7m^2(2m - 5) - 3m(4m^2 - m + 6)", "2m^3 - 32m^2 - 18m", ["2m^3 - 38m^2 - 18m", "14m^3 - 35m^2 - 18m", "2m^3 - 32m - 18m"], "14m^3 - 35m^2 - 12m^3 + 3m^2 - 18m = 2m^3 - 32m^2 - 18m."),
        mc("u6_n5_q3", "Simplify (p. 49, ex 6a):", "(3b - 2)(5 - 2b) + 6b^2", "19b - 10", ["11b - 10", "-12b^2 + 19b - 10", "19b + 10"], "15b - 6b^2 - 10 + 4b + 6b^2 = 19b - 10."),
        mc("u6_n5_q4", "Simplify (p. 49, ex 6b):", "(7y - 4)(2y + 3) - 13y", "14y^2 - 12", ["14y^2 + 13y - 12", "14y^2 - 26y - 12", "14y^2 + 12"], "14y^2 + 21y - 8y - 12 - 13y = 14y^2 - 12."),
        mc("u6_n5_q5", "Open the brackets (p. 49, ex 5g):", "(x + y)^2(x - y)", "x^3 + x^2y - xy^2 - y^3", ["x^3 - y^3", "x^3 - x^2y + xy^2 - y^3", "x^3 + 3x^2y + y^3"], "(x + y)(x^2 - y^2) = x^3 + x^2y - xy^2 - y^3."),
        mc("u6_n5_q6", "Simplify (p. 50, ex 12c):", "2x^2 - (x - 2y)(2x + y)", "3xy + 2y^2", ["-3xy - 2y^2", "4x^2 + 3xy + 2y^2", "-5xy + 2y^2"], "2x^2 - (2x^2 - 3xy - 2y^2) = 3xy + 2y^2."),
        mc("u6_n5_q7", "Simplify (p. 50, ex 12d):", "(m - 3n)(m + 2n) - m(m - n)", "-6n^2", ["-2mn - 6n^2", "6n^2", "2m^2 - 6n^2"], "(m^2 - mn - 6n^2) - (m^2 - mn) = -6n^2."),
        mc("u6_n5_q8", "Simplify (p. 49, ex 6e):", "(a - b)(a + 2) - (a + b)(a - 2)", "4a - 2ab", ["4a + 2ab", "2ab - 4b", "4a - 4b"], "(a^2 + 2a - ab - 2b) - (a^2 - 2a + ab - 2b) = 4a - 2ab."),
        mc("u6_n5_q9", "SAT Practice (p. 43, ex 22):", "3a(4a^2 - 5a + 7) - 2a^2(a - 6)", "10a^3 - 3a^2 + 21a", ["10a^3 - 27a^2 + 21a", "14a^3 - 3a^2 + 21a", "10a^3 + 3a^2 + 21a"], "12a^3 - 15a^2 + 21a - 2a^3 + 12a^2 = 10a^3 - 3a^2 + 21a."),
        mc("u6_n5_q10", "SAT Practice (p. 43, ex 25):", "2p(3p^2 - 4p + 1) - 5p(p - 2)", "6p^3 - 13p^2 + 12p", ["6p^3 - 3p^2 - 8p", "6p^3 - 13p^2 - 8p", "6p^3 + 3p^2 + 12p"], "6p^3 - 8p^2 + 2p - 5p^2 + 10p = 6p^3 - 13p^2 + 12p.")
      ]
    },
    {
      id: "6-6",
      title: "Unit 6 Final Test",
      subtitle: "Step 6 • Testing",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u6_n6_q1", "Put in standard form (p. 49, ex d):", "(x + 1)(x + 2)(x + 3)", "x^3 + 6x^2 + 11x + 6", ["x^3 + 6x^2 + 5x + 6", "x^3 + 3x^2 + 6x + 6", "x^3 + 5x^2 + 11x + 6"], "(x^2 + 3x + 2)(x + 3) = x^3 + 6x^2 + 11x + 6."),
        mc("u6_n6_q2", "Multiply (p. 50, ex 11a):", "(x^2 - x - 4)(x - 5)", "x^3 - 6x^2 + x + 20", ["x^3 - 4x^2 + x + 20", "x^3 - 6x^2 - 9x + 20", "x^3 - 6x^2 + x - 20"], "x^3 - 5x^2 - x^2 + 5x - 4x + 20 = x^3 - 6x^2 + x + 20."),
        mc("u6_n6_q3", "Put into standard form (p. 49, ex f):", "(a - 1)(a - 4)(a + 5)", "a^3 - 21a + 20", ["a^3 + 10a^2 - 21a + 20", "a^3 - 21a - 20", "a^3 - 29a + 20"], "(a^2 - 5a + 4)(a + 5) = a^3 - 21a + 20."),
        mc("u6_n6_q4", "Simplify (p. 40, ex 6c):", "4x(x - 1) - 2(2x^2 - 1)", "-4x + 2", ["8x^2 - 4x + 2", "-4x - 2", "4x + 2"], "4x^2 - 4x - 4x^2 + 2 = -4x + 2."),
        mc("u6_n6_q5", "Simplify (p. 40, ex 6d):", "5a(a^2 - 3a) - 3a(a^2 - 5a)", "2a^3", ["2a^3 - 30a^2", "8a^3 - 30a^2", "2a^3 + 15a^2"], "5a^3 - 15a^2 - 3a^3 + 15a^2 = 2a^3."),
        mc("u6_n6_q6", "Simplify (p. 40, ex 6e):", "7b(4c - b) + 4c(c - 7b)", "4c^2 - 7b^2", ["56bc + 4c^2 - 7b^2", "7b^2 - 4c^2", "28bc - 7b^2"], "28bc - 7b^2 + 4c^2 - 28bc = 4c^2 - 7b^2."),
        mc("u6_n6_q7", "First simplify, then find the value at x = 3 (p. 40, ex 7a):", "-2x(x^2 - x + 3) + x(2x^2 + x - 5)", "-6", ["6", "0", "-12"], "-2x^3 + 2x^2 - 6x + 2x^3 + x^2 - 5x = 3x^2 - 11x. x = 3 da: 27 - 33 = -6."),
        mc("u6_n6_q8", "Find the value of the expression if x = -1.5 (p. 40, ex 4a):", "3(2x - 1) + 5(3 - x)", "10.5", ["13.5", "9", "12"], "6x - 3 + 15 - 5x = x + 12 => -1.5 + 12 = 10.5."),
        mc("u6_n6_q9", "If p = 2, find the value of the expression (p. 40, ex 4d):", "12(2 - 3p) + 35p - 9(p + 1)", "-5", ["5", "15", "-15"], "24 - 36p + 35p - 9p - 9 = 15 - 10p. p = 2 da: 15 - 20 = -5."),
        mc("u6_n6_q10", "Simplify the multiplication (p. 51, ex f):", "(c^4 - c^2 + 1)(c^4 + c^2 + 1)", "c^8 + c^4 + 1", ["c^8 - c^4 + 1", "c^8 + 2c^4 + 1", "c^8 - 1"], "(c^4 + 1)^2 - (c^2)^2 = c^8 + 2c^4 + 1 - c^4 = c^8 + c^4 + 1.")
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
  titleUz: "Multiplication & Short Multiplication",
  desc: "Common Multiplication, Grouping, Quadratic and Cubic Formulas, Differences of Squares, and Algebraic Fractions (Book pages 43–81)",
  color: "purple",
  bannerBg: "bg-gradient-to-r from-[#ce82ff] to-[#993aff]",
  lessons: [
    {
      id: "7-1",
      title: "Common Factor Factor (GCF)",
      subtitle: "Stage 1",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u7_n1_q1", "Remove the common multiplier from the parentheses (p. 43):", "-6x + 12y", "-6(x - 2y)", ["-6(x + 2y)", "6(x - 2y)", "-6(x - 12y)"], "When you subtract -6, +12y in parentheses is -2y."),
        fb("u7_n1_q2", "Remove the common parenthesis (p. 45):", "8m(a - 3) + n(a - 3) = (a - 3)(", "8m + n", ")", ["8m + n", "8m - n", "8mn", "m + n"], "Both terms have a common factor (a - 3)."),
        mc("u7_n1_q3", "Divide the expression into multipliers (p. 45, ex g):", "a(b - c) + d(c - b)", "(b - c)(a - d)", ["(b - c)(a + d)", "(c - b)(a + d)", "(b + c)(a - d)"], "(c - b) = -(b - c) => (b - c)(a - d)."),
        mc("u7_n1_q4", "Proof problem (p. 45, ex 9a): By what number is the following sum divisible without a remainder?", "16^5 + 16^4 = 16^4(16 + 1)", "17", ["15", "19", "21"], "Since 16^4 · 17, it is divisible by 17 without a remainder."),
        mc("u7_n1_q5", "SAT Practice (p. 71, ex 35): Break down completely:", "15a^2b - 20ab^2", "5ab(3a - 4b)", ["5a(3ab - 4b^2)", "15ab(a - 4b)", "5ab(3a + 4b)"], "ECUB(15, 20) = 5, common letters ab."),
        mc("u7_n1_q6", "SAT Practice (p. 46, ex 1): If (x - 3)(x + 3) = a, then (2x - 6)(x + 3) = ?", "(2x - 6)(x + 3) = ?", "2a", ["3a", "4a", "6a"], "2x - 6 = 2(x - 3) => 2(x - 3)(x + 3) = 2a."),
        mc("u7_n1_q7", "SAT Practice (p. 46, ex 2): Factor out:", "42xy^2 + 63xy^3", "21xy^2(2 + 3y)", ["21xy(2y + 3y)", "7xy^2(6 + 9y)", "21x^2y^2(2 + 3y)"], "21xy^2 is a common factor."),
        mc("u7_n1_q8", "SAT Practice (p. 46, ex 4): Multiply:", "12x^2y - 18xy^2z", "6xy(2x - 3yz)", ["6x^2y(2x - 3yz)", "6xy^2(2x - 3yz)", "3xy(4x - 6yz)"], "We subtract the common factor 6xy: 6xy(2x - 3yz)."),
        mc("u7_n1_q9", "Proof problem (p. 45, ex 9b): By what number is the following difference divisible?", "38^9 - 38^8 = 38^8(38 - 1)", "37", ["39", "35", "41"], "38^8 · 37 is divisible by 37."),
        mc("u7_n1_q10", "Proof problem (p. 45, ex 10a): By what number is the following expression divisible?", "7^8 - 7^7 + 7^6 = 7^6(7^2 - 7 + 1)", "43", ["41", "49", "55"], "49 - 7 + 1 = 43.")
      ]
    },
    {
      id: "7-2",
      title: "Grouping Method (Grouping Method)",
      subtitle: "Stage 2",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u7_n2_q1", "Divide by grouping method (p. 77, ex 5):", "4xy + 12y - 4x - 12", "4(x + 3)(y - 1)", ["4(x - 3)(y + 1)", "(x + 3)(4y + 4)", "4(x + 3)(y + 1)"], "4y(x + 3) - 4(x + 3) = 4(x + 3)(y - 1)."),
        mc("u7_n2_q2", "SAT Practice (p. 70, ex 32): Separate the three:", "6x^2 + 17x + 12", "(3x + 4)(2x + 3)", ["(6x + 3)(x + 4)", "(3x - 4)(2x - 3)", "(x + 3)(6x + 4)"], "6x^2 + 9x + 8x + 12 = (3x + 4)(2x + 3)."),
        mc("u7_n2_q3", "SAT Practice (p. 46, ex 6): Break down completely:", "5a^2b - 10abc + 5bc^2", "5b(a - c)^2", ["5b(a - b)^2", "5c(a - b)^2", "5a(b - c)^2"], "5b(a^2 - 2ac + c^2) = 5b(a - c)^2."),
        fb("u7_n2_q4", "Solve the equation separately (p. 45):", "x^2 + 12x = 0 \\implies x(", "x + 12", ") = 0", ["x + 12", "x - 12", "12x", "x + 6"], "x(x + 12) = 0."),
        mc("u7_n2_q5", "Group (p. 77, ex 13):", "x^2 - 2xc + c^2 - d^2", "(x - c - d)(x - c + d)", ["(x + c - d)(x + c + d)", "(x - c - d)^2", "(x - d)(x + d) - 2xc"], "(x - c)^2 - d^2 = (x - c - d)(x - c + d)."),
        mc("u7_n2_q6", "Group (p. 77, ex 14):", "c^2 + 2c + 1 - a^2", "(c + 1 - a)(c + 1 + a)", ["(c - 1 - a)(c - 1 + a)", "(c + 1)^2 + a^2", "(c + a)(c - a) + 2c"], "(c + 1)^2 - a^2 = (c + 1 - a)(c + 1 + a)."),
        mc("u7_n2_q7", "Group (p. 77, ex 19):", "b^2 - c^2 - 8b + 16", "(b - 4 - c)(b - 4 + c)", ["(b + 4 - c)(b + 4 + c)", "(b - c - 4)^2", "(b - 8)(b + 2) - c^2"], "(b - 4)^2 - c^2 = (b - 4 - c)(b - 4 + c)."),
        mc("u7_n2_q8", "SAT Practice (p. 46, ex 8): Distinguish:", "1 + 2x - x(1 + 2x)", "(1 + 2x)(1 - x)", ["(1 - 2x)^2", "-x(1 + 2x)", "x(1 - 2x)"], "We remove (1 + 2x) from the bracket: (1 + 2x)(1 - x)."),
        mc("u7_n2_q9", "SAT Practice (p. 46, ex 9): Sort by grouping:", "mn - 5n - m + 5", "(m - 5)(n - 1)", ["(m + 5)(n - 1)", "(m - 5)(n + 1)", "(m + 5)(n + 1)"], "n(m - 5) - 1(m - 5) = (m - 5)(n - 1)."),
        mc("u7_n2_q10", "Find all the roots of the equation (p. 77, eq a):", "x^3 - x = 0", "-1,\\; 0,\\; 1", ["0,\\; 1", "-1,\\; 1", "\\text{Only } 0"], "x(x - 1)(x + 1) = 0.")
      ]
    },
    {
      id: "7-3",
      title: "The square of the doublet: (a ± b)²",
      subtitle: "Stage 3",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u7_n3_q1", "Complete the difference square formula (p. 53):", "(a - b)^2 = a^2 ", "-", " 2ab + b^2", ["+", "-", "\\times", "\\div"], "(a - b)^2 = a^2 - 2ab + b^2."),
        mc("u7_n3_q2", "Write in plural form (p. 53):", "(3x - 5)^2", "9x^2 - 30x + 25", ["9x^2 - 15x + 25", "9x^2 + 30x + 25", "9x^2 - 25"], "(3x)^2 - 2(3x)(5) + 25 = 9x^2 - 30x + 25."),
        mc("u7_n3_q3", "Spread (p. 53, ex 1a):", "(a + 13)^2", "a^2 + 26a + 169", ["a^2 + 13a + 169", "a^2 + 26a + 26", "a^2 + 169"], "a^2 + 26a + 169."),
        mc("u7_n3_q4", "Write in plural form (p. 53):", "(2x + 3)^2", "4x^2 + 12x + 9", ["4x^2 + 6x + 9", "2x^2 + 12x + 9", "4x^2 + 9"], "(2x)^2 + 2(2x)(3) + 9 = 4x^2 + 12x + 9."),
        mc("u7_n3_q5", "Spread (p. 53, ex 1b):", "(x + 9)^2", "x^2 + 18x + 81", ["x^2 + 9x + 81", "x^2 + 18x + 18", "x^2 + 81"], "x^2 + 18x + 81."),
        mc("u7_n3_q6", "Convert to polynomial (p. 54, ex a):", "(-x + 5)^2", "x^2 - 10x + 25", ["-x^2 - 10x + 25", "x^2 + 10x + 25", "-x^2 + 25"], "(5 - x)^2 = x^2 - 10x + 25."),
        fb("u7_n3_q7", "Find the empty term to be a perfect square (p. 57, ex 24e):", "b^2 + 20b + ", "100", " = (b + 10)^2", ["10", "20", "100", "400"], "10^2 = 100."),
        fb("u7_n3_q8", "Fill in the blank (p. 57, ex 23a):", "(", "a", " + 2b)^2 = a^2 + 4ab + 4b^2", ["a", "2a", "a^2", "4a"], "The first term is a."),
        mc("u7_n3_q9", "Simplify (p. 54, ex 7b):", "(2a + 6b)^2 - 24ab", "4a^2 + 36b^2", ["4a^2 - 24ab + 36b^2", "4a^2 + 6b^2", "(2a + 6b)^2"], "(4a^2 + 24ab + 36b^2) - 24ab = 4a^2 + 36b^2."),
        mc("u7_n3_q10", "SAT Practice (p. 70, ex 28): Complete the square:", "4m^2 + 20mn + 25n^2", "(2m + 5n)^2", ["(4m + 5n)^2", "(2m - 5n)^2", "(m + 5n)^2"], "(2m + 5n)^2.")
      ]
    },
    {
      id: "7-4",
      title: "Difference of squares: a² - b²",
      subtitle: "Step 4",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u7_n4_q1", "Complete the formula for the difference of squares (p. 63):", "a^2 - b^2 = (a - b)(", "a + b", ")", ["a + b", "a - b", "a^2 + b^2", "2ab"], "(a - b)(a + b)."),
        mc("u7_n4_q2", "Separate (p. 63):", "9x^2 - 16", "(3x - 4)(3x + 4)", ["(3x - 4)^2", "(9x - 4)(x + 4)", "(3x - 8)(3x + 2)"], "(3x)^2 - 4^2 = (3x - 4)(3x + 4)."),
        mc("u7_n4_q3", "Calculate with the formula (p. 68, ex 27):", "53^2 - 27^2 = ?", "2080", ["1040", "2600", "2000"], "(53 - 27)(53 + 27) = 26 · 80 = 2080."),
        mc("u7_n4_q4", "SAT Practice (p. 69, ex 1):", "(x + y)(x - y)(x^2 + y^2)", "x^4 - y^4", ["x^4 - 2x^2y^2 + y^4", "x^4 + 2x^2y^2 + y^4", "x^4 + y^4"], "(x^2 - y^2)(x^2 + y^2) = x^4 - y^4."),
        mc("u7_n4_q5", "SAT Practice (p. 71, ex 34): Break down completely:", "2x^2 - 18", "2(x - 3)(x + 3)", ["(2x - 18)(x + 1)", "(x - 9)(2x + 2)", "2(x - 9)(x + 9)"], "2(x^2 - 9) = 2(x - 3)(x + 3)."),
        mc("u7_n4_q6", "Separate (p. 63):", "25m^2 - 9n^2", "(5m - 3n)(5m + 3n)", ["(5m - 3n)^2", "(25m - 9n)(m + n)", "(5m + 9n)(5m - n)"], "(5m - 3n)(5m + 3n)."),
        mc("u7_n4_q7", "Separate (p. 63):", "16a^2 - 49", "(4a - 7)(4a + 7)", ["(4a - 7)^2", "(16a - 7)(a + 7)", "(8a - 7)(2a + 7)"], "(4a - 7)(4a + 7)."),
        mc("u7_n4_q8", "Write in the plural form (p. 64, ex a):", "(x^2 - 5)(x^2 + 5)", "x^4 - 25", ["x^4 + 25", "x^2 - 25", "x^4 - 10x^2 + 25"], "(x^2)^2 - 5^2 = x^4 - 25."),
        fb("u7_n4_q9", "Fill in the empty sentence (p. 65, ex e):", "(", "11a^5", " - b^4)(11a^5 + b^4) = 121a^{10} - b^8", ["11a^5", "11a^2", "121a^5", "11a^{10}"], "(11a^5)^2 = 121a^10."),
        mc("u7_n4_q10", "SAT Practice (p. 70, ex 14): Break down completely:", "18x^2 - 2", "2(3x - 1)(3x + 1)", ["2(9x^2 - 1)", "2(3x - 1)^2", "6(3x^2 - 1)"], "2(9x^2 - 1) = 2(3x - 1)(3x + 1).")
      ]
    },
    {
      id: "7-5",
      title: "The cube of the sum and difference: (a ± b)³",
      subtitle: "Step 5",
      kind: "lesson",
      sessionSize: 6,
      xp: 20,
      questions: [
        fb("u7_n5_q1", "Complete the formula for the cube of the sum (p. 59):", "(a + b)^3 = a^3 + ", "3a^2b", " + 3ab^2 + b^3", ["3a^2b", "2ab", "a^2b", "3ab"], "(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3."),
        fb("u7_n5_q2", "Complete the formula for the cube of the difference (p. 59):", "(a - b)^3 = a^3 - 3a^2b + ", "3ab^2", " - b^3", ["3ab^2", "-3ab^2", "ab^2", "3a^2b"], "The third term is +3ab^2."),
        mc("u7_n5_q3", "Spread the cube of the difference (p. 59):", "(2x - 3)^3", "8x^3 - 36x^2 + 54x - 27", ["8x^3 - 12x^2 + 18x - 27", "8x^3 + 36x^2 + 54x + 27", "8x^3 - 27"], "8x^3 - 36x^2 + 54x - 27."),
        mc("u7_n5_q4", "Spread the cube of the sum (p. 59):", "(2x + 3)^3", "8x^3 + 36x^2 + 54x + 27", ["8x^3 + 12x^2 + 18x + 27", "8x^3 + 27", "8x^3 + 18x^2 + 54x + 27"], "8x^3 + 36x^2 + 54x + 27."),
        mc("u7_n5_q5", "Write in the form of a double cube (p. 60, ex b):", "a^3 - 12a^2 + 48a - 64", "(a - 4)^3", ["(a + 4)^3", "(a - 8)^3", "(a - 4)^2(a + 4)"], "a^3 - 3·a^2·4 + 3·a·16 - 64 = (a - 4)^3."),
        mc("u7_n5_q6", "SAT Practice (p. 61, ex 1): Find a - b:", "a^3 - 3a^2b + 3ab^2 - b^3 = 8 \\implies a - b = ?", "2", ["1", "3", "4"], "(a - b)^3 = 8 => a - b = 2."),
        mc("u7_n5_q7", "SAT Practice (p. 61, ex 2): Find x:", "x^3 - 6x^2 + 12x - 8 = 27 \\implies x = ?", "5", ["3", "4", "6"], "(x - 2)^3 = 27 => x - 2 = 3 => x = 5."),
        mc("u7_n5_q8", "SAT Practice (p. 61, ex 3): Find x:", "8x^3 + 12x^2 + 6x + 1 = 125 \\implies x = ?", "2", ["3", "4", "5"], "(2x + 1)^3 = 125 => 2x + 1 = 5 => x = 2."),
        mc("u7_n5_q9", "SAT Practice (p. 61, ex 7): Find x - 3y:", "x^3 - 9x^2y + 27xy^2 - 27y^3 = 8", "2", ["1", "3", "4"], "(x - 3y)^3 = 8 => x - 3y = 2."),
        mc("u7_n5_q10", "SAT Practice (p. 62, ex 13): Calculate the cube of the sum of:", "a + b = -2 \\implies (a + b)^3 = ?", "-8", ["4", "0", "-4"], "(-2)^3 = -8.")
      ]
    },
    {
      id: "7-6",
      title: "Sum and difference of cubes: a³ ± b³",
      subtitle: "Step 6",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        fb("u7_n6_q1", "Put the hint in the formula for the sum of cubes (p. 73):", "a^3 + b^3 = (a + b)(a^2 ", "-", " ab + b^2)", ["+", "-", "\\times", "\\div"], "Minus (-ab) comes in the middle."),
        mc("u7_n6_q2", "SAT Practice (p. 73, ex 1): Divide the difference of cubes:", "a^3 - (2b)^3", "(a - 2b)(a^2 + 2ab + 4b^2)", ["(a + 2b)(a^2 - 2ab + 4b^2)", "(a - 2b)(a^2 - 2ab + 4b^2)", "(a + 2b)(a^2 + 2ab + 4b^2)"], "(a - 2b)(a^2 + 2ab + 4b^2)."),
        mc("u7_n6_q3", "SAT Practice (p. 73, ex 2): Distinguish:", "27x^3 + y^3", "(3x + y)(9x^2 - 3xy + y^2)", ["(3x - y)(9x^2 + 3xy + y^2)", "(3x + y)(9x^2 + 3xy + y^2)", "(x + y)(27x^2 - 3xy + y^2)"], "(3x + y)(9x^2 - 3xy + y^2)."),
        mc("u7_n6_q4", "SAT Practice (p. 78, ex 8): Distinguish:", "a^3 + 27", "(a + 3)(a^2 - 3a + 9)", ["(a + 3)(a^2 + 3a + 9)", "(a - 3)(a^2 + 3a + 9)", "(a - 3)(a^2 - 3a + 9)"], "(a + 3)(a^2 - 3a + 9)."),
        mc("u7_n6_q5", "SAT Practice (p. 73, ex 6): Find y:", "(x - 2y)(x^2 + 2xy + 4y^2) = 152,\\; x = 6", "2", ["1", "3", "4"], "6^3 - 8y^3 = 152 => 216 - 8y^3 = 152 => 8y^3 = 64 => y = 2."),
        mc("u7_n6_q6", "SAT Practice (p. 78, ex 11):", "a^3 + b^3 = 35,\\; a + b = 5 \\implies a^2 - ab + b^2 = ?", "7", ["5", "9", "11"], "35 / 5 = 7."),
        mc("u7_n6_q7", "SAT Practice (p. 79, ex 23):", "u + v = 4,\\; u^2 - uv + v^2 = 7 \\implies u^3 + v^3 = ?", "28", ["16", "20", "36"], "4 · 7 = 28."),
        mc("u7_n6_q8", "SAT Practice (p. 79, ex 26): Find the sum of the cubes:", "a + b = 8,\\; ab = 7 \\implies a^3 + b^3 = ?", "344", ["400", "456", "512"], "8^3 - 3·7·8 = 512 - 168 = 344."),
        mc("u7_n6_q9", "SAT Practice (p. 79, ex 29): Find the difference of cubes:", "p - q = 4,\\; p^2 + pq + q^2 = 21 \\implies p^3 - q^3 = ?", "84", ["64", "72", "96"], "4 · 21 = 84."),
        mc("u7_n6_q10", "SAT Practice (p. 70, ex 30): Distinguish:", "8a^3 + 27b^3", "(2a + 3b)(4a^2 - 6ab + 9b^2)", ["(2a - 3b)(4a^2 + 6ab + 9b^2)", "(2a + 3b)^3", "(8a + 27b)(a^2 + b^2)"], "(2a + 3b)(4a^2 - 6ab + 9b^2).")
      ]
    },
    {
      id: "7-7",
      title: "Algebraic Fractions & Unit 7 Vocabulary",
      subtitle: "Level 7 • Fractions & Vocabulary",
      kind: "glossary",
      sessionSize: 7,
      xp: 25,
      questions: [
        gl("u7_n7_q1", "Match the subtraction and fraction terms (p. 73 & 77):", [
          { en: "factorization", uz: "division into multipliers" },
          { en: "grouping", uz: "grouping" },
          { en: "cancel", uz: "simplify" },
          { en: "lowest terms", uz: "the simplest view" }
        ], "Cancel - reduce the same multiplier in the numerator and denominator of a fraction."),
        gl("u7_n7_q2", "Pair the quadratic terms (p. 57):", [
          { en: "algebraic identity", uz: "algebraic expression" },
          { en: "square of sum", uz: "the square of the sum" },
          { en: "square of difference", uz: "the square of the difference" },
          { en: "double product term", uz: "double multiplication verb" }
        ], "Algebraic identity is equality."),
        gl("u7_n7_q3", "Pair the terms of the difference of squares (p. 69):", [
          { en: "conjugate binomials", uz: "joint pairs" },
          { en: "difference identity", uz: "difference clause" },
          { en: "perfect square term", uz: "full square term" },
          { en: "two-square difference", uz: "the difference of two squares" }
        ], "Conjugate binomials — (a - b) va (a + b)."),
        gl("u7_n7_q4", "Pair the terms of the cubic formula (p. 61 & 73):", [
          { en: "binomial cube", uz: "double cube" },
          { en: "cube expansion", uz: "spreading the cube" },
          { en: "alternating signs", uz: "alternating signs" },
          { en: "sum of cubes", uz: "sum of cubes" }
        ], "Alternating signs — +, -, +, - signs in (a-b)^3."),
        mc("u7_n7_q5", "Reduce the algebraic fraction (p. 81):", "\\frac{12x^2 - 30xy}{30x^2 - 12xy}", "\\frac{2x - 5y}{5x - 2y}", ["\\frac{5x - 2y}{2x - 5y}", "1", "-1"], "It is reduced by 6x from the numerator and denominator."),
        mc("u7_n7_q6", "SAT Practice (p. 69, ex 6): Reduce the fraction (x ≠ ±2):", "\\frac{x^2 + 5x + 6}{x^2 - 4}", "\\frac{x + 3}{x - 2}", ["\\frac{x + 3}{x + 2}", "\\frac{x - 3}{x - 2}", "\\frac{x + 2}{x - 2}"], "((x+2)(x+3)) / ((x-2)(x+2)) = (x+3)/(x-2)."),
        mc("u7_n7_q7", "SAT Practice (p. 78, ex 10): Reduce the fraction:", "\\frac{27a^3 + b^3}{3a + b}", "9a^2 - 3ab + b^2", ["9a^2 + 3ab + b^2", "9a^2 + b^2", "9a^2 - 6ab + b^2"], "3a + b is reduced from the sum of cubes."),
        mc("u7_n7_q8", "SAT Practice (p. 61, ex 6): Simplify the fraction:", "\\frac{x^3 + 9x^2 + 27x + 27}{x^2 + 6x + 9}", "x + 3", ["x + 1", "x + 2", "x + 4"], "(x + 3)^3 / (x + 3)^2 = x + 3."),
        mc("u7_n7_q9", "SAT Practice (p. 61, ex 4): Simplify the fraction:", "\\frac{x^3 + 3x^2 + 3x + 1}{x^2 + 2x + 1}", "x + 1", ["x", "x + 2", "x^2 + 1"], "(x + 1)^3 / (x + 1)^2 = x + 1."),
        mc("u7_n7_q10", "Reduce the fraction (p. 81, ex 6):", "\\frac{a^3 - 27}{a - 3}", "a^2 + 3a + 9", ["a^2 - 3a + 9", "a^2 + 6a + 9", "a + 3"], "(a - 3)(a^2 + 3a + 9) / (a - 3) = a^2 + 3a + 9.")
      ]
    },
    {
      id: "7-8",
      title: "Unit 7 Grand Final Test",
      subtitle: "Stage 8 • Big Test",
      kind: "chest",
      sessionSize: 8,
      xp: 50,
      questions: [
        mc("u7_n8_q1", "SAT Practice (p. 69, ex 8): if x, y are positive integers, then x = ?", "x^2 - y^2 = 19,\\; x,y \\in \\mathbb{Z}^+ \\implies x = ?", "10", ["9", "11", "19"], "(x-y)(x+y) = 1 · 19 => x + y = 19, x - y = 1 => x = 10."),
        mc("u7_n8_q2", "SAT Practice (p. 58, ex 25): find ab:", "(a + b)^2 = 25,\\; a^2 + b^2 = 13 \\implies ab = ?", "6", ["3", "12", "18"], "13 + 2ab = 25 => 2ab = 12 => ab = 6."),
        mc("u7_n8_q3", "SAT Practice (p. 58, ex 4): An equation with a single solution:", "\\text{Which equation has the only real solution?}", "x^2 - 6x + 9 = 0", ["x^2 - 5x + 6 = 0", "x^2 + 2x - 1 = 0", "x^2 + 3x - 9 = 0"], "(x - 3)^2 = 0 => unique root x = 3."),
        mc("u7_n8_q4", "SAT Practice (p. 70, ex 17): Break down completely:", "4x^3 - 49x", "x(2x - 7)(2x + 7)", ["x(4x^2 - 49)", "x(2x - 7)^2", "(4x - 7)(x^2 + 7)"], "x(4x^2 - 49) = x(2x - 7)(2x + 7)."),
        mc("u7_n8_q5", "SAT Practice (p. 70, ex 18): Break down completely:", "5x^3 - 80x", "5x(x - 4)(x + 4)", ["5x(x^2 - 16)", "5x(x - 4)^2", "x(5x^2 - 80)"], "5x(x^2 - 16) = 5x(x - 4)(x + 4)."),
        mc("u7_n8_q6", "SAT Practice (p. 70, ex 31): Divide the difference of cubes:", "27x^3 - 125y^3", "(3x - 5y)(9x^2 + 15xy + 25y^2)", ["(3x + 5y)(9x^2 - 15xy + 25y^2)", "(27x - 125y)(x^2 + y^2)", "(3x - 5y)^3"], "(3x)^3 - (5y)^3 = (3x - 5y)(9x^2 + 15xy + 25y^2)."),
        mc("u7_n8_q7", "SAT Practice (p. 69, ex 2): Simplify:", "2(a + b)^2 - 2(a - b)^2", "8ab", ["8(a + b)", "16(a + b)", "16ab"], "2(4ab) = 8ab."),
        mc("u7_n8_q8", "SAT Problem (p. 58, ex 19): Find xy:", "(x + y)^2 = 49,\\; (x - y)^2 = 9 \\implies xy = ?", "10", ["20", "40", "5"], "4xy = 49 - 9 = 40 => xy = 10."),
        mc("u7_n8_q9", "SAT Practice (p. 74, ex 11): Find the difference of cubes given the conditions:", "a > b,\\; a^2 + b^2 = 8,\\; ab = 2 \\implies a^3 - b^3 = ?", "20", ["12", "16", "24"], "(a - b)^2 = 8 - 2(2) = 4 => a - b = 2. Then a^3 - b^3 = 2(8 + 2) = 20."),
        mc("u7_n8_q10", "SAT Practice (p. 69, ex 7): Which expression is equivalent to?", "(2a + 1)^2 - (a - 1)^2", "3a(a + 2)", ["a^2 + 2a", "3a(a - 2)", "2a^2 + 3a"], "(a + 2)(3a) = 3a(a + 2).")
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
// Module: src/data/videoLessons.js
// ==========================================

const mcPlain = (id, question, math, correctText, distractors, explanation) => ({
  id,
  type: EXERCISE_TYPES.SAT_MC,
  question,
  math,
  options: [
    { id: 'opt_a', label: 'A', text: correctText, correct: true, isPlainText: true },
    { id: 'opt_b', label: 'B', text: distractors[0], isPlainText: true },
    { id: 'opt_c', label: 'C', text: distractors[1], isPlainText: true },
    { id: 'opt_d', label: 'D', text: distractors[2], isPlainText: true }
  ],
  explanation
});

const VIDEO_DARSLIK_ITEMS = [
  {
    id: 'vid-linear-1',
    category: 'darslik',
    badge: "SAT Math Basics",
    title: 'Linear Equations and Inequalities: SAT Math Foundations',
    titleUz: "Linear equations, inequalities and algebraic variables",
    durationLabel: "Video Tutorial #1",
    youtubeId: 'S_ChsDFgtaw',
    youtubeUrl: 'https://www.youtube.com/watch?v=S_ChsDFgtaw',
    embedUrl: 'https://www.youtube.com/embed/S_ChsDFgtaw?rel=0',
    description:
      "SAT Math / Algebra Basics - solving linear equations, changing the sign of linear inequalities to a negative number, separating algebraic variables and determining the number of solutions (Linear Equations & Inequalities).",
    keyNotes: [
      {
        title: "Linear equation (ax + b = c)",
        tex: '3(2x - 4) = 18 \\implies 6x - 12 = 18 \\implies x = 5',
        note: "First open the parentheses, add the like terms and separate the unknown."
      },
      {
        title: "Negative number rule in inequality",
        tex: '-3x \\le 12 \\implies x \\ge -4',
        note: "When multiplying by a negative number, the inequality sign is reversed!"
      },
      {
        title: "Isolate a variable",
        tex: 'P = 2l + 2w \\implies w = \\frac{P - 2l}{2}',
        note: "Common on the SAT: Represent one letter of the formula in terms of the others."
      },
      {
        title: "Number of solutions (0, 1 or infinite)",
        tex: "ax + b = ax + c \\;(b \\ne c) \\implies \\text{No solution}",
        note: "There is no solution if the coefficients of x are equal on both sides, but the free terms are different."
      }
    ],
    lesson: {
      id: 'vid-linear-1',
      title: "Textbook Test: Linear Equations and Inequalities",
      subtitle: "Video tutorial test",
      kind: 'lesson',
      sessionSize: 7,
      xp: 25,
      gemsEarned: 15,
      questions: [
        mc(
          'vid_lin_q1',
          "Find the value of x from the linear equation:",
          '3(2x - 4) + 5 = 4x + 11',
          'x = 9',
          ['x = 7', 'x = 6', 'x = 11'],
          "We open the bracket: 6x - 12 + 5 = 4x + 11 => 6x - 7 = 4x + 11 => 2x = 18 => x = 9."
        ),
        mc(
          'vid_lin_q2',
          "If 4x - 7 = 13, what is the value of the expression 8x - 3?",
          '4x - 7 = 13 \\implies 8x - 3 = ?',
          '37',
          ['33', '40', '27'],
          "Since 4x = 20, 8x = 2·(4x) = 40. Then 8x - 3 = 40 - 3 = 37."
        ),
        mc(
          'vid_lin_q3',
          "Solve the inequality (note the sign rule!):",
          '-4x + 9 \\le 25',
          'x \\ge -4',
          ['x \\le -4', 'x \\ge 4', 'x \\le -8'],
          "-4x <= 16. Dividing both sides by -4 changes the sign from <= to >=: x >= -4."
        ),
        mc(
          'vid_lin_q4',
          "Solve the linear equation with fractions:",
          '\\frac{2x - 1}{3} = \\frac{x + 5}{2}',
          'x = 17',
          ['x = 13', 'x = 11', 'x = 19'],
          "Cross-product: 2(2x - 1) = 3(x + 5) => 4x - 2 = 3x + 15 => x = 17."
        ),
        mc(
          'vid_lin_q5',
          "Separate the variable b_1 from the trapezoidal surface formula:",
          'A = \\frac{1}{2}(b_1 + b_2)h',
          'b_1 = \\frac{2A}{h} - b_2',
          ['b_1 = \\frac{A}{2h} - b_2', 'b_1 = \\frac{2A - b_2}{h}', 'b_1 = 2Ah - b_2'],
          "First we multiply by 2: 2A = (b_1 + b_2)h. Then we divide by h: 2A/h = b_1 + b_2, so b_1 = 2A/h - b_2."
        ),
        mc(
          'vid_lin_q6',
          "How much should k be for the following equation to have no solution?",
          '5x + 8 = kx + 3',
          'k = 5',
          ['k = 3', 'k = -5', 'k = 0'],
          "In order for there to be no solution, the coefficients in front of x must be equal (k = 5), and the free terms must be different (8 != 3)."
        ),
        mc(
          'vid_lin_q7',
          "If the equation has infinitely many solutions, find the sum of a + b:",
          'a(x + 2) + 3 = 6x + b',
          '21',
          ['15', '18', '9'],
          "ax + (2a + 3) = 6x + b. For an infinitely many solution, a = 6 and b = 2(6) + 3 = 15. So a + b = 6 + 15 = 21."
        ),
        mc(
          'vid_lin_q8',
          "Taxi fares are $4 and charge $2.5 per kilometer. How many km (x) can you walk on a budget of $29?",
          '2.5x + 4 \\le 29',
          'x \\le 10',
          ['x \\le 12', 'x \\le 9', 'x \\ge 10'],
          '2.5x <= 25 => x <= 10 km.'
        ),
        fb(
          'vid_lin_q9',
          "Complete the writing by extracting time (t) from the velocity formula:",
          'v = v_0 + at \\implies t = ',
          '\\frac{v - v_0}{a}',
          '',
          ['\\frac{v - v_0}{a}', '\\frac{v + v_0}{a}', 'a(v - v_0)', '\\frac{v}{a} - v_0'],
          'v - v_0 = at => t = (v - v_0) / a.'
        )
      ]
    }
  }
];

const DESMOS_TUTORIAL_ITEMS = [
  {
    id: 'desmos-1',
    category: 'desmos',
    badge: 'Digital SAT Desmos #1',
    title: 'Digital SAT Math — Desmos Lesson #1: Solve any Equation!',
    titleUz: "Solve any equation using the Desmos graphing calculator",
    durationLabel: 'Desmos Tutorial #1',
    youtubeId: 'TFmt1VwZte8',
    youtubeUrl: 'https://www.youtube.com/watch?v=TFmt1VwZte8',
    embedUrl: 'https://www.youtube.com/embed/TFmt1VwZte8?rel=0',
    desmosCalculatorUrl: 'https://www.desmos.com/testing/cb-digital-sat/graphing',
    description:
      "The Digital SAT Math exam is about a quick and error-free way to solve any equation (x) using the graphing calculator Desmos.",
    keyNotes: [
      {
        title: "1-Golden rule: Two-line intersection method",
        tex: 'f(x) = g(x) \\implies \\begin{cases} y = f(x) \\\\ y = g(x) \\end{cases}',
        note: "Write the left side of the equation as y = ... and the right side as y = .... x-coordinate of the point of intersection = answer!"
      },
      {
        title: "2nd Golden Rule: Replace any letter with x",
        tex: '3t + 5 = 17 \\longrightarrow y = 3x + 5, \\; y = 17',
        note: "If the equation contains t, p, k, or n, enter the letter as x so that Desmos does not prompt for a slide bar."
      },
      {
        title: "3-Golden Rule: Even complex equations in a second",
        tex: "\\frac{x + 2}{x - 1} = 4 \\implies x_{\\text{intercept}} = 2",
        note: "Click the intersection point in Desmos without wasting time solving quadratic, root, modular, and fractional equations by hand."
      }
    ],
    lesson: {
      id: 'desmos-1',
      title: "Desmos Test: Solving by Graph Intersection",
      subtitle: "Desmos practice test",
      kind: 'lesson',
      sessionSize: 7,
      xp: 25,
      gemsEarned: 15,
      questions: [
        mc(
          'desmos_q1',
          "Which two equations must be entered to solve the equation 5x - 3 = 2x + 9 through the intersection point in Desmos?",
          '5x - 3 = 2x + 9',
          'y = 5x - 3 \\text{ va } y = 2x + 9',
          ['y = 5x - 3 \\text{ va } x = 2y + 9', 'y = 7x + 6 \\text{ va } y = 0', 'x = 5 - 3 \\text{ va } x = 2 + 9'],
          "Draw y = 5x - 3 for the left side, y = 2x + 9 for the right side; the x value at the intersection is the answer."
        ),
        mc(
          'desmos_q2',
          "In Desmos, the graphs of y = 3x - 4 and y = x + 6 intersect at the point (5, 11). What is the solution of the equation 3x - 4 = x + 6?",
          "\\text{Intersection point: } (5,\\; 11)",
          'x = 5',
          ['x = 11', 'x = 16', 'x = 6'],
          "At the point of intersection (x, y) = (5, 11), the first number (x = 5) is the solution of the equation, and the second number (y = 11) is the value of both sides!"
        ),
        mc(
          'desmos_q3',
          "The SAT test gives the equation 2(4p - 1) = 3p + 8. What do you enter to make Desmos draw the graph without error?",
          '2(4p - 1) = 3p + 8',
          'y = 2(4x - 1) \\text{ va } y = 3x + 8',
          ['y = 2(4p - 1) \\text{ va } p = 8', 'p = 2(4x - 1)', 'y = 8p - 2'],
          "Desmos understands x as the key variable for graphing; x should be written instead of p."
        ),
        mc(
          'desmos_q4',
          "When drawing y = x^2 - 4x and y = 5 in Desmos for the equation x^2 - 4x = 5, the intersection points (-1, 5) and (5, 5) were obtained. What is the positive solution of the equation (x > 0)?",
          'x^2 - 4x = 5, \\quad x > 0',
          '5',
          ['-1', '0', '4'],
          "The positive x-coordinate from the two intersection points is x = 5."
        ),
        mcPlain(
          'desmos_q5',
          "In Desmos, what does it mean when the graphs of two sides of an equation (for example, y = 3x + 7 and y = 3x - 2) are parallel and do not intersect at all?",
          'y = 3x + 7 \\quad \\text{va} \\quad y = 3x - 2',
          "The equation has no solution (0 solutions)",
          [
            "There are an infinite number of solutions",
            "The solution is x = 0",
            "Desmos miscalculated"
          ],
          "If the graphs do not intersect, there will be no solution in real numbers."
        ),
        mc(
          'desmos_q6',
          "Find the solution of the equation \\frac{12}{x - 1} = 3 by the Desmos intersection method (the intersection of y = \\frac{12}{x-1} and y = 3):",
          '\\frac{12}{x - 1} = 3',
          'x = 5',
          ['x = 3', 'x = 4', 'x = 1'],
          "12 / (x - 1) = 3 => x - 1 = 4 => x = 5. The graphs intersect at the point (5, 3)."
        ),
        mcPlain(
          'desmos_q7',
          "In Desmos, y = |2x - 6| and y = 4 graphs intersect at how many points and what is the sum of the solutions of x?",
          '|2x - 6| = 4',
          "At 2 points (x = 1 and x = 5), sum = 6",
          [
            "At 1 point (x = 5), sum = 5",
            "At 2 points (x = -1 and x = 5), sum = 4",
            "Does not intersect (0 solutions)"
          ],
          "2x - 6 = 4 => x = 5 and 2x - 6 = -4 => x = 1. They intersect in two points, 1 + 5 = 6."
        ),
        mcPlain(
          'desmos_q8',
          "For the equation \\sqrt{x + 7} = x - 5, if y = \\sqrt{x+7} and y = x - 5 are plotted in Desmos, how many points of intersection will be visible (will extraneous roots be automatically removed)?",
          '\\sqrt{x + 7} = x - 5',
          "Yes, only 1 point of intersection (x = 9)",
          [
            "2 points of intersection (x = 2 and x = 9)",
            "There is no intersection point",
            "3 intersection points"
          ],
          "Desmos avoids the squaring error (x = 2 extraneous roots) — the actual graph only intersects at (9, 4)!"
        ),
        fb(
          'desmos_q9',
          "If the graphs of y = f(x) and y = g(x) intersect at the point (a, b), the solution of the equation f(x) = g(x):",
          'x = ',
          'a',
          '',
          ['a', 'b', 'a + b', '0'],
          "The first coordinate of the point of intersection (a, b) (x = a) is the solution of the equation!"
        )
      ]
    }
  }
];

const ALL_VIDEO_QUIZ_UNITS = [
  {
    id: 'video_darslik',
    title: "Video Tutorials",
    lessons: VIDEO_DARSLIK_ITEMS.map(item => item.lesson)
  },
  {
    id: 'video_desmos',
    title: 'Desmos Tutorials',
    lessons: DESMOS_TUTORIAL_ITEMS.map(item => item.lesson)
  }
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
    green: 'bg-[#2563eb] shadow-[0_4px_0_#1d4ed8] hover:bg-[#3b82f6] text-white',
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
        className="bg-[#2563eb] h-full rounded-full transition-all duration-300 relative shadow-sm"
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
      title={hearts < 5 ? "Click to recharge!" : "Hearts full"}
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
    <div className="flex items-center gap-1.5 font-black text-orange-500" title="Daily streak">
      <span className="text-2xl animate-bounce">🔥</span>
      <span className="text-base font-extrabold">{streak}</span>
    </div>
  );
}

// Classmate auth is handled by AuthScreen.js and BackendService.js.


// ==========================================
// Module: src/components/TheoryModal.js
// ==========================================

// Nazariya darsi: test boshlanishidan oldin mavzuni tushuntiradi.
// Har bir bo'lim o'z nazariya darsi bilan boshlanadi, keyin testlar ochiladi.
function TheoryModal({ lesson, onComplete, onClose }) {
  const sections = Array.isArray(lesson?.sections) ? lesson.sections : [];
  const [done, setDone] = useState(false);

  const handleAck = () => {
    if (done) return;
    setDone(true);
    onComplete?.(lesson.id, lesson.xp || 10, {
      accuracy: 100,
      gemsEarned: 5,
      kind: 'theory'
    });
    onClose?.();
  };

  return (
    <div className="fixed inset-0 bg-[#f7f7f7] z-50 flex flex-col animate-fade-in">
      <div className="bg-white border-b-2 border-[#e5e5e5] px-4 py-3 flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onClose}
          className="w-9 h-9 rounded-xl bg-gray-100 text-gray-500 font-black text-lg hover:bg-gray-200 transition shrink-0"
          aria-label="Yopish"
        >
          ✕
        </button>
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-widest text-[#1cb0f6]">
            📘 Theory • before the test
          </p>
          <h2 className="text-sm sm:text-base font-black text-gray-800 truncate">{lesson?.title}</h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto overscroll-contain">
        <div className="max-w-2xl mx-auto px-4 py-5 space-y-4 pb-8">
          {sections.map((s, i) => (
            <section
              key={i}
              className="bg-white rounded-3xl border-2 border-[#e5e5e5] p-4 sm:p-5 space-y-2"
            >
              <h3 className="font-black text-gray-800 text-base flex items-start gap-2 leading-snug">
                <span className="w-6 h-6 shrink-0 rounded-lg bg-[#2563eb] text-white text-xs font-black flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <span>{s.heading}</span>
              </h3>
              {s.text && (
                <p className="text-sm font-bold text-gray-600 leading-relaxed">{s.text}</p>
              )}
              {Array.isArray(s.bullets) && s.bullets.length > 0 && (
                <ul className="space-y-1.5 pt-1">
                  {s.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm font-bold text-gray-700 leading-snug">
                      <span className="text-[#2563eb] shrink-0">●</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="bg-[#eef9ff] border-2 border-[#b9e6fe] rounded-3xl p-4">
            <p className="text-sm font-black text-[#0b7fb3]">📝 Are you ready? The next step is testing.</p>
            <p className="text-xs font-bold text-gray-600 mt-1 leading-relaxed">
              Even if you answer incorrectly, the lesson will not stop: the correct answer will be displayed and you will continue.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border-t-2 border-[#e5e5e5] p-4 shrink-0">
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-2">
          <Button3D variant="green" size="lg" className="flex-1" onClick={handleAck}>
            ✅ I understand - go to the test
          </Button3D>
          <Button3D variant="white" size="lg" onClick={onClose}>
            ← Back to the map
          </Button3D>
        </div>
      </div>
    </div>
  );
}


// ==========================================
// Module: src/components/TrophyBadge.js
// ==========================================

// Crisp metallic SVG trophies per material tier & shape (Mis -> Afsona)
function TrophyArt({ tierKey = 'mis', shape = 'cup', size = 'md', locked = false }) {
  const tier = TROPHY_TIERS[tierKey] || TROPHY_TIERS.mis;
  const dims = size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-20 h-20' : 'w-14 h-14';
  const fillMain = locked ? '#d1d5db' : tier.primary;
  const fillDark = locked ? '#9ca3af' : tier.secondary;
  const fillLight = locked ? '#f3f4f6' : tier.highlight;

  return (
    <svg viewBox="0 0 64 64" className={`${dims} shrink-0 drop-shadow-sm`} aria-hidden="true">
      {!locked && (tierKey === 'olmos' || tierKey === 'afsona' || tierKey === 'oltin' || tierKey === 'kumush') && (
        <g fill={fillLight} opacity="0.9">
          <circle cx="11" cy="14" r="2.2" />
          <circle cx="53" cy="16" r="2" />
          <circle cx="51" cy="42" r="1.5" />
        </g>
      )}

      {shape === 'cup' && (
        <g>
          <path d="M16 14 H10 C8 14 7 25 14 29 L18 30" fill="none" stroke={fillDark} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M48 14 H54 C56 14 57 25 50 29 L46 30" fill="none" stroke={fillDark} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M16 10 H48 L44 33 C42 40 37 43 32 43 C27 43 22 40 20 33 Z" fill={fillMain} stroke={fillDark} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M21 14 H29 L27 34 C24 33 22 30 21 24 Z" fill={fillLight} opacity="0.55" />
          <rect x="28" y="43" width="8" height="8" rx="1.5" fill={fillDark} />
          <rect x="20" y="51" width="24" height="6" rx="2.5" fill={fillMain} stroke={fillDark} strokeWidth="2" />
          <polygon points="32,17 34.4,22 39.8,22.7 35.8,26.5 36.8,31.8 32,29.2 27.2,31.8 28.2,26.5 24.2,22.7 29.6,22" fill={fillLight} />
        </g>
      )}

      {shape === 'chalice' && (
        <g>
          <path d="M18 11 H46 C46 27 40 37 32 39 C24 37 18 27 18 11 Z" fill={fillMain} stroke={fillDark} strokeWidth="2.5" />
          <ellipse cx="32" cy="11" rx="14" ry="3.5" fill={fillLight} stroke={fillDark} strokeWidth="2" />
          <path d="M22 17 C23 26 26 32 29 35" fill="none" stroke={fillLight} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          <path d="M29 39 H35 L36 50 H28 Z" fill={fillDark} />
          <ellipse cx="32" cy="52" rx="12" ry="4" fill={fillMain} stroke={fillDark} strokeWidth="2.2" />
          <circle cx="32" cy="24" r="5" fill={fillLight} opacity="0.85" />
        </g>
      )}

      {shape === 'shield' && (
        <g>
          <path d="M32 7 L51 14 V31 C51 43 42 52 32 57 C22 52 13 43 13 31 V14 Z" fill={fillMain} stroke={fillDark} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M32 12 L46 17 V31 C46 40 39 47 32 51 Z" fill={fillLight} opacity="0.28" />
          <polygon points="32,20 35,27 42,27.8 37,32.5 38.2,39.5 32,36 25.8,39.5 27,32.5 22,27.8 29,27" fill={fillLight} stroke={fillDark} strokeWidth="1.2" />
        </g>
      )}

      {shape === 'star' && (
        <g>
          <circle cx="32" cy="30" r="21" fill={fillMain} stroke={fillDark} strokeWidth="2.8" />
          <circle cx="32" cy="30" r="16.5" fill={fillLight} opacity="0.25" />
          <polygon points="32,14 36.6,23.6 47,25 39.4,32.3 41.3,42.6 32,37.7 22.7,42.6 24.6,32.3 17,25 27.4,23.6" fill={fillLight} stroke={fillDark} strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="23" y="51" width="18" height="6" rx="2.5" fill={fillDark} />
        </g>
      )}

      {shape === 'crown' && (
        <g>
          <path d="M11 42 L15 19 L25 30 L32 14 L39 30 L49 19 L53 42 Z" fill={fillMain} stroke={fillDark} strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="12" y="42" width="40" height="9" rx="3" fill={fillDark} />
          <circle cx="15" cy="17" r="3" fill={fillLight} stroke={fillDark} strokeWidth="1.5" />
          <circle cx="32" cy="12" r="3.6" fill={fillLight} stroke={fillDark} strokeWidth="1.5" />
          <circle cx="49" cy="17" r="3" fill={fillLight} stroke={fillDark} strokeWidth="1.5" />
          <circle cx="32" cy="34" r="3.5" fill={fillLight} />
        </g>
      )}

      {shape === 'diamond' && (
        <g>
          <polygon points="21,12 43,12 54,26 32,54 10,26" fill={fillMain} stroke={fillDark} strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="21,12 43,12 38,26 26,26" fill={fillLight} opacity="0.7" />
          <polygon points="26,26 38,26 32,54" fill={fillLight} opacity="0.35" />
          <line x1="10" y1="26" x2="54" y2="26" stroke={fillDark} strokeWidth="1.8" />
        </g>
      )}
    </svg>
  );
}

// Compact badge resolved automatically from trophyId OR gems threshold
function TrophyBadgePill({ trophyId = null, gems = 0, compact = false }) {
  const trophy = findTrophyById(trophyId) || getCurrentTrophyForGems(gems);
  if (!trophy) return null;
  const tier = TROPHY_TIERS[trophy.tierKey] || TROPHY_TIERS.mis;

  return (
    <span
      title={`${trophy.name} (${trophy.requiredGems.toLocaleString()} 💎)`}
      className={`inline-flex items-center gap-1 rounded-full border font-black whitespace-nowrap ${tier.badgeBg} ${
        compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-[11px]'
      }`}
    >
      <span>{trophy.emoji}</span>
      <span className="truncate max-w-[140px]">{trophy.name}</span>
    </span>
  );
}


// ==========================================
// Module: src/components/AuthScreen.js
// ==========================================

const AVATARS = ['🦊', '🦁', '🦉', '🐼', '🐨', '🐯', '🚀', '⭐'];

const FEATURES = [
  { icon: '🗺️', title: "45 lessons and maps", text: "Each lesson with 7 questions, explanation and theory." },
  { icon: '🏫', title: "School mode", text: "Daily grade, GPA and subject ranking in one place." },
  { icon: '📅', title: "Quarter test", text: "A 50-question algebra test from the 160-question bank." }
];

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
  const inFlightRef = useRef(false);

  const isCloud = BackendService.isCloudConfigured();

  const switchMode = (nextMode) => {
    if (submitting || inFlightRef.current) return;
    setMode(nextMode);
    setErrorMsg('');
    setInfoMsg('');
  };

  const handleGuest = () => {
    if (submitting || inFlightRef.current) return;
    const guest = BackendService.createGuestProfile({ name, avatar });
    onAuthenticated(guest);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || inFlightRef.current) return;

    setErrorMsg('');
    setInfoMsg('');

    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setErrorMsg("Please enter a valid Gmail/email address.");
      return;
    }

    if (mode === 'register') {
      if (name.trim().length < 2) {
        setErrorMsg("The name must contain at least 2 letters.");
        return;
      }
      if (password.length < 6) {
        setErrorMsg("Password must be at least 6 characters long.");
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg("Passwords do not match! Enter the same password in both fields.");
        return;
      }
    } else if (!password) {
      setErrorMsg("Enter the password.");
      return;
    }

    inFlightRef.current = true;
    setSubmitting(true);
    try {
      if (mode === 'register') {
        const res = await BackendService.register({
          name,
          email: cleanEmail,
          password,
          avatar
        });
        if (res.needsEmailConfirmation) {
          setInfoMsg(
            `Registration is successful! ${res.email} click the confirmation link in your email or select "Log in as a guest" below.`
          );
          setMode('login');
          setPassword('');
          setConfirmPassword('');
          return;
        }
        onAuthenticated(res.profile);
      } else {
        const profile = await BackendService.login({ email: cleanEmail, password });
        onAuthenticated(profile);
      }
    } catch (err) {
      setErrorMsg(err?.message || "Login failed.");
    } finally {
      inFlightRef.current = false;
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-2xl border-2 border-gray-200 bg-white font-bold text-sm text-gray-800 placeholder:text-gray-400 focus:border-[#1cb0f6] focus:ring-4 focus:ring-sky-100 outline-none transition';

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eff6ff] via-white to-[#e8f6ff] flex items-center justify-center p-4 py-8">
      <div className="w-full max-w-5xl grid lg:grid-cols-[1.05fr_1fr] gap-6 lg:gap-10 items-center animate-fade-in">
        {/* Brend paneli */}
        <div className="hidden lg:block">
          <div className="inline-flex items-center gap-3 mb-5">
            <div className="w-14 h-14 rounded-2xl bg-[#2563eb] flex items-center justify-center text-white font-black text-3xl shadow-[0_4px_0_#1d4ed8]">
              ∑
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight text-gray-900 leading-none">DuoMath</h1>
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#2563eb] mt-1">
                Study like a game
              </p>
            </div>
          </div>

          <h2 className="text-4xl font-black leading-tight text-gray-900">
            Math <span className="text-[#1cb0f6]">diary</span> make it a habit.
          </h2>
          <p className="mt-3 text-sm font-bold text-gray-500 max-w-md">
            Lessons, tests, quarterly exams and school grades - all in one app. Get XP and Diamonds for every correct answer.
          </p>

          <div className="mt-7 space-y-3">
            {FEATURES.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 bg-white/80 backdrop-blur border-2 border-white shadow-[0_6px_24px_-12px_rgba(15,23,42,0.35)] rounded-2xl px-4 py-3"
              >
                <span className="text-2xl leading-none">{item.icon}</span>
                <div>
                  <p className="text-sm font-black text-gray-800">{item.title}</p>
                  <p className="text-xs font-bold text-gray-500 mt-0.5">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kirish kartasi */}
        <div className="w-full max-w-md mx-auto bg-white rounded-[28px] border-2 border-gray-100 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.28)] p-6 sm:p-7">
          <div className="flex flex-col items-center text-center mb-5 lg:hidden">
            <div className="w-14 h-14 rounded-2xl bg-[#2563eb] flex items-center justify-center text-white font-black text-3xl shadow-[0_4px_0_#1d4ed8] mb-3">
              ∑
            </div>
            <h1 className="text-2xl font-black tracking-tight text-gray-900">DuoMath</h1>
            <p className="text-xs font-bold text-gray-400 mt-1">Math • Tests • School grades</p>
          </div>

          <div className="hidden lg:block mb-5">
            <h3 className="text-xl font-black text-gray-900">Welcome!</h3>
            <p className="text-xs font-bold text-gray-400 mt-1">Sign in or create an account to continue.</p>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black border mb-5 ${
              isCloud
                ? 'bg-blue-50 text-blue-700 border-blue-200'
                : 'bg-amber-50 text-amber-700 border-amber-200'
            }`}
          >
            <span>{isCloud ? '☁️' : '📴'}</span>
            <span>{isCloud ? "Cloud base is connected" : "No cloud - guest mode works"}</span>
          </span>

          {/* Rejim tugmalari */}
          <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-gray-100 rounded-2xl mb-5">
            <button
              type="button"
              disabled={submitting}
              onClick={() => switchMode('login')}
              className={`py-2.5 rounded-xl font-black text-sm transition disabled:opacity-60 ${
                mode === 'login' ? 'bg-white text-[#1cb0f6] shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Log in
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => switchMode('register')}
              className={`py-2.5 rounded-xl font-black text-sm transition disabled:opacity-60 ${
                mode === 'register' ? 'bg-white text-[#2563eb] shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Sign up
            </button>
          </div>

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

          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-[11px] font-black uppercase text-gray-500 mb-1.5 tracking-wider">
                    Your name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="For example: Shahjahan"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black uppercase text-gray-500 mb-1.5 tracking-wider">
                    Choose an avatar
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
              <label className="block text-[11px] font-black uppercase text-gray-500 mb-1.5 tracking-wider">
                Gmail address
              </label>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@gmail.com"
                className={inputClass}
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-[11px] font-black uppercase text-gray-500 tracking-wider">Password</label>
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="text-[11px] font-black text-[#1cb0f6] hover:underline"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className={inputClass}
              />
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-[11px] font-black uppercase text-gray-500 mb-1.5 tracking-wider">
                  Re-enter the password
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat the password"
                  className={`${inputClass} ${
                    confirmPassword && confirmPassword !== password
                      ? 'border-[#ff4b4b] bg-red-50/40'
                      : 'focus:border-[#2563eb]'
                  }`}
                />
              </div>
            )}

            <div className="pt-1">
              <Button3D
                type="submit"
                variant={mode === 'register' ? 'green' : 'blue'}
                size="lg"
                className="w-full"
                disabled={submitting}
              >
                {submitting
                  ? "Loading..."
                  : mode === 'register'
                  ? "Create an account"
                  : "Log in"}
              </Button3D>
            </div>
          </form>

          {/* Mehmon rejimi: akkaunt shart emas */}
          <div className="mt-5 pt-5 border-t-2 border-dashed border-gray-200">
            <Button3D variant="white" size="lg" onClick={handleGuest} className="w-full" disabled={submitting}>
              🚀 Login as a guest
            </Button3D>
            <p className="text-[11px] font-bold text-gray-400 text-center mt-2.5 leading-relaxed">
              No password required. The results are saved in this browser.
            </p>
          </div>
        </div>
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
          {question.mathPlain ? "Choose the correct answer" : "SAT Multiple Choice"}
        </span>
        <h3 className="text-2xl font-black text-gray-800 mt-1">
          {question.promptEn || question.question}
        </h3>
        {question.promptEn && question.promptEn !== question.question && (
          <p className="text-sm font-bold text-gray-400 mt-1">{question.question}</p>
        )}
        {question.math && (
          <div className={`mt-4 p-5 bg-gray-50 rounded-2xl border-2 border-gray-100 flex items-center justify-center ${question.mathPlain ? "text-center" : ""}`}>
            {question.mathPlain ? (
              <p className="text-xl sm:text-2xl font-extrabold text-gray-800 leading-snug">{question.math}</p>
            ) : (
              <SafeMath tex={question.math} inline={false} className="text-2xl text-blue-700 font-extrabold" />
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        {question.options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          let cardStyle = "bg-white border-2 border-gray-200 shadow-[0_4px_0_#e5e5e5] hover:bg-gray-50 text-gray-700";

          if (answerStatus !== null) {
            if (opt.correct) {
              cardStyle = "bg-[#dbeafe] border-2 border-[#2563eb] shadow-[0_4px_0_#1d4ed8] text-[#1d4ed8]";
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
                {opt.isPlainText ? (
                  <span className="text-base font-extrabold leading-snug">{opt.text}</span>
                ) : (
                  <SafeMath tex={opt.text} />
                )}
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
      ? "#2563eb"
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
        <span className="text-xs uppercase tracking-widest font-black text-[#2563eb]">
          Fill in the formula
        </span>
        <h3 className="text-2xl font-black text-gray-800 mt-1">
          {question.promptEn || question.question}
        </h3>
        {question.promptEn && question.promptEn !== question.question && (
          <p className="text-sm font-bold text-gray-400 mt-1">{question.question}</p>
        )}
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
        title={selectedOption && answerStatus === null ? "Click to clear" : ""}
      >
        <SafeMath
          tex={combinedFormula}
          inline={false}
          className="text-2xl text-gray-800 font-extrabold"
        />
        {answerStatus === null && (
          <span className="text-[11px] font-bold text-gray-400">
            {selectedOption
              ? "Click on the formula to select or clear another option"
              : "Choose the appropriate expression instead of □ from the buttons below"}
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
  onWrongPairMatch,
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
  const [mismatchHint, setMismatchHint] = useState(null);
  const reportedWrongRef = React.useRef(new Set());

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

    // Switching between two chips of the same language isn't a translation error
    if (selectedChip.lang === chip.lang) {
      setSelectedChip(chip);
      return;
    }

    // Match validation
    if (selectedChip.pairId === chip.pairId) {
      sound.playCorrect();
      setMismatchHint(null);
      onPairMatched(chip.pairId);
      setSelectedChip(null);
    } else {
      sound.playIncorrect();
      const enChip = selectedChip.lang === 'en' ? selectedChip : chip;
      const rightPair = question.pairs.find(p => p.en === enChip.pairId);
      if (rightPair) {
        setMismatchHint({
          en: rightPair.en,
          uz: rightPair.uz,
          wrongIds: [selectedChip.id, chip.id]
        });
        if (!reportedWrongRef.current.has(rightPair.en)) {
          reportedWrongRef.current.add(rightPair.en);
          onWrongPairMatch?.(rightPair);
        }
      }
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
          {question.promptEn || question.question || "Match each term with its meaning:"}
        </h3>
        {question.promptEn && question.promptEn !== question.question && (
          <p className="text-sm font-bold text-gray-400 mt-1">{question.question}</p>
        )}
      </div>

      {mismatchHint && (
        <div className="p-3.5 rounded-2xl bg-[#fff0f0] border-2 border-[#ffb8b8] text-sm font-bold text-[#cc2929] flex items-start gap-2.5">
          <span className="text-lg leading-none">💡</span>
          <div>
            <p className="font-black">Did not match - added to the Review list!</p>
            <p className="text-xs text-gray-700 mt-0.5">
              Correct answer: <span className="font-black text-gray-900">{mismatchHint.en}</span> ={" "}
              <span className="font-black text-[#2563eb]">{mismatchHint.uz}</span>
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 pt-2">
        {chips.map(chip => {
          const isMatched = matchedPairs.includes(chip.pairId);
          const isSelected = selectedChip?.id === chip.id;
          const isWrongFlash = mismatchHint?.wrongIds?.includes(chip.id);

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
                  : isWrongFlash
                  ? "bg-[#ffdfe0] border-[#ff4b4b] shadow-[0_4px_0_#ea2b2b] text-[#cc2929]"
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

function WrongExplanationCard({ question, selectedOption, en = false }) {
  if (!question) return null;

  const isMC = question.type === EXERCISE_TYPES.SAT_MC;
  const isFB = question.type === EXERCISE_TYPES.FORMULA_BUILDER;
  const isGL = question.type === EXERCISE_TYPES.GLOSSARY_MATCH;

  const correctOpt = isMC ? question.options?.find(o => o.correct) : null;
  const pickedOpt = isMC && selectedOption !== null ? question.options?.[selectedOption] : null;
  const completedFormula = isFB
    ? `${question.formulaPrefix || ""}\\color{#1d4ed8}{\\boxed{${question.formulaSlotCorrect || ""}}}${question.formulaSuffix || ""}`
    : "";

  return (
    <div className="mt-5 p-4 sm:p-5 rounded-2xl bg-[#fff8e6] border-2 border-[#ffd43b] text-left space-y-3 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="text-xl leading-none">💡</span>
        <h4 className="font-black text-sm sm:text-base uppercase tracking-wider text-[#b37400]">
          {en ? 'Explanation and correct solution' : "Example Explanation and Correct Solution"}
        </h4>
      </div>

      {isMC && (
        <div className="space-y-2 text-sm">
          {question.math && (
            <div className="p-2.5 bg-white rounded-xl border border-amber-200 flex items-center gap-2 flex-wrap">
              <span className="text-xs font-black text-gray-500 uppercase">{en ? 'Given:' : "Given:"}</span>
              <SafeMath tex={question.math} className="text-blue-700 font-extrabold" />
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {pickedOpt && (
              <div className="p-2.5 bg-[#fff0f0] border border-[#ffb8b8] rounded-xl">
                <span className="block text-[11px] font-black uppercase text-[#cc2929]">{en ? 'Your answer:' : "Your answer:"}</span>
                <div className="font-bold text-[#cc2929] mt-0.5">
                  {pickedOpt.isPlainText ? pickedOpt.text : <SafeMath tex={pickedOpt.text} />}
                </div>
              </div>
            )}
            {correctOpt && (
              <div className="p-2.5 bg-[#eff6ff] border border-[#93c5fd] rounded-xl">
                <span className="block text-[11px] font-black uppercase text-[#1d4ed8]">{en ? 'Correct answer:' : "Correct answer:"}</span>
                <div className="font-bold text-[#1d4ed8] mt-0.5">
                  {correctOpt.isPlainText ? correctOpt.text : <SafeMath tex={correctOpt.text} />}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {isFB && (
        <div className="space-y-2">
          {selectedOption && (
            <p className="text-xs font-bold text-[#cc2929]">
              {en ? 'You picked:' : "You have chosen:"} <SafeMath tex={selectedOption} />
            </p>
          )}
          <div className="p-3 bg-[#eff6ff] border border-[#93c5fd] rounded-xl flex flex-col items-center">
            <span className="text-[11px] font-black uppercase text-[#1d4ed8] self-start mb-1">
              {en ? 'Complete formula:' : "The exact formula is:"}
            </span>
            <SafeMath tex={completedFormula} inline={false} className="text-lg font-extrabold text-[#1d4ed8]" />
          </div>
        </div>
      )}

      {isGL && Array.isArray(question.pairs) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-white p-3 rounded-xl border border-amber-200">
          {question.pairs.map((p, i) => (
            <div key={i} className="text-xs font-bold text-gray-700">
              <span className="text-gray-900 font-black">{p.en}</span> — {p.uz}
            </div>
          ))}
        </div>
      )}

      {question.explanation && (
        <div className="p-3 bg-white rounded-xl border border-amber-200">
          <span className="block text-[11px] font-black uppercase text-[#b37400] mb-0.5">
            {en ? 'Step-by-step explanation:' : "Step by step explanation:"}
          </span>
          <p className="text-sm font-bold text-gray-700 leading-relaxed">{question.explanation}</p>
        </div>
      )}
    </div>
  );
}

function LessonModal({
  lesson,
  sessionQuestions,
  poolSize,
  hearts,
  gems = 0,
  isReviewMode = false,
  raceOutcome = null,
  onOpenLeaderboard = null,
  onOpenWorld2 = null,
  onClose,
  onComplete,
  onLoseHeart,
  onRefillHearts,
  onRecordMistake,
  onReviewCorrect,
  onPlayAnotherRound,
  onAntiCheatKick = null,
  testLang = 'uz'
}) {
  // Testlar uchun butun oyna ingliz tilida ko‘rinadi (tanlov: uz / en).
  const enTest = testLang === 'en' && Boolean(lesson?.isTest);
  const examMode = lesson?.examMode || null; // 'gate' | 'jump' | null
  const isExamMode = examMode === 'gate' || examMode === 'jump';
  const isJumpStrict = examMode === 'jump';
  const isAntiCheat = Boolean(lesson?.antiCheat);

  // True FIFO Queue for Error Review (Xatolar ustida ishlash)
  const [queue, setQueue] = useState(() => [...(sessionQuestions || lesson.questions)]);
  const [stepCount, setStepCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [answerStatus, setAnswerStatus] = useState(null); // null, 'correct', 'wrong'
  const [finished, setFinished] = useState(false);
  const [examFailed, setExamFailed] = useState(null);
  const [antiCheatArmed, setAntiCheatArmed] = useState(!isAntiCheat);
  const [kickedOut, setKickedOut] = useState(null);
  const [showInDomExitConfirm, setShowInDomExitConfirm] = useState(false);
  const [stats, setStats] = useState({ correct: 0, total: 0 });

  const statsRef = useRef(stats);
  statsRef.current = stats;

  // Anti-Cheat watcher: immediately expels user from exam if they leave the page/tab/app
  useEffect(() => {
    if (!isAntiCheat || !antiCheatArmed || finished || examFailed || kickedOut) return;

    let blurTimer = null;
    const triggerKick = (reasonLabel) => {
      if (blurTimer) clearTimeout(blurTimer);
      setShowInDomExitConfirm(false);
      sound.playWarningAlarm();
      setKickedOut(prev => {
        if (prev) return prev;
        const payload = {
          reason: reasonLabel,
          answeredCount: statsRef.current.total,
          correctCount: statsRef.current.correct
        };
        onAntiCheatKick?.(lesson.id, payload);
        return payload;
      });
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        triggerKick("You've switched to another tab or app");
      }
    };

    const onWindowBlur = () => {
      if (blurTimer) clearTimeout(blurTimer);
      blurTimer = setTimeout(() => {
        if (!document.hasFocus() || document.visibilityState === 'hidden') {
          triggerKick("You left the exam window");
        }
      }, 150);
    };

    const onPageHide = () => {
      triggerKick("You have left the page");
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onWindowBlur);
    window.addEventListener('pagehide', onPageHide);

    return () => {
      if (blurTimer) clearTimeout(blurTimer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('blur', onWindowBlur);
      window.removeEventListener('pagehide', onPageHide);
    };
  }, [isAntiCheat, antiCheatArmed, finished, examFailed, kickedOut, lesson?.id, onAntiCheatKick]);

  const currentQ = queue[0];
  const initialTotal = (sessionQuestions || lesson.questions).length;
  const solvedCount = initialTotal - queue.length;
  const answeredThisStep = answerStatus === 'correct' || (isExamMode && answerStatus === 'wrong');
  const progressPercent = Math.min(
    100,
    Math.round(((solvedCount + (answeredThisStep ? 1 : 0)) / Math.max(1, initialTotal)) * 100)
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
      if (isReviewMode) {
        onReviewCorrect?.(currentQ);
      }
    } else {
      if (isReviewMode) {
        sound.playWarningAlarm();
      } else {
        sound.playIncorrect();
      }
      setAnswerStatus("wrong");
      if (!isExamMode) {
        onRecordMistake?.(currentQ, currentQ.lessonId || lesson.id, { missedPair: currentQ.missedPair });
        // «Kechirimli» (forgiving) rejimda xatolar «uncha yomon emas»:
        // javob aytib davom etiladi, yurak yo‘qotilmaydi.
        if (!isReviewMode && !lesson?.forgiving) {
          onLoseHeart();
        }
      }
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
    if (isExamMode) {
      if (isJumpStrict && answerStatus === "wrong") {
        setExamFailed({
          reason: "jump_mistake",
          correct: stats.correct,
          total: initialTotal,
          required: initialTotal
        });
        return;
      }

      const nextQueue = queue.slice(1);
      setQueue(nextQueue);

      if (nextQueue.length === 0) {
        const required = lesson.passRequired || Math.min(initialTotal, 8);
        if (stats.correct < required) {
          setExamFailed({
            reason: "gate_score",
            correct: stats.correct,
            total: initialTotal,
            required
          });
          return;
        }
        const accuracy = Math.round((stats.correct / Math.max(1, initialTotal)) * 100);
        const gemsEarned = Number(lesson.gemsReward ?? 50);
        setFinished({ accuracy, gemsEarned, passedExam: true });
        sound.playFanfare();
        if (window.confetti) {
          window.confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
        }
        onComplete(lesson.id, lesson.xp, {
          accuracy,
          gemsEarned,
          kind: lesson.kind,
          passedExam: true,
          examMode
        });
        return;
      }
    } else if (answerStatus === "correct") {
      const nextQueue = queue.slice(1);
      setQueue(nextQueue);

      if (nextQueue.length === 0) {
        const accuracy = Math.round((stats.correct / Math.max(1, stats.total)) * 100);
        const baseGems = isReviewMode ? 10 : lesson.kind === "chest" ? 40 : 15;
        const accuracyBonus = accuracy === 100 ? (lesson.kind === "chest" ? 10 : 5) : 0;
        const gemsEarned = baseGems + accuracyBonus;
        setFinished({ accuracy, gemsEarned });
        sound.playFanfare();
        if (window.confetti) {
          window.confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
        }
        onComplete(lesson.id, lesson.xp, { accuracy, gemsEarned, kind: lesson.kind });
        return;
      }
    } else if (lesson?.forgiving) {
      // «Javobni aytamiz, keyin davom etamiz» rejimi: xato savol qaytarilmaydi,
      // to‘g‘ri javob va izoh ko‘rsatiladi, test esa davom etadi.
      const nextQueue = queue.slice(1);
      setQueue(nextQueue);

      if (nextQueue.length === 0) {
        const total = Math.max(1, stats.total);
        const accuracy = Math.round((stats.correct / total) * 100);
        const gemsEarned = lesson.kind === "chest" ? 40 : 15;
        setFinished({ accuracy, gemsEarned });
        sound.playFanfare();
        if (window.confetti) {
          window.confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
        }
        onComplete(lesson.id, lesson.xp, { accuracy, gemsEarned, kind: lesson.kind });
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
      if (finished || examFailed || kickedOut || !antiCheatArmed || (!isReviewMode && !isExamMode && hearts <= 0)) return;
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
  }, [answerStatus, currentQ, selectedOption, matchedPairs, queue, finished, examFailed, kickedOut, antiCheatArmed, hearts, isCheckDisabled, isExamMode]);

  // Pre-Exam Anti-Cheat Rules Confirmation Screen
  if (isAntiCheat && !antiCheatArmed && !kickedOut && !finished) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-20 h-20 rounded-2xl bg-amber-100 border-4 border-amber-300 text-4xl flex items-center justify-center mb-5 shadow-sm">
          🛡️
        </div>
        <span className="text-xs font-black uppercase tracking-widest bg-red-100 text-[#cc2929] px-3 py-1 rounded-full mb-3">
          Strict Control • Anti-Cheat Active
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-800 mb-2">
          {lesson.title}
        </h2>
        <p className="text-sm font-bold text-gray-500 max-w-md mb-5">
          Familiarize yourself with the rules of the weekly 5-hour exam - it is forbidden to leave the site after it starts:
        </p>

        <div className="w-full max-w-md bg-red-50 border-2 border-red-200 rounded-2xl p-4 text-left space-y-2.5 mb-6 text-xs sm:text-sm font-bold text-gray-700">
          <p className="flex items-start gap-2">
            <span className="shrink-0">🚫</span>
            <span>If you switch to another tab, minimize the browser or go to an application like ChatGPT / Telegram / Calculator — <strong>you will be removed from the test immediately!</strong></span>
          </p>
          <p className="flex items-start gap-2">
            <span className="shrink-0">🔒</span>
            <span>In case of expulsion, your 5-hour attempt for this week will be closed and you will not be able to re-enter.</span>
          </p>
          <p className="flex items-start gap-2">
            <span className="shrink-0">📝</span>
            <span>Jami {initialTotal} a difficult question. Get started when you're ready!</span>
          </p>
        </div>

        <div className="w-full max-w-sm space-y-3">
          <Button3D variant="green" size="lg" onClick={() => setAntiCheatArmed(true)}>
            🛡️ Got it - Start Exam
          </Button3D>
          <Button3D variant="outline" size="lg" onClick={onClose}>
            ← Go back
          </Button3D>
        </div>
      </div>
    );
  }

  // Anti-Cheat Expelled / Disqualified Screen
  if (kickedOut) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-24 h-24 rounded-full bg-[#ffdfe0] border-4 border-[#ff4b4b] text-5xl flex items-center justify-center mb-5 shadow-md animate-bounce">
          🚨
        </div>
        <span className="text-xs font-black uppercase tracking-widest bg-[#ff4b4b] text-white px-3 py-1 rounded-full mb-3">
          Anti-Cheating • Test Stopped
        </span>
        <h2 className="text-3xl font-black text-[#cc2929] mb-2">
          You failed the exam!
        </h2>
        <p className="text-gray-600 font-bold max-w-md mb-5">
          Reason: <span className="text-gray-900 font-black">{kickedOut.reason}</span>. Your attempt for this week has been canceled because you are not allowed to leave the site during the exam.
        </p>

        <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl px-6 py-4 mb-6 flex items-center gap-6">
          <div>
            <span className="block text-[10px] font-black uppercase text-gray-400">Solved</span>
            <span className="text-2xl font-black text-gray-700">{kickedOut.answeredCount} / {initialTotal}</span>
          </div>
          <div className="h-8 w-0.5 bg-gray-200" />
          <div>
            <span className="block text-[10px] font-black uppercase text-gray-400">Earned XP</span>
            <span className="text-2xl font-black text-[#ff4b4b]">0 XP</span>
          </div>
        </div>

        <div className="w-full max-w-sm">
          <Button3D variant="red" size="lg" onClick={onClose}>
            🗺️ Back to main page
          </Button3D>
        </div>
      </div>
    );
  }

  // Immediate stop when hearts reach 0 mid-lesson (not applied in Review or Gate/Jump exams)
  if (!finished && !examFailed && !isReviewMode && !isExamMode && hearts <= 0) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-24 h-24 rounded-full bg-[#ffdfe0] border-4 border-[#ffb8b8] text-5xl flex items-center justify-center mb-5 shadow-sm">
          💔
        </div>
        <h2 className="text-3xl font-black text-[#ff4b4b] mb-2">Your lives are gone!</h2>
        <p className="text-gray-600 font-bold max-w-md mb-5">
          Recover souls to continue the lesson or go back to the lesson map to read the rules.
        </p>

        {answerStatus === "wrong" && currentQ?.explanation && (
          <div className="max-w-md w-full bg-[#fff5f5] border-2 border-[#ffc9c9] rounded-2xl p-4 mb-6 text-left">
            <p className="text-xs font-black uppercase tracking-wider text-[#e03131] mb-1">
              Last error comment:
            </p>
            <p className="text-sm font-bold text-gray-700">{currentQ.explanation}</p>
          </div>
        )}

        <div className="w-full max-w-sm space-y-3">
          {onRefillHearts && (
            <Button3D variant="green" size="lg" onClick={handleRefillAndContinue}>
              ❤️ Recover souls for free (5 ❤️)
            </Button3D>
          )}
          <Button3D variant="outline" size="lg" onClick={onClose}>
            🗺️ Leaving the class
          </Button3D>
        </div>
      </div>
    );
  }

  // Exam Failed Screen (Strict 10/10 Jump Test or 80%+ Gate Exam)
  if (examFailed) {
    const isJumpFail = examFailed.reason === "jump_mistake";
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-24 h-24 rounded-full bg-[#ffdfe0] border-4 border-[#ffb8b8] text-5xl flex items-center justify-center mb-5 shadow-sm">
          {isJumpFail ? "⚡" : "🛡️"}
        </div>
        <span className="text-xs font-black uppercase tracking-widest bg-[#ffdfe0] text-[#cc2929] px-3 py-1 rounded-full mb-3">
          {isJumpFail ? "10/10 Jump Condition Failed" : "Final Exam Failed"}
        </span>
        <h2 className="text-3xl font-black text-gray-800 mb-2">
          {isJumpFail ? "Error - jump aborted!" : "It was a little short!"}
        </h2>
        <p className="text-gray-600 font-bold max-w-md mb-6">
          {isJumpFail
            ? `All 10 questions (10/10 — 0 mistakes) must be answered correctly to unlock the next section in the jumping test. You ${examFailed.correct} You made a mistake after one correct answer.`
            : `At least to open the next section ${examFailed.required}/${examFailed.total} correct answer is required. Your result: ${examFailed.correct}/${examFailed.total}. Review the earlier lessons and try again!`}
        </p>

        <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl px-6 py-4 mb-6 flex items-center gap-6">
          <div>
            <span className="block text-[10px] font-black uppercase text-gray-400">Your result</span>
            <span className="text-2xl font-black text-[#ff4b4b]">
              {examFailed.correct} / {examFailed.total}
            </span>
          </div>
          <div className="h-8 w-0.5 bg-gray-200" />
          <div>
            <span className="block text-[10px] font-black uppercase text-gray-400">Required</span>
            <span className="text-2xl font-black text-[#2563eb]">
              {examFailed.required} / {examFailed.total}
            </span>
          </div>
        </div>

        <div className="w-full max-w-sm space-y-3">
          {onPlayAnotherRound && (
            <Button3D variant="blue" size="lg" onClick={onPlayAnotherRound}>
              🔄 Retry with 10 new questions
            </Button3D>
          )}
          <Button3D variant="outline" size="lg" onClick={onClose}>
            🗺️ Back to lessons
          </Button3D>
        </div>
      </div>
    );
  }

  // Victory Complete Screen
  if (finished) {
    const accuracy = finished?.accuracy ?? Math.round((stats.correct / Math.max(1, stats.total)) * 100);
    const gemsEarned = finished?.gemsEarned ?? (isReviewMode ? 10 : lesson.kind === "chest" ? 40 : 15);
    const unlockedNewWorld = Boolean(finished?.passedExam);
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-24 h-24 rounded-full bg-[#ffc800] text-white text-5xl flex items-center justify-center mb-6 shadow-[0_6px_0_#e6a800]">
          {unlockedNewWorld ? "🔥" : "🏆"}
        </div>
        <h2 className="text-3xl font-black text-[#2563eb] mb-2">
          {unlockedNewWorld
            ? "Congratulations! New Section Opened!"
            : isReviewMode
            ? "Review Completed!"
            : enTest
            ? "Test finished!"
            : "Lesson Completed!"}
        </h2>
        <p className="text-gray-500 font-bold mb-2">
          {unlockedNewWorld
            ? "You have passed the test! The Deep Algebra & SAT Pro section is now fully open to you."
            : isReviewMode
            ? `Great! You ${initialTotal} You have reworked the wrong question.`
            : enTest
            ? `You answered ${initialTotal} questions in «${lesson.title}».`
            : `You ${lesson.title} in class ${initialTotal} you did the exercise!`}
        </p>
        {poolSize > initialTotal && (
          <p className="text-xs font-extrabold text-[#1cb0f6] bg-blue-50 px-3 py-1 rounded-full mb-5">
            In the topic pool {poolSize} there is a question - the next one will have new ones!
          </p>
        )}

        {/* Stats Summary */}
        <div className="grid grid-cols-3 gap-3 mb-5 w-full max-w-md">
          <div className="bg-amber-50 border-2 border-amber-200 p-3.5 rounded-2xl">
            <span className="text-[11px] uppercase font-black text-amber-500">XP</span>
            <p className="text-xl sm:text-2xl font-black text-amber-600">+{lesson.xp}</p>
          </div>
          <div className="bg-sky-50 border-2 border-sky-200 p-3.5 rounded-2xl">
            <span className="text-[11px] uppercase font-black text-[#1cb0f6]">{enTest ? 'Gems' : "Diamonds"}</span>
            <p className="text-xl sm:text-2xl font-black text-[#1cb0f6]">+{gemsEarned} 💎</p>
          </div>
          <div className="bg-blue-50 border-2 border-blue-200 p-3.5 rounded-2xl">
            <span className="text-[11px] uppercase font-black text-blue-500">{enTest ? 'Accuracy' : "Accuracy"}</span>
            <p className="text-xl sm:text-2xl font-black text-blue-600">{accuracy}%</p>
          </div>
        </div>

        {/* Live Leaderboard Race Motivation Feedback */}
        {raceOutcome && raceOutcome.totalCount > 1 && (
          <div
            className={`w-full max-w-md mb-6 p-4 rounded-2xl border-2 text-left space-y-1.5 ${
              raceOutcome.overtaken?.length > 0
                ? 'bg-[#eff6ff] border-[#93c5fd]'
                : 'bg-[#eef9ff] border-[#84d8ff]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-500">
                🏁 Weekly League Race
              </span>
              <span className="text-xs font-black px-2 py-0.5 rounded-full bg-white border border-gray-200 text-gray-700">
                #{raceOutcome.newRank}-place
              </span>
            </div>

            {raceOutcome.overtaken && raceOutcome.overtaken.length > 0 ? (
              <p className="text-sm font-black text-[#1d4ed8]">
                🚀 Love it! You {raceOutcome.overtaken.slice(0, 2).map(u => `${u.avatar} ${u.name}`).join(', ')}
                {raceOutcome.overtaken.length > 2 ? ` and again ${raceOutcome.overtaken.length - 2} people` : ''}overtaking{' '}
                {raceOutcome.newRank}- you have been promoted!
              </p>
            ) : raceOutcome.newRank === 1 ? (
              <p className="text-sm font-black text-[#1d4ed8]">
                👑 You are number 1!
                {raceOutcome.secondPlace
                  ? ` ${raceOutcome.secondPlace.avatar} ${raceOutcome.secondPlace.name} dan +${raceOutcome.secondPlace.xpLead} XP ahead!`
                  : ''}
              </p>
            ) : (
              <p className="text-sm font-black text-[#0369a1]">
                📊 You are now {raceOutcome.newRank}- you are in place - you are actively moving forward in the race!
              </p>
            )}

            {raceOutcome.nextTarget && (
              <p className="text-xs font-bold text-gray-600">
                🎯 Next place ({raceOutcome.nextTarget.rank}- place - {raceOutcome.nextTarget.avatar}{' '}
                {raceOutcome.nextTarget.name}) again for{' '}
                <span className="font-black text-[#1cb0f6]">{raceOutcome.nextTarget.xpNeeded} XP</span> must!
              </p>
            )}

            {onOpenLeaderboard && (
              <button
                type="button"
                onClick={onOpenLeaderboard}
                className="text-xs font-black text-[#1cb0f6] hover:underline pt-0.5 inline-block"
              >
                🏆 View overall rating →
              </button>
            )}
          </div>
        )}

        <div className="w-full max-w-sm space-y-3">
          {unlockedNewWorld && onOpenWorld2 && (
            <Button3D variant="green" size="lg" onClick={onOpenWorld2}>
              🔥 Jump to Deep Algebra & SAT Pro
            </Button3D>
          )}
          {!unlockedNewWorld && onPlayAnotherRound && (
            <Button3D variant="blue" size="lg" onClick={onPlayAnotherRound}>
              🔄 More {initialTotal} a new question
            </Button3D>
          )}
          <Button3D variant={unlockedNewWorld ? "outline" : "green"} size="lg" onClick={onClose}>
            {enTest ? 'Continue' : "Continue"}
          </Button3D>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col justify-between">
      {/* Top Bar with Progress & Hearts */}
      <div className="max-w-3xl w-full mx-auto px-4 py-4 flex items-center gap-4 relative">
        <button
          onClick={() => {
            if (isAntiCheat) {
              setShowInDomExitConfirm(true);
            } else if (confirm(enTest ? "Leave the test? Your current result will not be saved." : "Do you want to leave class? Current results are not saved.")) {
              onClose();
            }
          }}
          className="text-gray-400 hover:text-gray-600 font-black text-2xl p-1"
        >
          ✕
        </button>

        {showInDomExitConfirm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl border-2 border-red-200 max-w-sm w-full p-6 text-center space-y-4 shadow-2xl">
              <div className="text-3xl">⚠️</div>
              <h3 className="text-lg font-black text-gray-800">Do you want to leave the exam?</h3>
              <p className="text-xs font-bold text-gray-500">
                Attention! If you leave after the exam has started, your attempt for this week will be canceled and you will not be able to re-enter!
              </p>
              <div className="flex gap-2">
                <Button3D variant="outline" size="sm" onClick={() => setShowInDomExitConfirm(false)} className="flex-1">
                  Continue
                </Button3D>
                <Button3D
                  variant="red"
                  size="sm"
                  onClick={() => {
                    onAntiCheatKick?.(lesson.id, {
                      reason: "You left the exam early",
                      answeredCount: statsRef.current.total,
                      correctCount: statsRef.current.correct
                    });
                    onClose();
                  }}
                  className="flex-1"
                >
                  Yes, exit
                </Button3D>
              </div>
            </div>
          </div>
        )}

        <ProgressBar percent={progressPercent} />

        <span className="text-xs font-black text-gray-400 whitespace-nowrap">
          {Math.min(initialTotal, solvedCount + 1)} / {initialTotal}
        </span>

        {isAntiCheat && (
          <span
            className="hidden sm:inline-block text-[10px] font-black px-2 py-1 rounded-xl bg-red-50 text-[#cc2929] border border-red-200 whitespace-nowrap"
            title="Exiting the site/window will cancel the exam"
          >
            🛡️ Anti-Cheat
          </span>
        )}

        {isReviewMode ? (
          <span className="text-xs font-black px-2.5 py-1 rounded-xl bg-[#ffdfe0] text-[#cc2929] border border-[#ffb8b8] whitespace-nowrap">
            🔁 Review
          </span>
        ) : isExamMode ? (
          <span className={`text-xs font-black px-2.5 py-1 rounded-xl border whitespace-nowrap ${
            isJumpStrict
              ? 'bg-purple-50 text-purple-700 border-purple-200'
              : 'bg-amber-50 text-amber-700 border-amber-300'
          }`}>
            {isJumpStrict ? "⚡ 10/10 Condition" : "🏆 Test: ≥8/10"}
          </span>
        ) : (
          <div className="flex items-center gap-1 font-black text-red-500 text-lg">
            <span>❤️</span>
            <span>{hearts}</span>
          </div>
        )}
      </div>

      {/* Main Exercise Viewport */}
      <div className="max-w-2xl w-full mx-auto px-4 py-6 flex-1 flex flex-col justify-center overflow-y-auto">
        {currentQ?.isRetry && (
          <div className="mb-4 inline-flex items-center gap-2 self-start bg-amber-50 border-2 border-amber-200 text-amber-700 px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider">
            <span>🔁</span>
            <span>Working on mistakes is rehearsing</span>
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
            onWrongPairMatch={(pairObj) =>
              onRecordMistake?.(currentQ, currentQ.lessonId || lesson.id, { missedPair: pairObj })
            }
            answerStatus={answerStatus}
          />
        )}

        {answerStatus === "wrong" && (
          <WrongExplanationCard question={currentQ} selectedOption={selectedOption} en={enTest} />
        )}
      </div>

      {/* Duolingo Signature Bottom Feedback Bar */}
      <div
        className={`border-t-2 py-4 px-6 transition-colors duration-200 ${
          answerStatus === "correct"
            ? "bg-[#dbeafe] border-[#93c5fd]"
            : answerStatus === "wrong"
            ? "bg-[#ffdfe0] border-[#ffb8b8]"
            : "bg-white border-gray-200"
        }`}
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            {answerStatus === "correct" && (
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-white text-[#2563eb] flex items-center justify-center text-2xl font-black shadow-sm shrink-0">
                  ✓
                </span>
                <div>
                  <p className="font-black text-xl text-[#2563eb]">
                    {enTest ? 'Correct!' : "Great! Correct answer!"}
                  </p>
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
                  <p className="font-black text-xl text-[#ff4b4b]">
                    {isJumpStrict
                      ? "Error gone! 10/10 for the jump test."
                      : isExamMode
                      ? "Wrong answer! Let's move on to the next exam question."
                      : enTest
                      ? "Wrong answer. The question comes back at the end."
                      : "Wrong answer! It comes out again at the end of the lesson."}
                  </p>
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
              {enTest ? 'Check' : "Check"}
            </Button3D>
          ) : (
            <Button3D
              variant={answerStatus === "correct" ? "green" : "red"}
              size="md"
              onClick={handleContinue}
              className="ml-auto shrink-0"
            >
              {isJumpStrict && answerStatus === "wrong"
                ? (enTest ? "See result" : "View the result")
                : (enTest ? "Continue" : "Continue")}
            </Button3D>
          )}
        </div>
      </div>
    </div>
  );
}


// ==========================================
// Module: src/components/VideoTutorialView.js
// ==========================================

function getWatchedStorageKey(userId, itemId) {
  return `duomath_watched_${userId || 'guest'}_${itemId}`;
}

function VideoTutorialView({
  mode = 'darslik',
  items = [],
  completedLessons = [],
  userId,
  onStartQuiz
}) {
  const isDesmos = mode === 'desmos';
  const [watchedMap, setWatchedMap] = useState({});

  useEffect(() => {
    const initial = {};
    items.forEach(item => {
      const isAlreadyDone = completedLessons.includes(item.lesson.id);
      let storedWatched = false;
      try {
        storedWatched = localStorage.getItem(getWatchedStorageKey(userId, item.id)) === '1';
      } catch {}
      initial[item.id] = isAlreadyDone || storedWatched;
    });
    setWatchedMap(initial);
  }, [userId, items, completedLessons]);

  const toggleWatched = (itemId) => {
    setWatchedMap(prev => {
      const nextVal = !prev[itemId];
      try {
        localStorage.setItem(getWatchedStorageKey(userId, itemId), nextVal ? '1' : '0');
      } catch {}
      if (nextVal) sound.playPop?.();
      return { ...prev, [itemId]: nextVal };
    });
  };

  return (
    <div className="space-y-6 pb-16 max-w-4xl mx-auto">
      {/* Top Banner */}
      <div
        className={`rounded-3xl p-5 sm:p-6 text-white shadow-md ${
          isDesmos
            ? 'bg-gradient-to-r from-[#1cb0f6] to-[#0284c7]'
            : 'bg-gradient-to-r from-[#2563eb] to-[#2563eb]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-black uppercase tracking-wider">
              {isDesmos ? "📈 Digital SAT Desmos Department" : "🎬 Mathematics Video Tutorials"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black">
              {isDesmos ? "Desmos Graphing Calculator" : "SAT Math Video Tutorials"}
            </h2>
            <p className="text-xs sm:text-sm font-bold text-white/90 max-w-2xl">
              {isDesmos
                ? "Learn how to solve equations by graphing intersection points in seconds with Desmos and reinforce with a test on the Digital SAT Math exam."
                : "Watch a video tutorial for each topic, review the basic rules, and earn XP & Diamonds by solving the subject-specific SAT right away."}
            </p>
          </div>
          <div className="text-4xl sm:text-5xl opacity-90 shrink-0">
            {isDesmos ? '🧮' : '🎥'}
          </div>
        </div>
      </div>

      {/* Video Cards List */}
      {items.map((item) => {
        const isDone = completedLessons.includes(item.lesson.id);
        const isWatched = Boolean(watchedMap[item.id]) || isDone;

        return (
          <div
            key={item.id}
            className="bg-white border-2 border-gray-200 rounded-3xl overflow-hidden shadow-sm"
          >
            {/* Card Header */}
            <div className="p-5 sm:p-6 border-b border-gray-100 flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider ${
                      isDesmos
                        ? 'bg-[#ddf4ff] text-[#1899d6]'
                        : 'bg-[#dbeafe] text-[#1d4ed8]'
                    }`}
                  >
                    {item.badge}
                  </span>
                  {isDone && (
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-black">
                      ✅ Test passed
                    </span>
                  )}
                </div>
                <h3 className="text-lg sm:text-xl font-black text-gray-800">
                  {item.titleUz}
                </h3>
                <p className="text-xs font-extrabold text-gray-400">
                  {item.title}
                </p>
                <p className="text-xs sm:text-sm font-bold text-gray-600 pt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>

            {/* Responsive 16:9 YouTube Player */}
            <div className="bg-black">
              <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
                <iframe
                  src={item.embedUrl}
                  title={item.title}
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>

            {/* Helpful External Links Row */}
            <div className="px-5 sm:px-6 py-3 bg-gray-50 border-b border-gray-100 flex flex-wrap items-center justify-between gap-2">
              <a
                href={item.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-black text-[#1cb0f6] hover:underline flex items-center gap-1.5"
              >
                <span>▶️</span>
                <span>Open in full screen on YouTube</span>
              </a>

              {item.desmosCalculatorUrl && (
                <a
                  href={item.desmosCalculatorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-[#ddf4ff] text-[#1899d6] border border-[#84d8ff] text-xs font-black hover:bg-[#cbeeff] transition flex items-center gap-1.5"
                >
                  <span>🧮</span>
                  <span>Open the Official Digital SAT Desmos Calculator</span>
                </a>
              )}
            </div>

            {/* Key Notes / Cheat-Sheet */}
            {Array.isArray(item.keyNotes) && item.keyNotes.length > 0 && (
              <div className="p-5 sm:p-6 space-y-3 border-b border-gray-100">
                <h4 className="text-xs font-black uppercase tracking-wider text-gray-400">
                  📌 Basic Rules in the video
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {item.keyNotes.map((k, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 space-y-1.5"
                    >
                      <p className="text-xs font-black text-gray-800">{k.title}</p>
                      <div className="p-2 bg-white rounded-xl border border-gray-100 overflow-x-auto text-center">
                        <SafeMath tex={k.tex} className="text-blue-700 text-sm font-extrabold" />
                      </div>
                      <p className="text-[11px] font-bold text-gray-600 leading-snug">
                        {k.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Watch & Take Test Action Area */}
            <div className="p-5 sm:p-6 bg-[#f9fafb] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-black text-gray-800">
                  {isWatched
                    ? "🎯 Solve the video test now!"
                    : "Step 1: After watching the video, tick the button below"}
                </p>
                <p className="text-xs font-bold text-gray-500">
                  {item.lesson.sessionSize} ta practice SAT question • +{item.lesson.xp} XP • +{item.lesson.gemsEarned} 💎
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                {!isDone && (
                  <button
                    type="button"
                    onClick={() => toggleWatched(item.id)}
                    className={`px-4 py-3 rounded-2xl border-2 font-black text-xs sm:text-sm transition flex items-center justify-center gap-2 ${
                      isWatched
                        ? 'bg-[#eff6ff] border-[#2563eb] text-[#1d4ed8]'
                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span>{isWatched ? '✅' : '⬜'}</span>
                    <span>{isWatched ? "The video has been viewed" : "I finished watching the video"}</span>
                  </button>
                )}

                <Button3D
                  variant={isDesmos ? 'blue' : 'green'}
                  size="md"
                  disabled={!isWatched}
                  onClick={() => onStartQuiz(item.lesson)}
                >
                  {isDone
                    ? "🔁 Resolve the test"
                    : isWatched
                    ? "📝 Start the test"
                    : "🔒 Watch the video first"}
                </Button3D>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}


// ==========================================
// Module: src/components/TrophiesView.js
// ==========================================

function TrophiesView({ profile, onChangeAvatar }) {
  const [tierFilter, setTierFilter] = useState('ALL');
  const [savingAvatar, setSavingAvatar] = useState(null);
  const [avatarMsg, setAvatarMsg] = useState('');

  const gems = Number(profile?.gems ?? 0);
  const currentTrophy = getCurrentTrophyForGems(gems);
  const nextTrophy = getNextTrophyForGems(gems);
  const unlockedCount = getUnlockedTrophiesCount(gems);

  const prevThreshold = currentTrophy ? currentTrophy.requiredGems : 0;
  const progressPct = nextTrophy
    ? Math.min(100, Math.max(4, Math.round(((gems - prevThreshold) / Math.max(1, nextTrophy.requiredGems - prevThreshold)) * 100)))
    : 100;

  const tierTabs = [
    { key: 'ALL', label: `All (${TROPHIES_CATALOG.length})` },
    { key: 'mis', label: 'Mis' },
    { key: 'bronza', label: "Bronze" },
    { key: 'kumush', label: "Silver" },
    { key: 'oltin', label: "Gold" },
    { key: 'yoqut', label: "Ruby" },
    { key: 'zumrad', label: "Emerald" },
    { key: 'olmos_afsona', label: "Diamond & Legend" }
  ];

  const filteredTrophies = TROPHIES_CATALOG.filter(t => {
    if (tierFilter === 'ALL') return true;
    if (tierFilter === 'olmos_afsona') {
      return ['feruza', 'olmos', 'afsona'].includes(t.tierKey);
    }
    return t.tierKey === tierFilter;
  });

  const handleAvatarPick = async (av) => {
    if (!onChangeAvatar || savingAvatar || profile?.avatar === av) return;
    setSavingAvatar(av);
    setAvatarMsg('');
    try {
      await onChangeAvatar(av);
      sound.playPop();
      setAvatarMsg(`✨ Avatar ${av} changed to !`);
    } catch (err) {
      setAvatarMsg(err?.message || "Avatar could not be changed.");
    } finally {
      setSavingAvatar(null);
    }
  };

  return (
    <div className="space-y-6 pb-16 max-w-4xl mx-auto">
      {/* Top Automatic Progression Banner */}
      <div className="bg-gradient-to-br from-[#fffbeb] via-white to-[#eef9ff] border-2 border-[#fde68a] rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-16 h-16 rounded-2xl bg-white border-2 border-amber-300 flex items-center justify-center shrink-0 shadow-sm">
              {currentTrophy ? (
                <TrophyArt tierKey={currentTrophy.tierKey} shape={currentTrophy.shape} size="md" />
              ) : (
                <span className="text-3xl">{profile?.avatar || '🦊'}</span>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-2xl sm:text-3xl font-black text-gray-800">Path of Cups</h2>
                {currentTrophy && <TrophyBadgePill gems={gems} />}
              </div>
              <p className="text-xs sm:text-sm font-bold text-gray-600 mt-1">
                {currentTrophy
                  ? `Your current title: ${currentTrophy.name} (${unlockedCount} / ${TROPHIES_CATALOG.length} step)`
                  : `0 for now / ${TROPHIES_CATALOG.length} rank — when you reach 60 💎, the Normal Copper Cup will be automatically awarded!`}
              </p>
              <p className="text-[11px] font-bold text-gray-400 mt-0.5">
                Your diamonds are not expendable: every time you reach a certain amount, your trophy will automatically increase by 1 level!
              </p>
            </div>
          </div>

          <div className="bg-white border-2 border-[#7dd3fc] rounded-2xl px-4 py-2.5 flex items-center gap-2.5 shadow-sm">
            <span className="text-2xl">💎</span>
            <div>
              <span className="block text-[10px] font-black uppercase text-gray-400 tracking-wider">Collected Diamonds</span>
              <span className="text-xl font-black text-[#1cb0f6]">{gems.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Next Auto-Level-Up Progress Bar */}
        {nextTrophy ? (
          <div className="bg-white/95 rounded-2xl p-3.5 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <TrophyArt tierKey={nextTrophy.tierKey} shape={nextTrophy.shape} size="sm" locked />
              <div className="min-w-0">
                <p className="text-xs font-black text-gray-800 truncate">
                  Next level ({nextTrophy.rankIndex}/25): {nextTrophy.name} — {nextTrophy.requiredGems.toLocaleString()} 💎
                </p>
                <p className="text-[11px] font-bold text-amber-700">
                  More {(nextTrophy.requiredGems - gems).toLocaleString()} Collect 💎 and you will automatically level up!
                </p>
              </div>
            </div>
            <div className="w-full sm:w-52 bg-gray-200 h-3.5 rounded-full overflow-hidden shrink-0">
              <div
                className="bg-gradient-to-r from-[#2563eb] to-[#1cb0f6] h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="bg-amber-50 rounded-2xl p-3 border border-amber-300 text-xs font-black text-amber-800 text-center">
            👑 Love it! All of you {TROPHIES_CATALOG.length} You have reached the top of the highest trophy!
          </div>
        )}
      </div>

      {/* Free Avatar Switcher */}
      <div className="bg-white rounded-3xl border-2 border-gray-200 p-4 sm:p-5 space-y-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-500">
            🎭 Your Profile Avatar (Change for Free)
          </h3>
          {avatarMsg && <span className="text-xs font-black text-[#2563eb]">{avatarMsg}</span>}
        </div>
        <div className="flex flex-wrap gap-2">
          {DEFAULT_AVATARS.map(av => {
            const isActive = profile?.avatar === av;
            return (
              <button
                key={av}
                type="button"
                disabled={isActive || Boolean(savingAvatar)}
                onClick={() => handleAvatarPick(av)}
                className={`w-11 h-11 rounded-2xl text-2xl border-2 transition flex items-center justify-center ${
                  isActive
                    ? 'border-[#2563eb] bg-[#eff6ff] scale-105 shadow-xs'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                {av}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tier Filter Pills */}
      <div className="flex gap-2 flex-wrap">
        {tierTabs.map(tab => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setTierFilter(tab.key)}
            className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 transition ${
              tierFilter === tab.key
                ? 'bg-[#fffbeb] border-[#ffc800] text-amber-700'
                : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 25 Trophy Progression Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTrophies.map((trophy) => {
          const tier = TROPHY_TIERS[trophy.tierKey] || TROPHY_TIERS.mis;
          const isUnlocked = gems >= trophy.requiredGems;
          const isCurrent = currentTrophy?.id === trophy.id;
          const pct = Math.min(100, Math.round((gems / trophy.requiredGems) * 100));

          return (
            <div
              key={trophy.id}
              className={`rounded-3xl border-2 p-4 flex flex-col justify-between gap-3 transition shadow-sm bg-gradient-to-b ${
                isCurrent
                  ? `${tier.glow} border-[#2563eb] ring-2 ring-[#93c5fd]`
                  : isUnlocked
                  ? `${tier.glow} ${tier.cardAccent}`
                  : 'from-white to-gray-50/80 border-gray-200'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border ${tier.badgeBg}`}>
                    {trophy.rankIndex}-step • {tier.label}
                  </span>
                  {isCurrent ? (
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-[#2563eb] text-white">
                      👑 Current rank
                    </span>
                  ) : isUnlocked ? (
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-blue-600 text-white">
                      ✓ Opened
                    </span>
                  ) : (
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                      🔒 Locked
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-gray-100 flex items-center justify-center shrink-0 shadow-inner">
                    <TrophyArt
                      tierKey={trophy.tierKey}
                      shape={trophy.shape}
                      size="md"
                      locked={!isUnlocked}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-black text-base text-gray-800 leading-snug">
                      {trophy.name}
                    </h3>
                    <p className="text-xs font-bold text-gray-500 mt-1 leading-snug">
                      {trophy.desc}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-xs font-black">
                  <span className={isUnlocked ? 'text-[#1d4ed8]' : 'text-[#1cb0f6]'}>
                    💎 {trophy.requiredGems.toLocaleString()} opens in diamond
                  </span>
                  <span className="text-gray-400">{pct}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isUnlocked ? 'bg-[#2563eb]' : 'bg-[#1cb0f6]'
                    }`}
                    style={{ width: `${Math.max(4, pct)}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


// ==========================================
// Module: src/components/RewardClaimModal.js
// ==========================================

function RewardClaimModal({ rewards = [], onAcknowledge }) {
  const [claiming, setClaiming] = useState(false);

  useEffect(() => {
    if (Array.isArray(rewards) && rewards.length > 0) {
      sound.playFanfare();
      if (typeof window !== 'undefined' && window.confetti) {
        window.confetti({ particleCount: 140, spread: 85, origin: { y: 0.55 } });
      }
    }
  }, [rewards?.length]);

  if (!Array.isArray(rewards) || rewards.length === 0) return null;

  const totalGems = rewards.reduce((acc, r) => acc + Number(r.gems || 0), 0);
  const totalHearts = rewards.reduce((acc, r) => acc + Number(r.hearts || 0), 0);

  const handleClose = async () => {
    if (claiming) return;
    setClaiming(true);
    try {
      await onAcknowledge?.();
    } finally {
      setClaiming(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-md bg-white rounded-3xl border-4 border-[#ffc800] p-6 sm:p-7 text-center shadow-2xl space-y-5">
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#ffd43b] to-[#f59f00] text-white text-5xl flex items-center justify-center shadow-[0_6px_0_#d97706]">
          🏆
        </div>

        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-black text-xs uppercase tracking-wider mb-2">
            Congratulations, Champion!
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-800">
            The prize of the competition has arrived!
          </h2>
          <p className="text-xs sm:text-sm font-bold text-gray-500 mt-1">
            The following rewards have been successfully added to your account:
          </p>
        </div>

        <div className="space-y-2.5 text-left">
          {rewards.map((r, idx) => {
            const isMonthly = r.periodType === 'monthly';
            const medal =
              r.rank === 1 ? '🥇' : r.rank === 2 ? '🥈' : r.rank === 3 ? '🥉' : '🏅';
            return (
              <div
                key={r.id || idx}
                className={`p-3.5 rounded-2xl border-2 flex items-center justify-between gap-3 ${
                  isMonthly ? 'bg-amber-50 border-amber-300' : 'bg-sky-50 border-sky-200'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-2xl shrink-0">{medal}</span>
                  <div className="min-w-0">
                    <p className="font-black text-sm text-gray-800 truncate">
                      {isMonthly ? "👑 Monthly Competition" : "⚡ Weekly League"} • {r.rank}-place
                    </p>
                    <p className="text-[11px] font-bold text-gray-500">
                      Period: {r.periodKey} • {r.scoreXp || 0} with XP
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0 font-black text-base">
                  {Number(r.gems || 0) > 0 && (
                    <span className="text-[#1cb0f6] block">+{r.gems} 💎</span>
                  )}
                  {Number(r.hearts || 0) > 0 && (
                    <span className="text-[#ff4b4b] block">+{r.hearts} ❤️</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gray-50 rounded-2xl p-3 border border-gray-200 text-xs font-black text-gray-600">
          Total added:{' '}
          {totalGems > 0 && <span className="text-[#1cb0f6]">+{totalGems} 💎 Diamond</span>}
          {totalGems > 0 && totalHearts > 0 && ' va '}
          {totalHearts > 0 && <span className="text-[#ff4b4b]">+{totalHearts} ❤️ Heart</span>}
          {" — Your diamonds automatically raise your trophy level!"}
        </div>

        <Button3D variant="green" size="lg" disabled={claiming} onClick={handleClose}>
          {claiming ? "Confirming..." : "🎉 Awesome! I accepted"}
        </Button3D>
      </div>
    </div>
  );
}


// ==========================================
// Module: src/components/SchoolView.js
// ==========================================
// Maktab rejimi: kunlik baholar, GPA, fan reytingi va uy ishlari.

const GRADES = [2, 3, 4, 5];

function gpaTone(gpa) {
  if (!gpa) return 'text-gray-300';
  if (gpa >= 4.5) return 'text-[#1d4ed8]';
  if (gpa >= 3.5) return 'text-[#1899d6]';
  if (gpa >= 2.5) return 'text-amber-600';
  return 'text-[#cc2929]';
}

function gpaText(value) {
  return value > 0 ? value.toFixed(2) : '—';
}

function SchoolView({ profile, onOpenTopic, onStartLesson }) {
  const [data, setData] = useState(() => SchoolService.loadSchool(profile?.id));
  const [gradeDate, setGradeDate] = useState(SchoolService.todayISO());
  const [gradeSubject, setGradeSubject] = useState(() => {
    const first = profile ? SchoolService.loadSchool(profile.id) : null;
    return first && first.subjects[0] ? first.subjects[0].id : '';
  });
  const [hwSubject, setHwSubject] = useState('');
  const [hwTitle, setHwTitle] = useState('');
  const [hwDue, setHwDue] = useState(SchoolService.todayISO());
  const [newSubject, setNewSubject] = useState('');

  useEffect(() => {
    SchoolService.saveSchool(profile?.id, data);
  }, [data, profile?.id]);

  useEffect(() => {
    if (!gradeSubject && data.subjects[0]) setGradeSubject(data.subjects[0].id);
    if (!hwSubject && data.subjects[0]) setHwSubject(data.subjects[0].id);
  }, [data.subjects, gradeSubject, hwSubject]);

  const update = (next) => setData(next);

  const monthRange = SchoolService.monthRange();
  const quarterRange = SchoolService.quarterRange();
  const monthGpa = SchoolService.gpaForRange(data, monthRange);
  const quarterGpa = SchoolService.gpaForRange(data, quarterRange);
  const stats = SchoolService.subjectStats(data, quarterRange);
  const weakest = stats.length > 0 ? stats[0] : null;
  const strongest = stats.length > 0 ? stats[stats.length - 1] : null;

  const todayGrades = data.grades.filter((g) => g.date === gradeDate);
  const pendingHomework = data.homework.filter((h) => !h.done);
  const doneHomework = data.homework.filter((h) => h.done);
  const subjectName = (id) => (data.subjects.find((s) => s.id === id) || {}).name || 'Fan';

  const saveGrade = (value) => {
    if (!gradeSubject) return;
    update(SchoolService.setGrade(data, { date: gradeDate, subjectId: gradeSubject, grade: value }));
  };

  const submitHomework = () => {
    if (!hwTitle.trim() || !hwSubject) return;
    update(SchoolService.addHomework(data, { subjectId: hwSubject, title: hwTitle, due: hwDue }));
    setHwTitle('');
  };

  const submitSubject = () => {
    if (!newSubject.trim()) return;
    update(SchoolService.addSubject(data, newSubject));
    setNewSubject('');
  };

  const openLesson = (subjectId) => {
    const link = getSubjectLink(subjectName(subjectId));
    if (!link) {
      alert("No textbook has been added for this subject yet. Will be added soon.");
      return;
    }
    if (!link.hasLessons) {
      alert("A textbook for this subject will be added soon. You can solve the test now.");
      return;
    }
    onStartLesson(link.topicId);
  };

  const openTest = (subjectId) => {
    const link = getSubjectLink(subjectName(subjectId));
    if (!link) {
      alert("Test for this subject has not been added yet. Will be added soon.");
      return;
    }
    onOpenTopic(link.topicId, 'tests');
  };

  return (
    <div className="space-y-6 pb-16">
      <header className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-800">🏫 School mode</h1>
        <p className="text-xs sm:text-sm font-bold text-gray-500">
          Enter your grade each day. The site calculates GPA and which subject is weak or strong.
        </p>
      </header>

      {/* GPA kartalari */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-4">
          <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">GPA this month</p>
          <p className={`text-3xl font-black ${gpaTone(monthGpa)}`}>{gpaText(monthGpa)}</p>
          <p className="text-[11px] font-bold text-gray-400">{monthGpa ? "5.00 on a scale" : "No rating yet"}</p>
        </div>
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-4">
          <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">Quarterly GPA</p>
          <p className={`text-3xl font-black ${gpaTone(quarterGpa)}`}>{gpaText(quarterGpa)}</p>
          <p className="text-[11px] font-bold text-gray-400">{quarterGpa ? "5.00 on a scale" : "No rating yet"}</p>
        </div>
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-4">
          <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">A rating has been entered</p>
          <p className="text-3xl font-black text-gray-800">{data.grades.length}</p>
          <p className="text-[11px] font-bold text-gray-400">total score</p>
        </div>
      </section>

      {/* Bugungi baholar */}
      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <h2 className="text-sm font-black text-gray-800">📅 Enter rating</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <label className="text-[11px] font-black uppercase tracking-wider text-gray-400">
            Sana
            <input
              type="date"
              value={gradeDate}
              onChange={(e) => setGradeDate(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-xl border-2 border-gray-200 font-bold text-sm text-gray-700 bg-white"
            />
          </label>
          <label className="text-[11px] font-black uppercase tracking-wider text-gray-400">
            Fan
            <select
              value={gradeSubject}
              onChange={(e) => setGradeSubject(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-xl border-2 border-gray-200 font-bold text-sm text-gray-700 bg-white"
            >
              {data.subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] font-black uppercase tracking-wider text-gray-400">Grade:</span>
          {GRADES.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => saveGrade(value)}
              disabled={!gradeSubject}
              className="w-11 h-11 rounded-xl font-black text-lg text-white bg-[#1cb0f6] shadow-[0_4px_0_#1899d6] active:translate-y-1 active:shadow-none disabled:opacity-40"
            >
              {value}
            </button>
          ))}
        </div>

        {todayGrades.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-[11px] font-black uppercase tracking-wider text-gray-400">
              {gradeDate} grades entered on
            </p>
            {todayGrades.map((g) => (
              <div
                key={g.id}
                className="flex items-center justify-between gap-2 bg-gray-50 border-2 border-gray-200 rounded-xl px-3 py-2"
              >
                <span className="text-xs font-black text-gray-700">
                  {subjectName(g.subjectId)} — {g.grade}
                </span>
                <button
                  type="button"
                  onClick={() => update(SchoolService.removeGrade(data, g.id))}
                  className="text-xs font-black text-red-500 hover:bg-red-50 px-2 py-1 rounded-lg"
                >
                  ✖
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Fan reytingi */}
      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-black text-gray-800">📊 Science rating (quarter)</h2>
          {weakest && (
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-red-100 text-[#cc2929] border border-red-300">
              ⚠️ Slow: {weakest.name}
            </span>
          )}
          {strongest && weakest && strongest.id !== weakest.id && (
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-blue-100 text-[#1d4ed8] border border-blue-300">
              💪 Strong: {strongest.name}
            </span>
          )}
        </div>

        {stats.length === 0 ? (
          <p className="text-xs font-bold text-gray-400">No rating yet. Enter the first estimate above.</p>
        ) : (
          <div className="space-y-2">
            {stats.map((row, index) => (
              <div key={row.id} className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-gray-700">
                    {index === 0 ? '⚠️ ' : ''}
                    {row.name}
                  </span>
                  <span className="text-xs font-black text-gray-500">
                    {row.avg.toFixed(2)} • {row.count} ta
                  </span>
                </div>
                <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${row.avg >= 4.5 ? 'bg-[#2563eb]' : row.avg >= 3.5 ? 'bg-[#1cb0f6]' : row.avg >= 2.5 ? 'bg-amber-400' : 'bg-[#ff4b4b]'}`}
                    style={{ width: `${Math.max(4, (row.avg / 5) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Uy ishlari */}
      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <h2 className="text-sm font-black text-gray-800">📚 Housework</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <select
            value={hwSubject}
            onChange={(e) => setHwSubject(e.target.value)}
            className="px-3 py-2 rounded-xl border-2 border-gray-200 font-bold text-sm text-gray-700 bg-white"
          >
            {data.subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={hwTitle}
            onChange={(e) => setHwTitle(e.target.value)}
            placeholder="Task: for example, Chapter 2, Exercise 15"
            className="px-3 py-2 rounded-xl border-2 border-gray-200 font-bold text-sm text-gray-700 bg-white"
          />
          <div className="flex gap-2">
            <input
              type="date"
              value={hwDue}
              onChange={(e) => setHwDue(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl border-2 border-gray-200 font-bold text-sm text-gray-700 bg-white"
            />
            <button
              type="button"
              onClick={submitHomework}
              className="px-3 py-2 rounded-xl font-black text-white bg-[#2563eb] shadow-[0_4px_0_#1d4ed8] active:translate-y-1 active:shadow-none"
            >
              ➕
            </button>
          </div>
        </div>

        {pendingHomework.length === 0 && doneHomework.length === 0 && (
          <p className="text-xs font-bold text-gray-400">There is no task yet.</p>
        )}

        <div className="space-y-2">
          {pendingHomework.map((h) => (
            <div key={h.id} className="border-2 border-gray-200 rounded-xl p-3 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-black text-gray-800">{h.title}</p>
                  <p className="text-[11px] font-bold text-gray-400">
                    {subjectName(h.subjectId)} • term: {h.due}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => update(SchoolService.removeHomework(data, h.id))}
                  className="text-xs font-black text-red-500 hover:bg-red-50 px-2 py-1 rounded-lg shrink-0"
                >
                  ✖
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => openLesson(h.subjectId)}
                  className="px-3 py-1.5 rounded-xl font-black text-[11px] text-white bg-[#1cb0f6] shadow-[0_3px_0_#1899d6] active:translate-y-1 active:shadow-none"
                >
                  📖 Learning
                </button>
                <button
                  type="button"
                  onClick={() => openTest(h.subjectId)}
                  className="px-3 py-1.5 rounded-xl font-black text-[11px] text-white bg-[#2563eb] shadow-[0_3px_0_#1d4ed8] active:translate-y-1 active:shadow-none"
                >
                  📝 Test
                </button>
                <button
                  type="button"
                  onClick={() => update(SchoolService.toggleHomework(data, h.id))}
                  className="px-3 py-1.5 rounded-xl font-black text-[11px] text-gray-600 border-2 border-gray-200"
                >
                  ✅ Completed
                </button>
              </div>
            </div>
          ))}
        </div>

        {doneHomework.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-[11px] font-black uppercase tracking-wider text-gray-400">Completed</p>
            {doneHomework.map((h) => (
              <div
                key={h.id}
                className="flex items-center justify-between gap-2 bg-gray-50 border-2 border-gray-200 rounded-xl px-3 py-2"
              >
                <span className="text-xs font-bold text-gray-400 line-through">{h.title}</span>
                <button
                  type="button"
                  onClick={() => update(SchoolService.toggleHomework(data, h.id))}
                  className="text-[11px] font-black text-[#1899d6]"
                >
                  Reset
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Fanlar boshqaruvi */}
      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <h2 className="text-sm font-black text-gray-800">🧩 Sciences</h2>
        <p className="text-[11px] font-bold text-gray-400">
          Add and remove fans. The old grades of the deleted subject are kept.
        </p>
        <div className="flex gap-2">
          <input
            type="text"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submitSubject();
            }}
            placeholder="New science name"
            className="flex-1 px-3 py-2 rounded-xl border-2 border-gray-200 font-bold text-sm text-gray-700 bg-white"
          />
          <button
            type="button"
            onClick={submitSubject}
            className="px-3 py-2 rounded-xl font-black text-white bg-[#2563eb] shadow-[0_4px_0_#1d4ed8] active:translate-y-1 active:shadow-none"
          >
            ➕
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {data.subjects.map((s) => (
            <span
              key={s.id}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-50 border-2 border-gray-200 text-[11px] font-black text-gray-700"
            >
              {s.name}
              <button
                type="button"
                onClick={() => update(SchoolService.removeSubject(data, s.id))}
                className="text-red-500"
                title="Fan off"
              >
                ✖
              </button>
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}


// ==========================================
// Module: src/components/SettingsView.js
// ==========================================
// Sozlamalar: til, ko'rinish (yorug'/tungi), ovoz, akkaunt, maktab rejimi.
const SETTINGS_AVATARS = ['🦊', '🐼', '🦁', '🐯', '🐨', '🐸', '🦉', '🐺', '🐙', '🦄'];

function SettingRow({ title, note, children }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b-2 border-gray-100 last:border-0">
      <div className="min-w-0">
        <p className="text-xs sm:text-sm font-black text-gray-800">{title}</p>
        {note && <p className="text-[11px] font-bold text-gray-400">{note}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function Choice({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-xl font-black text-[11px] border-2 transition ${
        active
          ? 'bg-[#1cb0f6] text-white border-[#1cb0f6]'
          : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
      }`}
    >
      {children}
    </button>
  );
}

function SettingsView({
  profile,
  testLang,
  onChangeTestLang,
  vocabLang,
  onChangeVocabLang,
  theme,
  onChangeTheme,
  soundOn,
  onToggleSound,
  onOpenSchool,
  onLogout,
  onUpdateProfile
}) {
  const [name, setName] = useState(profile?.name || '');

  useEffect(() => {
    setName(profile?.name || '');
  }, [profile?.name]);

  const saveName = () => {
    const clean = name.trim();
    if (!clean || clean === profile?.name) return;
    onUpdateProfile({ name: clean });
  };

  return (
    <div className="space-y-6 pb-16 max-w-3xl">
      <header className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-800">⚙️ Settings</h1>
        <p className="text-xs sm:text-sm font-bold text-gray-500">Language, appearance, sound and account are here.</p>
      </header>

      <section className="bg-white border-2 border-gray-200 rounded-2xl px-4 py-1">
        <SettingRow title="Question language" note="Language of tests and assignments in class (EN / UZ)">
          <div className="flex gap-1.5">
            <Choice active={vocabLang !== 'uz'} onClick={() => onChangeVocabLang('en')}>
              🇬🇧 EN
            </Choice>
            <Choice active={vocabLang === 'uz'} onClick={() => onChangeVocabLang('uz')}>
              🇺🇿 UZ
            </Choice>
          </div>
        </SettingRow>

        <SettingRow title="Test window language" note="Language of test questions and buttons">
          <div className="flex gap-1.5">
            <Choice active={testLang === 'en'} onClick={() => onChangeTestLang('en')}>
              ENG
            </Choice>
            <Choice active={testLang === 'uz'} onClick={() => onChangeTestLang('uz')}>
              UZB
            </Choice>
          </div>
        </SettingRow>

        <SettingRow title="Appearance" note="Light or night mode">
          <div className="flex gap-1.5">
            <Choice active={theme !== 'dark'} onClick={() => onChangeTheme('light')}>
              ☀️ Light
            </Choice>
            <Choice active={theme === 'dark'} onClick={() => onChangeTheme('dark')}>
              🌙 Night
            </Choice>
          </div>
        </SettingRow>

        <SettingRow title="Sound" note="Correct and incorrect response sounds">
          <Choice active={!!soundOn} onClick={onToggleSound}>
            {soundOn ? "🔊 On" : "🔇 Off"}
          </Choice>
        </SettingRow>
      </section>

      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <h2 className="text-sm font-black text-gray-800">🏫 School mode</h2>
        <p className="text-[11px] font-bold text-gray-400">
          Daily grades, GPA, subject rating and homework are in this mode.
        </p>
        <button
          type="button"
          onClick={onOpenSchool}
          className="px-4 py-2.5 rounded-xl font-black text-[11px] uppercase tracking-wider text-white bg-[#2563eb] shadow-[0_4px_0_#1d4ed8] active:translate-y-1 active:shadow-none"
        >
          🏫 Open school mode
        </button>
      </section>

      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <h2 className="text-sm font-black text-gray-800">👤 Account</h2>
        <div className="space-y-2">
          <label className="block text-[11px] font-black uppercase tracking-wider text-gray-400">
            Ism
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={saveName}
              className="mt-1 w-full px-3 py-2 rounded-xl border-2 border-gray-200 font-bold text-sm text-gray-700 bg-white"
            />
          </label>
          <div>
            <p className="text-[11px] font-black uppercase tracking-wider text-gray-400 mb-1">Avatar</p>
            <div className="flex flex-wrap gap-1.5">
              {SETTINGS_AVATARS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => onUpdateProfile({ avatar: emoji })}
                  className={`w-10 h-10 rounded-xl text-xl border-2 transition ${
                    profile?.avatar === emoji
                      ? 'border-[#2563eb] bg-[#eff6ff]'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
          {profile?.email && (
            <p className="text-[11px] font-bold text-gray-400">Email: {profile.email}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="w-full px-4 py-2.5 rounded-xl font-black text-[11px] uppercase tracking-wider text-red-500 border-2 border-red-200 hover:bg-red-50"
        >
          🚪 Sign out of the account
        </button>
      </section>
    </div>
  );
}


// ==========================================
// Module: src/components/Views.js
// ==========================================

const UNIT_NODE_THEMES = {
  green: {
    active: "bg-[#2563eb] shadow-[0_6px_0_#1d4ed8] hover:bg-[#3b82f6] text-white",
    completed: "bg-[#2563eb] shadow-[0_6px_0_#1d4ed8] hover:bg-[#3b82f6] text-white ring-4 ring-[#dbeafe]",
    badgeText: "text-[#2563eb]"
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

// Fan va Mavzu tanlash paneli (pastki chap burchak / mobil uchun tepada)
// Sodda ko'rinish: ikki qator, ustiga bosilganda ro'yxat ochiladi.
function SubjectTopicBar({ subjects = [], activeSubject, activeTopic, onChangeSubject, onChangeTopic, className = "" }) {
  const [open, setOpen] = useState(null); // 'fan' | 'mavzu' | null
  const subject = subjects.find(s => s.id === activeSubject) || subjects[0];
  if (!subject) return null;

  const topic = (subject.topics || []).find(t => t.id === activeTopic) || null;
  // «Tez orada» nomli yagona o'rin egallovchi mavzu ro'yxatda ikki marta chiqmasin
  const realTopics = (subject.topics || []).filter(t => t.available || t.name !== "Coming soon");
  const comingSoonNote = realTopics.length === 0 ? ((subject.topics || [])[0] || {}).subtitle || "Coming soon" : null;

  const rowClass = (isOpen) =>
    `w-full flex items-center justify-between gap-2 px-3 py-2 rounded-2xl border-2 bg-white text-left transition ${
      isOpen ? 'border-[#1cb0f6] bg-[#f2fbff]' : 'border-gray-200 hover:bg-gray-50'
    }`;

  return (
    <div className={`space-y-2 ${className}`}>
      {/* FAN */}
      <div>
        <button
          type="button"
          aria-expanded={open === 'fan'}
          onClick={() => setOpen(open === 'fan' ? null : 'fan')}
          className={rowClass(open === 'fan')}
        >
          <span className="min-w-0">
            <span className="block text-[10px] font-black uppercase tracking-widest text-gray-400">Subject</span>
            <span className="flex items-center gap-1.5 text-[13px] font-black text-gray-800">
              <span className="text-sm leading-none">{subject.icon}</span>
              <span className="truncate">{subject.name}</span>
            </span>
          </span>
          <span className={`text-[10px] text-gray-400 transition-transform ${open === 'fan' ? 'rotate-180' : ''}`}>▼</span>
        </button>

        {open === 'fan' && (
          <div className="mt-1 p-1 rounded-2xl border-2 border-gray-200 bg-white shadow-sm space-y-1 max-h-[132px] overflow-y-auto overscroll-contain">
            {subjects.map(s => {
              const isActive = s.id === subject.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => { setOpen(null); if (!isActive && onChangeSubject) onChangeSubject(s.id); }}
                  className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-[12px] font-black text-left transition ${
                    isActive ? 'bg-[#ddf4ff] text-[#1899d6]' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span className="text-sm leading-none">{s.icon}</span>
                  <span className="truncate">{s.name}</span>
                  {isActive && <span className="ml-auto text-[11px]">✓</span>}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* MAVZU */}
      <div>
        <button
          type="button"
          aria-expanded={open === 'mavzu'}
          onClick={() => setOpen(open === 'mavzu' ? null : 'mavzu')}
          className={rowClass(open === 'mavzu')}
        >
          <span className="min-w-0">
            <span className="block text-[10px] font-black uppercase tracking-widest text-gray-400">Topic</span>
            <span className="block text-[13px] font-black text-gray-800 truncate">
              {topic ? topic.name : "Choose"}
            </span>
          </span>
          <span className={`text-[10px] text-gray-400 transition-transform ${open === 'mavzu' ? 'rotate-180' : ''}`}>▼</span>
        </button>

        {open === 'mavzu' && (
          <div className="mt-1 p-1 rounded-2xl border-2 border-gray-200 bg-white shadow-sm space-y-1 max-h-[168px] overflow-y-auto overscroll-contain">
            {comingSoonNote && (
              <p className="px-2.5 py-2 text-[11px] font-bold text-gray-400">{comingSoonNote}</p>
            )}
            {realTopics.map(t => {
              const isActive = t.id === activeTopic;
              return (
                <button
                  key={t.id}
                  type="button"
                  disabled={!t.available}
                  onClick={() => { setOpen(null); if (!isActive && onChangeTopic) onChangeTopic(t.id); }}
                  className={`w-full text-left px-2.5 py-2 rounded-xl transition ${
                    isActive
                      ? 'bg-[#ddf4ff]'
                      : t.available
                      ? 'hover:bg-gray-50'
                      : 'cursor-not-allowed'
                  }`}
                >
                  <span className={`block text-[12px] font-black truncate ${
                    isActive ? 'text-[#1899d6]' : t.available ? 'text-gray-700' : 'text-gray-400'
                  }`}>
                    {t.name}
                  </span>
                  <span className="block text-[10px] font-bold text-gray-400 truncate">
                    {t.available ? t.subtitle : "Coming soon"}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// 1. Learning Path View with World Switcher, Gate Exam, 10/10 Jump Ahead & Dense Zigzag Nodes
function LearningPathView({
  units,
  unlockedLessons = [],
  completedLessons = [],
  onStartLesson,
  activeWorld = 1,
  onSelectWorld,
  hideWorlds = false,
  courseLabel = WORLD1_INFO.title,
  world1Stats = { doneCount: 0, totalCount: 45, remainingCount: 45, allLessonsDone: false },
  world2Stats = { doneCount: 0, totalCount: 30 },
  pro30Stats = { doneCount: 0, totalCount: 4 },
  world2Unlocked = false,
  world2Loading = false,
  world2Error = "",
  pro30Loading = false,
  pro30Error = "",
  weeklyExamWindow = null,
  getWeeklyExamLock = null,
  onStartGateExam,
  onStartJumpExam,
  tests = null
}) {
  const totalNodes = units.reduce((acc, u) => acc + (u.lessons?.length || 0), 0);
  const pathLessonIds = new Set(units.flatMap(u => (u.lessons || []).map(l => l.id)));
  const doneCount = completedLessons.filter(id => pathLessonIds.has(id)).length;
  const firstLessonId = units[0]?.lessons?.[0]?.id;
  const isWorld2View = activeWorld === 2 && !hideWorlds;
  const isPro30View = activeWorld === 3 && !hideWorlds;
  const activeWeeklyWindow = weeklyExamWindow || WorldService.getWeeklyExamWindowStatus();

  return (
    <div className="space-y-8 pb-16">
      {/* Haftalik test, mashq va 300 savollik qo‘shimcha to‘plamlar */}
      {tests && <TestCenterView tests={tests} mode="algebra" />}

      {/* Stage & Pro Mode Switcher Banner */}
      {onSelectWorld && !hideWorlds && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => onSelectWorld(1)}
            className={`text-left p-4 rounded-2xl border-2 transition shadow-sm ${
              activeWorld === 1
                ? 'bg-[#eff6ff] border-[#2563eb] ring-2 ring-[#bfdbfe]'
                : 'bg-white border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#2563eb] text-white">
                {WORLD1_INFO.badge}
              </span>
              <span className="text-xs font-black text-[#1d4ed8]">
                {world1Stats.doneCount} / {world1Stats.totalCount}
              </span>
            </div>
            <h3 className="font-black text-base text-gray-800 mt-2">
              🌱 {WORLD1_INFO.title}
            </h3>
            <p className="text-[11px] font-bold text-gray-500 mt-0.5">
              {WORLD1_INFO.subtitle}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onSelectWorld(2)}
            className={`text-left p-4 rounded-2xl border-2 transition shadow-sm ${
              activeWorld === 2
                ? world2Unlocked
                  ? 'bg-[#f5f3ff] border-[#a855f7] ring-2 ring-[#ddd6fe]'
                  : 'bg-amber-50 border-amber-400 ring-2 ring-amber-200'
                : world2Unlocked
                ? 'bg-white border-purple-200 hover:border-purple-400'
                : 'bg-gray-50 border-gray-200 hover:border-amber-300'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${
                world2Unlocked ? 'bg-[#7c3aed] text-white' : 'bg-gray-300 text-gray-700'
              }`}>
                {WORLD2_INFO.badge}
              </span>
              <span className={`text-xs font-black ${world2Unlocked ? 'text-purple-700' : 'text-amber-700'}`}>
                {world2Unlocked
                  ? `🔓 ${world2Stats.doneCount} / ${world2Stats.totalCount}`
                  : "🔒 Closed"}
              </span>
            </div>
            <h3 className="font-black text-base text-gray-800 mt-2">
              {world2Unlocked ? '🔥' : '🔒'} {WORLD2_INFO.title}
            </h3>
            <p className="text-[11px] font-bold text-gray-500 mt-0.5">
              {WORLD2_INFO.subtitle}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onSelectWorld(3)}
            className={`text-left p-4 rounded-2xl border-2 transition shadow-sm ${
              activeWorld === 3
                ? activeWeeklyWindow.isOpen
                  ? 'bg-gradient-to-br from-blue-50 to-sky-50 border-[#2563eb] ring-2 ring-blue-200'
                  : 'bg-gradient-to-br from-[#eff6ff] to-[#e0f2fe] border-[#60a5fa] ring-2 ring-blue-100'
                : activeWeeklyWindow.isOpen
                ? 'bg-blue-50/40 border-blue-300 hover:border-blue-500'
                : 'bg-white border-[#bfdbfe] hover:border-[#60a5fa]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full text-white ${
                activeWeeklyWindow.isOpen
                  ? 'bg-[#2563eb]'
                  : 'bg-gradient-to-r from-[#1cb0f6] to-[#2563eb]'
              }`}>
                {PRO30_INFO.badge}
              </span>
              <span className={`text-[11px] font-black ${activeWeeklyWindow.isOpen ? 'text-[#1d4ed8]' : 'text-[#1d4ed8]'}`}>
                {activeWeeklyWindow.isOpen
                  ? `🟢 OPEN • ${activeWeeklyWindow.closesInText}`
                  : `⏳ ${activeWeeklyWindow.opensInText}`}
              </span>
            </div>
            <h3 className="font-black text-base text-gray-800 mt-2">
              {activeWeeklyWindow.isOpen ? '🏆' : '⏳'} {PRO30_INFO.title}
            </h3>
            <p className="text-[11px] font-bold text-gray-500 mt-0.5">
              {PRO30_INFO.subtitle}
            </p>
          </button>

          <div className="sm:col-span-3 px-3.5 py-2 rounded-xl border border-dashed border-gray-300 bg-gray-50/70 flex items-center justify-between gap-2 text-[11px] font-bold text-gray-500">
            <span className="flex items-center gap-1.5">
              <span>🌌</span>
              <span>Next SAT and school subjects (Registration, Physics, Chemistry, English...) are added regularly</span>
            </span>
            <span className="shrink-0 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-gray-200 text-gray-500">
              Coming soon
            </span>
          </div>
        </div>
      )}

      {/* Locked Next Stage Gate Portal */}
      {isWorld2View && !world2Unlocked && (
        <div className="bg-gradient-to-br from-purple-50 via-white to-amber-50 border-2 border-purple-200 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-purple-100 border-2 border-purple-300 flex items-center justify-center text-4xl shrink-0">
              🔒
            </div>
            <div>
              <span className="inline-block text-[10px] font-black uppercase tracking-widest bg-purple-600 text-white px-2.5 py-0.5 rounded-full mb-1">
                Next Level • {WORLD2_INFO.title}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-800">
                «{WORLD2_INFO.title}» Take the Test to Open the Section!
              </h2>
              <p className="text-xs sm:text-sm font-bold text-gray-600 mt-1">
                In this section, 5 in-depth units (30 lessons, 300 tests) await you. There are 2 ways to open it:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white/80 rounded-2xl p-4 border border-purple-100">
            {WORLD2_INFO.unitsPreview.map((title, i) => (
              <div key={i} className="flex items-center gap-2 text-xs font-extrabold text-gray-700">
                <span className="text-purple-500">📘</span>
                <span>{title}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Path A: Complete all 45 lessons + Final Gate Exam */}
            <div className="bg-white rounded-2xl border-2 border-[#93c5fd] p-5 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[11px] font-black uppercase text-[#1d4ed8] tracking-wider">
                  1st way • Step by step
                </span>
                <h3 className="font-black text-lg text-gray-800 mt-1">
                  45 lessons + Final Exam
                </h3>
                <p className="text-xs font-bold text-gray-500 mt-1">
                  «{WORLD1_INFO.title}» complete all 45 lessons and get at least 8/10 on the final exam (you can retake if you don't pass).
                </p>
                <div className="mt-3">
                  <div className="flex justify-between text-[11px] font-black text-gray-500 mb-1">
                    <span>{WORLD1_INFO.title} process</span>
                    <span>{world1Stats.doneCount} / {world1Stats.totalCount}</span>
                  </div>
                  <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#2563eb] rounded-full transition-all"
                      style={{
                        width: `${Math.min(100, Math.round((world1Stats.doneCount / Math.max(1, world1Stats.totalCount)) * 100))}%`
                      }}
                    />
                  </div>
                </div>
              </div>

              {world1Stats.allLessonsDone && onStartGateExam ? (
                <button
                  type="button"
                  onClick={onStartGateExam}
                  className="w-full py-3 px-4 rounded-2xl bg-[#2563eb] hover:bg-[#3b82f6] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_0_#1d4ed8] active:translate-y-1 active:shadow-none transition"
                >
                  🏆 Take Final Exam (8/10)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectWorld(1)}
                  className="w-full py-3 px-4 rounded-2xl bg-blue-50 hover:bg-blue-100 text-[#1d4ed8] border-2 border-[#93c5fd] font-black text-xs sm:text-sm transition"
                >
                  🗺️ {WORLD1_INFO.title} return to ({world1Stats.remainingCount} lesson left)
                </button>
              )}
            </div>

            {/* Path B: Strict 10/10 Jump Ahead Test */}
            <div className="bg-white rounded-2xl border-2 border-purple-300 p-5 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[11px] font-black uppercase text-purple-700 tracking-wider">
                  Way 2 • Quick Jump
                </span>
                <h3 className="font-black text-lg text-gray-800 mt-1">
                  ⚡ 10/10 Jump With Test
                </h3>
                <p className="text-xs font-bold text-gray-500 mt-1">
                  Agar «{WORLD1_INFO.title}If you already know the topics well, solve 10 mixed questions from 7 units.{' '}
                  <span className="text-purple-700 font-black">Definitely: 10/10 (0 bugs)!</span>
                </p>
              </div>

              {onStartJumpExam && (
                <button
                  type="button"
                  onClick={onStartJumpExam}
                  className="w-full py-3 px-4 rounded-2xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_0_#5b21b6] active:translate-y-1 active:shadow-none transition"
                >
                  ⚡ Now 10/10 Jump Test
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Loading / Error State */}
      {isWorld2View && world2Unlocked && world2Loading && (
        <div className="bg-white border-2 border-purple-200 rounded-3xl p-10 text-center space-y-3 shadow-sm">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-[#7c3aed] text-white font-black text-2xl flex items-center justify-center animate-bounce">
            🔥
          </div>
          <p className="font-black text-lg text-gray-800">{WORLD2_INFO.title} (300 issues) Loading...</p>
          <p className="text-xs font-bold text-gray-400">
            A separate file is loaded only when you log in — this keeps the site up to speed!
          </p>
        </div>
      )}

      {isWorld2View && world2Unlocked && !world2Loading && world2Error && (
        <div className="bg-[#ffdfe0] border-2 border-[#ffb8b8] rounded-3xl p-6 text-center space-y-3">
          <p className="font-black text-[#cc2929]">{world2Error}</p>
          <button
            type="button"
            onClick={() => onSelectWorld && onSelectWorld(2, true)}
            className="px-5 py-2.5 rounded-2xl bg-[#ff4b4b] text-white font-black text-xs uppercase tracking-wider"
          >
            🔄 Reload
          </button>
        </div>
      )}

      {/* Weekly Pro Exam Locked Countdown Portal (when 1-week timer hasn't entered the 5-hour Sunday window) */}
      {isPro30View && !activeWeeklyWindow.isOpen && (
        <div className="bg-gradient-to-br from-[#eff6ff] via-white to-[#e0f2fe] border-2 border-[#93c5fd] rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#dbeafe] border-2 border-[#93c5fd] flex items-center justify-center text-4xl shrink-0">
              ⏳
            </div>
            <div>
              <span className="inline-block text-[10px] font-black uppercase tracking-widest bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white px-2.5 py-0.5 rounded-full mb-1">
                1-Week Cycle • 5-Hour Senior Exam
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-800">
                Weekly 30 Question Exam Not Open Yet!
              </h2>
              <p className="text-xs sm:text-sm font-bold text-gray-600 mt-1">
                Exam only when the weekly rating cycle is over <strong>for 5 hours</strong> opens - all students try their best at the same time.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border-2 border-[#bfdbfe] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-400 block">
                Exam opening:
              </span>
              <span className="text-2xl sm:text-3xl font-black text-[#2563eb]">
                ⏳ {activeWeeklyWindow.opensInText}
              </span>
            </div>
            <div className="text-left sm:text-right">
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-400 block">
                Opening time (Tashkent UTC+5)
              </span>
              <span className="text-xs sm:text-sm font-black text-gray-800">
                🗓️ {activeWeeklyWindow.windowLabel}
              </span>
            </div>
          </div>

          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 space-y-1.5">
            <h3 className="text-sm font-black text-[#cc2929] flex items-center gap-2">
              <span>🛡️</span>
              <span>Strict Anti-Cheating Rule (Remember!)</span>
            </h3>
            <p className="text-xs font-bold text-gray-700 leading-relaxed">
              After you start the test when the exam opens <strong>if you leave the site</strong> (opening another tab, switching to Google/ChatGPT, opening Telegram or another application), the system <strong>immediately excludes from the test</strong> and your chance for this week is cancelled!
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onSelectWorld(1)}
              className="px-6 py-3 rounded-2xl bg-[#2563eb] hover:bg-[#3b82f6] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_0_#1d4ed8] active:translate-y-1 active:shadow-none transition"
            >
              🌱 Until then, Preparation in the Basics of Algebra
            </button>
          </div>
        </div>
      )}

      {/* Pro 30 Loading / Error State (only when the 5-hour window is open) */}
      {isPro30View && activeWeeklyWindow.isOpen && pro30Loading && (
        <div className="bg-white border-2 border-[#bfdbfe] rounded-3xl p-10 text-center space-y-3 shadow-sm">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-[#2563eb] text-white font-black text-2xl flex items-center justify-center animate-bounce">
            🏆
          </div>
          <p className="font-black text-lg text-gray-800">{PRO30_INFO.title} loading...</p>
          <p className="text-xs font-bold text-gray-400">
            30 Challenging SAT/Book Questions Coming Up!
          </p>
        </div>
      )}

      {isPro30View && activeWeeklyWindow.isOpen && !pro30Loading && pro30Error && (
        <div className="bg-[#ffdfe0] border-2 border-[#ffb8b8] rounded-3xl p-6 text-center space-y-3">
          <p className="font-black text-[#cc2929]">{pro30Error}</p>
          <button
            type="button"
            onClick={() => onSelectWorld && onSelectWorld(3)}
            className="px-5 py-2.5 rounded-2xl bg-[#ff4b4b] text-white font-black text-xs uppercase tracking-wider"
          >
            🔄 Reload
          </button>
        </div>
      )}

      {/* Active Stage Progress Bar & Learning Units */}
      {((!isWorld2View && !isPro30View) ||
        (isWorld2View && world2Unlocked && !world2Loading && !world2Error) ||
        (isPro30View && activeWeeklyWindow.isOpen && !pro30Loading && !pro30Error)) && (
        <>
          <div className={`border-2 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 ${
            isPro30View
              ? 'bg-blue-50 border-blue-300'
              : 'bg-gray-50 border-gray-200'
          }`}>
            <div className="flex items-center gap-3">
              <span className="text-2xl">{isPro30View ? '🟢' : isWorld2View ? '🔥' : '🧭'}</span>
              <div>
                <p className={`text-xs font-black uppercase tracking-wider ${
                  isPro30View ? 'text-[#1d4ed8]' : 'text-gray-500'
                }`}>
                  {isPro30View
                    ? `THE EXAMINATION IS OPEN! To close: ${activeWeeklyWindow.closesInText} left`
                    : `${isWorld2View ? WORLD2_INFO.title : courseLabel}: ${doneCount} / ${totalNodes} phase is complete`}
                </p>
                <p className="text-[11px] font-bold text-gray-500">
                  {isPro30View
                    ? "🛡️ Anti-Cheat is active: if you leave the site/window, you will be immediately removed from the test!"
                    : "Lessons are opened step by step • Random questions from the topic will appear on each button"}
                </p>
              </div>
            </div>
          </div>

          {units.map((unit, uIdx) => {
            const theme = UNIT_NODE_THEMES[unit.color] || UNIT_NODE_THEMES.green;
            const unitCompletedCount = unit.lessons.filter(l => completedLessons.includes(l.id)).length;
            const firstIncompleteUnlockedIdx = unit.lessons.findIndex((l) => {
              const wl = l.weeklyGated && getWeeklyExamLock ? getWeeklyExamLock(l.id) : null;
              if (wl?.status === 'kicked' || wl?.status === 'completed') return false;
              return (l.alwaysUnlocked || unlockedLessons.includes(l.id) || l.id === firstLessonId) && !completedLessons.includes(l.id);
            });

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
                          {unitCompletedCount} / {unit.lessons.length} stage
                        </span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black mt-1">{unit.titleUz}</h2>
                      <p className="text-xs sm:text-sm font-semibold opacity-90 mt-1 max-w-lg">{unit.desc}</p>
                    </div>
                    <div className="hidden sm:block text-5xl opacity-40 shrink-0">
                      {unit.emoji ||
                        (isPro30View
                          ? "🏆"
                          : isWorld2View
                          ? (uIdx === 0 ? "🧊" : uIdx === 1 ? "⬛" : uIdx === 2 ? "💎" : uIdx === 3 ? "🧩" : "➗")
                          : (uIdx === 0 ? "📐" : uIdx === 1 ? "⚖️" : uIdx === 2 ? "⚡" : uIdx === 3 ? "🧊" : uIdx === 4 ? "➕" : uIdx === 5 ? "✖️" : "🏆"))}
                    </div>
                  </div>
                </div>

                {/* Smooth Duolingo Sine-Wave Zigzag Lesson Nodes Path */}
                <div className="flex flex-col items-center space-y-5">
                  {unit.lessons.map((lesson, lIdx) => {
                    const weeklyLock = lesson.weeklyGated && getWeeklyExamLock ? getWeeklyExamLock(lesson.id) : null;
                    const isKickedThisWeek = weeklyLock?.status === 'kicked';
                    const isDoneThisWeek = weeklyLock?.status === 'completed';
                    const isCompleted = completedLessons.includes(lesson.id) || isDoneThisWeek;
                    const isUnlocked =
                      !isKickedThisWeek &&
                      !isDoneThisWeek &&
                      (lesson.alwaysUnlocked || unlockedLessons.includes(lesson.id) || lesson.id === firstLessonId) &&
                      !lesson.locked;
                    const isCurrent = lIdx === firstIncompleteUnlockedIdx && isUnlocked;
                    const isChest = lesson.kind === "chest";
                    const sessionCount = lesson.sessionSize || 7;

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

                    const nodeStyle = isKickedThisWeek
                      ? "bg-[#ffdfe0] shadow-[0_6px_0_#ffb8b8] text-[#cc2929] cursor-not-allowed border-2 border-[#ff4b4b]"
                      : isDoneThisWeek
                      ? theme.completed + " cursor-not-allowed opacity-90"
                      : !isUnlocked
                      ? "bg-gray-200 shadow-[0_6px_0_#cfcfcf] text-gray-400 cursor-not-allowed"
                      : isChest
                      ? "bg-[#ffc800] shadow-[0_6px_0_#e6a800] hover:bg-[#ffd433] text-white" + (isCompleted ? " ring-4 ring-[#fff3c4]" : "")
                      : isCompleted
                      ? theme.completed
                      : theme.active;

                    const icon = isKickedThisWeek
                      ? "🚫"
                      : isDoneThisWeek
                      ? "✓"
                      : !isUnlocked
                      ? "🔒"
                      : isChest
                      ? (isCompleted ? "👑" : "🏆")
                      : isCompleted
                      ? "✓"
                      : lesson.kind === "theory"
                      ? "📘"
                      : lesson.kind === "glossary"
                      ? "📖"
                      : lesson.kind === "sprint"
                      ? "⚡"
                      : "⭐";

                    return (
                      <div key={lesson.id} className={`flex flex-col items-center relative ${offsetClasses}`}>
                        {isCurrent && (
                          <div className={`absolute -top-9 bg-white border-2 border-gray-200 px-3 py-1 rounded-xl shadow-md text-[11px] font-black uppercase tracking-wider animate-bounce z-10 ${isChest ? "text-[#e6a800]" : theme.badgeText}`}>
                            START
                          </div>
                        )}

                        <button
                          disabled={!isUnlocked}
                          onClick={() => onStartLesson(lesson)}
                          className={`w-[74px] h-[74px] sm:w-20 sm:h-20 rounded-full flex flex-col items-center justify-center font-black transition-transform active:translate-y-1.5 active:shadow-none ${nodeStyle} ${isCurrent ? "pulse-node" : ""}`}
                        >
                          <span className="text-2xl leading-none">{icon}</span>
                          <span className="text-[10px] uppercase tracking-wider font-extrabold mt-1">
                            {isKickedThisWeek
                              ? "Kicked"
                              : isDoneThisWeek
                              ? "Submitted"
                              : isUnlocked
                              ? `+${lesson.xp} XP`
                              : lesson.id}
                          </span>
                        </button>

                        <span className="text-xs font-extrabold text-gray-700 mt-2 text-center max-w-[175px] leading-snug">
                          {lesson.title}
                        </span>
                        <span className="text-[10px] font-bold text-gray-400 mt-0.5">
                          {lesson.kind === "theory"
                            ? lesson.subtitle
                            : `${lesson.subtitle} • ${sessionCount} / ${lesson.questions?.length || 0} question`}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Bottom Progression Gate Card (only on Algebra Asoslari stage) */}
          {activeWorld === 1 && onSelectWorld && !hideWorlds && (
            <div className="bg-gradient-to-br from-purple-50 via-white to-amber-50 border-2 border-purple-300 rounded-3xl p-6 text-center space-y-4 shadow-sm">
              <div className="text-4xl">{world2Unlocked ? '🔥' : '🏰'}</div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-gray-800">
                  {world2Unlocked
                    ? `«${WORLD2_INFO.title}» section is open!`
                    : `Next Level → ${WORLD2_INFO.title}`}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-gray-500 max-w-lg mx-auto mt-1">
                  {world2Unlocked
                    ? `You «${WORLD2_INFO.title}» section - go to 300 tests on cubes, difference of squares and fractions!`
                    : world1Stats.allLessonsDone
                    ? `All 45 lessons completed! Now get at least 8/10 on the Final Exam «${WORLD2_INFO.title}Open the section!`
                    : `Complete all 45 lessons (again ${world1Stats.remainingCount} or if you know the topics, go to the next section with the 10/10 Jump Test!`}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {world2Unlocked ? (
                  <button
                    type="button"
                    onClick={() => onSelectWorld(2)}
                    className="px-6 py-3 rounded-2xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-black text-sm uppercase tracking-wider shadow-[0_4px_0_#5b21b6] active:translate-y-1 active:shadow-none transition"
                  >
                    🔥 «{WORLD2_INFO.title}Go to »
                  </button>
                ) : (
                  <>
                    {world1Stats.allLessonsDone && onStartGateExam && (
                      <button
                        type="button"
                        onClick={onStartGateExam}
                        className="px-5 py-3 rounded-2xl bg-[#2563eb] hover:bg-[#3b82f6] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_0_#1d4ed8] active:translate-y-1 active:shadow-none transition"
                      >
                        🏆 Final Test (8/10)
                      </button>
                    )}
                    {onStartJumpExam && (
                      <button
                        type="button"
                        onClick={onStartJumpExam}
                        className="px-5 py-3 rounded-2xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_0_#5b21b6] active:translate-y-1 active:shadow-none transition"
                      >
                        ⚡ 10/10 Jump With Test
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// 2. Math Glossary & Reference View (dynamically gathers all glossary pairs across loaded Worlds)
function GlossaryView({ units = [], onStartQuiz, heading = "Math Vocabulary" }) {
  const [search, setSearch] = useState("");
  // Bo‘sh ro‘yxat = barcha mavzular. Bir yoki bir nechta mavzu tanlash mumkin.
  const [selectedUnits, setSelectedUnits] = useState([]);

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
                items.push({ en: p.en, uz: p.uz, unit: u.unitLabel || `Unit ${u.id}` });
              }
            });
          }
        });
      });
    });
    return items;
  }, [units]);

  const selectedItems = glossaryItems.filter(
    item => selectedUnits.length === 0 || selectedUnits.includes(item.unit)
  );

  const filtered = selectedItems.filter(item =>
    item.en.toLowerCase().includes(search.toLowerCase()) ||
    item.uz.toLowerCase().includes(search.toLowerCase())
  );

  const unitTabs = React.useMemo(
    () => ["ALL", ...units.map(u => u.unitLabel || `Unit ${u.id}`)],
    [units]
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-3xl font-black text-gray-800">{heading}</h2>
          <p className="text-gray-500 font-semibold">
            In the book {units.length} by department {glossaryItems.length} the term
          </p>
        </div>
        <span className="text-4xl">📖</span>
      </div>

      {onStartQuiz && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-[#ddf4ff] to-[#eff6ff] border-2 border-[#84d8ff] flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
          <div>
            <h3 className="font-black text-lg text-gray-800">Vocabulary test</h3>
            <p className="text-xs sm:text-sm font-bold text-gray-500 mt-0.5">
              {selectedUnits.length === 0
                ? `From all topics (${selectedItems.length} word)`
                : `Selected: ${selectedUnits.join(', ')} (${selectedItems.length} word)`}
              {' • '}10 questions • +2 XP for each correct answer
            </p>
            <p className="text-[11px] font-bold text-gray-400 mt-1">
              First select the topic below, then the test will be made only from this topic.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onStartQuiz(selectedUnits)}
            disabled={selectedItems.length < 4}
            className="shrink-0 px-5 py-3 rounded-2xl bg-[#2563eb] hover:bg-[#3b82f6] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_0_#1d4ed8] active:translate-y-1 active:shadow-none transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            📝 Start the test
          </button>
        </div>
      )}

      <input
        type="text"
        placeholder="Search terms (eg: balance method, monomial)..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-5 py-3 rounded-2xl border-2 border-gray-200 font-bold text-sm focus:border-[#1cb0f6] outline-none shadow-sm"
      />

      <div className="flex gap-2 flex-wrap">
        {unitTabs.map(tab => (
          <button
            key={tab}
            onClick={() => {
              if (tab === "ALL") {
                setSelectedUnits([]);
                return;
              }
              setSelectedUnits(prev =>
                prev.includes(tab) ? prev.filter(x => x !== tab) : [...prev, tab]
              );
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition border-2 ${
              (tab === "ALL" ? selectedUnits.length === 0 : selectedUnits.includes(tab))
                ? "bg-[#ddf4ff] border-[#84d8ff] text-[#1899d6]"
                : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
            }`}
          >
            {tab === "ALL" ? "All" : tab}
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

// 3. Classmates Leaderboard & Weekly/Monthly Competitions View
function LeaderboardView({
  entries = [],
  winnersHistory = [],
  currentUserId,
  loading = false,
  error = "",
  onRefresh,
  onOpenTrophies,
  rivalSettings = { enabled: true, pace: 'medium' },
  onChangeRivalSettings
}) {
  const [leagueTab, setLeagueTab] = useState('weekly'); // 'weekly' | 'monthly' | 'alltime'
  const [showRivalConfig, setShowRivalConfig] = useState(false);
  const countdowns = getCompetitionCountdowns();

  const sortedEntries = React.useMemo(() => {
    return RivalService.sortByLeague(entries, leagueTab);
  }, [entries, leagueTab]);

  const raceInsight = React.useMemo(() => {
    return RivalService.getRaceStandingsInsight(sortedEntries, currentUserId, leagueTab);
  }, [sortedEntries, currentUserId, leagueTab]);

  const activePace = PACE_OPTIONS[rivalSettings?.pace] || PACE_OPTIONS.medium;
  const rivalsEnabled = rivalSettings?.enabled !== false;

  const activePrizes =
    leagueTab === 'weekly'
      ? COMPETITION_PRIZES.weekly
      : leagueTab === 'monthly'
      ? COMPETITION_PRIZES.monthly
      : null;

  return (
    <div className="space-y-6 max-w-2xl mx-auto pb-16">
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="text-5xl">🏆</span>
        <h2 className="text-3xl font-black text-gray-800">Classmates and Competition</h2>
        <p className="text-gray-500 font-semibold text-sm">
          Race with real classmates and live artificial opponents - beat the class and win the trophy!
        </p>

        <div className="flex items-center justify-center gap-2 pt-1 flex-wrap">
          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="px-4 py-1.5 rounded-xl bg-white border-2 border-gray-200 hover:bg-gray-50 text-xs font-black text-[#1cb0f6] shadow-sm transition disabled:opacity-50"
            >
              {loading ? "Updating..." : "🔄 Rating update"}
            </button>
          )}
          {onOpenTrophies && (
            <button
              type="button"
              onClick={onOpenTrophies}
              className="px-4 py-1.5 rounded-xl bg-amber-50 border-2 border-amber-300 hover:bg-amber-100 text-xs font-black text-amber-700 shadow-sm transition"
            >
              🏅 Path of Trophies (25 levels)
            </button>
          )}
          {onChangeRivalSettings && (
            <button
              type="button"
              onClick={() => setShowRivalConfig(prev => !prev)}
              className={`px-4 py-1.5 rounded-xl border-2 text-xs font-black shadow-sm transition ${
                rivalsEnabled
                  ? 'bg-blue-50 border-blue-300 text-blue-700 hover:bg-blue-100'
                  : 'bg-gray-50 border-gray-200 text-gray-500 hover:bg-gray-100'
              }`}
            >
              ⚙️ Opponents: {rivalsEnabled ? `${activePace.label}` : "Off"}
            </button>
          )}
        </div>
      </div>

      {/* Collapsible AI Rivals Settings Panel */}
      {showRivalConfig && onChangeRivalSettings && (
        <div className="bg-white rounded-3xl border-2 border-blue-200 p-4 sm:p-5 space-y-3 shadow-sm animate-fade-in">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <h3 className="font-black text-sm sm:text-base text-gray-800 flex items-center gap-2">
                <span>🤖</span>
                <span>Artificial Opponents Race Settings</span>
              </h3>
              <p className="text-xs font-bold text-gray-500 mt-0.5">
                Opponents will be phased throughout the day with a 5 ❤️ heart limit just like you (not posted to real base).
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onChangeRivalSettings({
                  ...rivalSettings,
                  enabled: !rivalsEnabled
                })
              }
              className={`px-3.5 py-2 rounded-xl font-black text-xs transition border-2 ${
                rivalsEnabled
                  ? 'bg-[#2563eb] text-white border-[#1d4ed8]'
                  : 'bg-gray-100 text-gray-600 border-gray-300'
              }`}
            >
              {rivalsEnabled ? "✓ Enabled" : "✕ Off"}
            </button>
          </div>

          {rivalsEnabled && (
            <div className="space-y-2 pt-1 border-t border-gray-100">
              <p className="text-[11px] font-black uppercase tracking-wider text-gray-400">
                Opponents speed/difficulty level:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {Object.values(PACE_OPTIONS).map(opt => {
                  const selected = activePace.key === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() =>
                        onChangeRivalSettings({
                          ...rivalSettings,
                          enabled: true,
                          pace: opt.key
                        })
                      }
                      className={`p-2.5 rounded-2xl border-2 text-left transition ${
                        selected
                          ? 'bg-[#ddf4ff] border-[#1cb0f6] text-[#0369a1]'
                          : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <span className="block font-black text-xs sm:text-sm">{opt.label}</span>
                      <span className="block text-[11px] font-bold opacity-80 mt-0.5">{opt.description}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Competition Tabs */}
      <div className="grid grid-cols-3 gap-2 p-1.5 bg-gray-100 rounded-2xl">
        <button
          type="button"
          onClick={() => setLeagueTab('weekly')}
          className={`py-2.5 px-2 rounded-xl font-black text-xs sm:text-sm transition ${
            leagueTab === 'weekly'
              ? 'bg-white text-[#1cb0f6] shadow-sm'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          ⚡ Weekly League
        </button>
        <button
          type="button"
          onClick={() => setLeagueTab('monthly')}
          className={`py-2.5 px-2 rounded-xl font-black text-xs sm:text-sm transition ${
            leagueTab === 'monthly'
              ? 'bg-white text-amber-600 shadow-sm'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          👑 Monthly Competition
        </button>
        <button
          type="button"
          onClick={() => setLeagueTab('alltime')}
          className={`py-2.5 px-2 rounded-xl font-black text-xs sm:text-sm transition ${
            leagueTab === 'alltime'
              ? 'bg-white text-[#2563eb] shadow-sm'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          🏅 All Time
        </button>
      </div>

      {/* Active Competition Countdown & Prize Banner */}
      {activePrizes && (
        <div
          className={`rounded-3xl border-2 p-4 sm:p-5 space-y-3 shadow-sm ${
            leagueTab === 'monthly'
              ? 'bg-gradient-to-br from-amber-50 via-white to-yellow-50 border-amber-300'
              : 'bg-gradient-to-br from-sky-50 via-white to-indigo-50 border-sky-200'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className={`font-black text-base sm:text-lg ${leagueTab === 'monthly' ? 'text-amber-800' : 'text-sky-900'}`}>
                {leagueTab === 'monthly' ? "👑 Monthly Big Contest Prizes" : "⚡ Weekly League Prizes"}
              </h3>
              <p className="text-xs font-bold text-gray-500">
                {leagueTab === 'monthly'
                  ? "Top-5 winners will be awarded automatically on the 1st of every month!"
                  : "Prizes will be awarded to Top-5 winners every Monday at 00:00!"}
              </p>
            </div>
            <span className="px-3 py-1 rounded-xl bg-white border border-gray-200 text-xs font-black text-gray-700 shadow-xs">
              ⏳ To end: {leagueTab === 'monthly' ? countdowns.monthlyRemaining : countdowns.weeklyRemaining}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {activePrizes.map(p => (
              <div
                key={p.rank}
                className="bg-white/95 rounded-2xl border border-gray-200 px-2.5 py-2 text-center shadow-xs"
              >
                <span className="text-lg block leading-none mb-1">{p.medal}</span>
                <span className="block text-[10px] font-black uppercase text-gray-400">
                  {p.rank}-place
                </span>
                <span className={`block text-xs font-black mt-0.5 ${p.hearts > 0 ? 'text-[#ff4b4b]' : 'text-[#1cb0f6]'}`}>
                  {p.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-2xl bg-[#ffdfe0] border-2 border-[#ffb8b8] text-[#cc2929] text-sm font-bold text-center">
          {error}
        </div>
      )}

      {/* Personal Race Motivation Card ("O'zib ketish" tracker) */}
      {raceInsight && raceInsight.totalCount > 1 && (
        <div
          className={`rounded-3xl border-2 p-4 sm:p-5 shadow-sm space-y-2.5 ${
            raceInsight.myRank === 1
              ? 'bg-gradient-to-r from-[#eff6ff] via-white to-[#eff6ff] border-[#93c5fd]'
              : 'bg-gradient-to-r from-[#eef9ff] via-white to-[#fffbeb] border-[#84d8ff]'
          }`}
        >
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">{raceInsight.myRank === 1 ? '👑' : '🏁'}</span>
              <div>
                <p className="font-black text-sm sm:text-base text-gray-800">
                  You are now {raceInsight.myRank}- you are in place{' '}
                  <span className="text-xs font-extrabold text-gray-400">
                    ({raceInsight.totalCount} within participant)
                  </span>
                </p>
                {raceInsight.aboveEntry ? (
                  <p className="text-xs sm:text-sm font-bold text-[#0369a1]">
                    🎯 To next place ({raceInsight.aboveRank}- place -{' '}
                    <span className="font-black">{raceInsight.aboveEntry.avatar} {raceInsight.aboveEntry.name}</span>) again to exit{' '}
                    <span className="font-black text-[#1cb0f6]">{raceInsight.xpToOvertake} XP</span> need (~{Math.max(1, Math.ceil(raceInsight.xpToOvertake / 15))} lesson)!
                  </p>
                ) : raceInsight.belowEntry ? (
                  <p className="text-xs sm:text-sm font-bold text-[#1d4ed8]">
                    🔥 You have the lead! Closest competitor{' '}
                    <span className="font-black">{raceInsight.belowEntry.avatar} {raceInsight.belowEntry.name}</span> dan{' '}
                    <span className="font-black">+{raceInsight.xpLeadOverBelow} XP</span> you are ahead!
                  </p>
                ) : null}
              </div>
            </div>

            {raceInsight.myRank === 1 && rivalsEnabled && activePace.key !== 'hard' && onChangeRivalSettings && (
              <button
                type="button"
                onClick={() => onChangeRivalSettings({ ...rivalSettings, enabled: true, pace: 'hard' })}
                className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-xs font-black text-amber-800 transition shrink-0"
              >
                🔥 Switch to a difficult tempo
              </button>
            )}
          </div>

          {raceInsight.aboveEntry && (
            <div className="space-y-1">
              <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-[#1cb0f6] to-[#2563eb] h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(
                      96,
                      Math.max(6, Math.round((raceInsight.myXp / Math.max(1, raceInsight.aboveXp || 1)) * 100))
                    )}%`
                  }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-black text-gray-400">
                <span>You: {raceInsight.myXp} XP</span>
                <span>{raceInsight.aboveEntry.name}: {raceInsight.aboveXp} XP</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Rankings Table */}
      {loading && sortedEntries.length === 0 ? (
        <div className="bg-white rounded-3xl border-2 border-gray-100 p-8 text-center text-gray-400 font-bold">
          Loading list of classmates...
        </div>
      ) : sortedEntries.length === 0 ? (
        <div className="bg-white rounded-3xl border-2 border-gray-100 p-8 text-center text-gray-400 font-bold">
          There are no students in the rating yet. Take the first place by studying!
        </div>
      ) : (
        <div className="bg-white rounded-3xl border-2 border-gray-100 overflow-hidden divide-y-2 divide-gray-100 shadow-sm">
          {sortedEntries.map((user, idx) => {
            const isMe = user.id === currentUserId;
            const displayedXp =
              leagueTab === 'weekly'
                ? user.weeklyXp
                : leagueTab === 'monthly'
                ? user.monthlyXp
                : user.xp;
            const prizeForSlot = activePrizes && idx < 5 && displayedXp > 0 ? activePrizes[idx] : null;

            return (
              <div
                key={user.id || `${user.name}-${idx}`}
                className={`flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-4 transition ${
                  isMe ? "bg-[#ddf4ff]" : idx < 5 && activePrizes && displayedXp > 0 ? "bg-amber-50/20 hover:bg-gray-50" : "hover:bg-gray-50"
                }`}
              >
                <span className={`w-7 text-center font-black text-lg shrink-0 ${idx < 3 ? "text-amber-500" : "text-gray-400"}`}>
                  {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : idx + 1}
                </span>

                <span className="text-3xl shrink-0">{user.avatar || "🦊"}</span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <p className="font-black text-gray-800 truncate">{user.name}</p>
                    {isMe && (
                      <span className="text-[10px] font-black uppercase bg-[#1cb0f6] text-white px-2 py-0.5 rounded-full">
                        You
                      </span>
                    )}
                    {user.isRival && (
                      <span
                        className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                          user.isActiveNow
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                        title={user.title || "Artificial opponent"}
                      >
                        {user.isActiveNow ? "🟢 In class" : "🤖 Rival"}
                      </span>
                    )}
                    {user.activeTrophy && <TrophyBadgePill trophyId={user.activeTrophy} gems={user.gems} compact />}
                  </div>
                  <p className="text-xs font-bold text-gray-400 mt-0.5">
                    {user.streak || 1} daily streak 🔥 • {user.completedCount || 0} lesson •{' '}
                    {user.isRival ? (
                      <>
                        ❤️ {user.heartsLeft ?? 5}/5
                        {user.todayXp > 0
                          ? ` • Today +${user.todayXp} XP`
                          : user.heartsLeft === 0
                          ? " • Today his heart is gone"
                          : user.restedToday
                          ? " • He rested today"
                          : ''}
                      </>
                    ) : (
                      <>💎 {user.gems ?? 50}</>
                    )}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className={`font-black whitespace-nowrap block ${
                    leagueTab === 'monthly' ? 'text-amber-600' : leagueTab === 'alltime' ? 'text-[#2563eb]' : 'text-[#1cb0f6]'
                  }`}>
                    {displayedXp} XP
                  </span>
                  {prizeForSlot && (
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full inline-block mt-0.5 ${
                      prizeForSlot.hearts > 0
                        ? 'bg-red-100 text-[#cc2929]'
                        : 'bg-sky-100 text-[#0284c7]'
                    }`}>
                      🎁 {prizeForSlot.label}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Past Winners Hall of Fame */}
      {winnersHistory.length > 0 && (
        <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 space-y-3 shadow-sm">
          <h3 className="text-sm font-black uppercase tracking-wider text-gray-500">
            🏅 Winners of past competitions
          </h3>
          <div className="space-y-2">
            {winnersHistory.slice(0, 10).map((w, i) => (
              <div
                key={w.id || i}
                className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl bg-gray-50 border border-gray-100 text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-base">{w.rank === 1 ? '🥇' : w.rank === 2 ? '🥈' : w.rank === 3 ? '🥉' : '🏅'}</span>
                  <span className="text-lg">{w.winner_avatar || '🦊'}</span>
                  <div className="min-w-0">
                    <p className="font-black text-gray-800 truncate">{w.winner_name}</p>
                    <p className="text-[11px] font-bold text-gray-400">
                      {w.period_type === 'monthly' ? "👑 Monthly" : "⚡ Weekly"} ({w.period_key}) • {w.score_xp} XP
                    </p>
                  </div>
                </div>
                <span className={`font-black whitespace-nowrap ${w.reward_hearts > 0 ? 'text-[#ff4b4b]' : 'text-[#1cb0f6]'}`}>
                  {w.reward_gems > 0 ? `+${w.reward_gems} 💎` : `+${w.reward_hearts} ❤️`}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// 4. Review & Mistakes Practice View (Stays RED with alert badge until all mistakes are cleared)
function ReviewView({
  mistakesBank = [],
  units = [],
  onStartReview,
  onGoToLearn
}) {
  const [expandedId, setExpandedId] = useState(null);
  const count = mistakesBank.length;
  const hasMistakes = count > 0;
  const reviewGoalTarget = Math.min(10, Math.max(count, 1));

  return (
    <div className="space-y-6 max-w-2xl mx-auto pb-16">
      {/* Urgent Red Status Banner when any unresolved mistakes exist */}
      {hasMistakes ? (
        <div className="p-6 rounded-3xl bg-[#fff0f0] border-4 border-[#ff4b4b] alert-pulse shadow-md space-y-4">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex items-start gap-3">
              <span className="text-4xl leading-none">🚨</span>
              <div>
                <span className="inline-block text-[11px] font-black uppercase tracking-widest bg-[#ff4b4b] text-white px-2.5 py-0.5 rounded-full mb-1">
                  Red Alert • Unresolved Errors
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#cc2929]">
                  Review: {count} error waiting!
                </h2>
                <p className="text-sm font-bold text-[#991b1b] mt-1">
                  {count >= 10
                    ? "⛔ 10+ bugs have accumulated! Reduce mistakes by solving the Review test before moving on to new lessons."
                    : "Any mistakes made from vocabulary or examples are listed here. The red signal will not go off until all errors (up to 0) are solved correctly!"}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/90 rounded-2xl p-3 border-2 border-[#ffb8b8] flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs font-black text-[#b91c1c]">
              🎯 Next Review exercise: {reviewGoalTarget} question (if you make a mistake, it will come back again)
            </div>
            <button
              type="button"
              onClick={onStartReview}
              className="px-5 py-3 rounded-2xl bg-[#ff4b4b] hover:bg-[#ff6161] text-white font-black text-sm uppercase tracking-wider shadow-[0_4px_0_#cc2929] active:translate-y-1 active:shadow-none transition"
            >
              🚨 Start Review Test ({reviewGoalTarget})
            </button>
          </div>
        </div>
      ) : (
        <div className="p-8 rounded-3xl bg-[#eff6ff] border-2 border-[#93c5fd] text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#2563eb] text-white text-3xl flex items-center justify-center shadow-[0_4px_0_#1d4ed8]">
            ✓
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1d4ed8]">
            Review Clean! (0 errors)
          </h2>
          <p className="text-sm font-bold text-gray-600 max-w-md mx-auto">
            You have no unsolved wrong questions yet. If you make mistakes in lessons or vocabulary exercises, they will automatically go here.
          </p>
          {onGoToLearn && (
            <button
              type="button"
              onClick={onGoToLearn}
              className="px-6 py-3 rounded-2xl bg-[#2563eb] hover:bg-[#3b82f6] text-white font-black text-sm uppercase tracking-wider shadow-[0_4px_0_#1d4ed8] active:translate-y-1 active:shadow-none transition"
            >
              🗺️ Return to Study Map
            </button>
          )}
        </div>
      )}

      {/* List of Unresolved Mistakes with Expandable Explanations */}
      {hasMistakes && (
        <div className="space-y-3">
          <h3 className="text-sm font-black uppercase tracking-wider text-gray-500 px-1">
            Wrong topics and questions ({count})
          </h3>

          {mistakesBank.map((item) => {
            const isGlossary = item.type === 'glossary_term' || item.type === 'glossary_match';
            const found = !isGlossary && typeof LessonService !== 'undefined'
              ? LessonService.findQuestionById(units, item.questionId)
              : null;
            const qObj = found?.question;
            const isOpen = expandedId === item.questionId;

            return (
              <div
                key={item.questionId}
                className="bg-white rounded-2xl border-2 border-[#ffc9c9] p-4 shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[11px] font-black px-2 py-0.5 rounded-lg ${
                        isGlossary
                          ? "bg-purple-50 text-[#a559d9] border border-purple-200"
                          : "bg-red-50 text-[#cc2929] border border-red-200"
                      }`}>
                        {isGlossary ? "📖 Dictionary" : "📐 Example"}
                      </span>
                      {item.lessonId && (
                        <span className="text-[11px] font-extrabold text-gray-400">
                          Lesson: {item.lessonId}
                        </span>
                      )}
                      <span className="text-[11px] font-black text-[#ff4b4b]">
                        • {item.count || 1} times wrong
                      </span>
                    </div>
                    <p className="font-extrabold text-gray-800 text-sm sm:text-base">
                      {item.question || qObj?.question || "Review question"}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : item.questionId)}
                    className="shrink-0 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs font-black text-[#b37400] transition"
                  >
                    {isOpen ? "Yopish" : "💡 Explanation"}
                  </button>
                </div>

                {isOpen && (
                  <div className="p-3.5 rounded-xl bg-[#fff8e6] border border-[#ffd43b] text-xs sm:text-sm space-y-1.5">
                    {item.missedPair ? (
                      <p className="font-bold text-gray-800">
                        Correct answer: <span className="font-black">{item.missedPair.en}</span> —{" "}
                        <span className="font-black text-[#1d4ed8]">{item.missedPair.uz}</span>
                      </p>
                    ) : qObj ? (
                      <>
                        {qObj.math && (
                          <div className="py-1">
                            <SafeMath tex={qObj.math} className="text-blue-700 font-extrabold" />
                          </div>
                        )}
                        {qObj.options && (
                          <p className="font-bold text-[#1d4ed8]">
                            Correct answer:{" "}
                            <SafeMath tex={(qObj.options.find(o => o.correct) || {}).text || ""} />
                          </p>
                        )}
                        {qObj.formulaSlotCorrect && (
                          <p className="font-bold text-[#1d4ed8]">
                            Correct formula:{" "}
                            <SafeMath
                              tex={`${qObj.formulaPrefix || ""}${qObj.formulaSlotCorrect}${qObj.formulaSuffix || ""}`}
                            />
                          </p>
                        )}
                        {qObj.explanation && (
                          <p className="font-bold text-gray-700">{qObj.explanation}</p>
                        )}
                      </>
                    ) : (
                      <p className="font-bold text-gray-600">
                        Work through this question by starting the Review test.
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Test markazi: haftalik test, xato mavzusi mashqi, to‘plamlar
// ─────────────────────────────────────────────────────────────
function TestStartButton({ onClick, disabled = false, tone = 'green', children }) {
  const color = disabled
    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
    : tone === 'blue'
    ? 'bg-[#1cb0f6] hover:bg-[#2bd0ff] shadow-[0_4px_0_#1899d6] text-white active:translate-y-1 active:shadow-none'
    : 'bg-[#2563eb] hover:bg-[#3b82f6] shadow-[0_4px_0_#1d4ed8] text-white active:translate-y-1 active:shadow-none';
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`shrink-0 px-4 py-2.5 rounded-xl font-black text-[11px] sm:text-xs uppercase tracking-wider transition ${color}`}
    >
      {children}
    </button>
  );
}

function TestStartCard({ title, subtitle, note, badge, badgeTone = 'sky', onStart, disabled = false, startLabel = "Start", tone = 'green' }) {
  const badgeColor = badgeTone === 'amber'
    ? 'bg-amber-100 text-amber-700 border border-amber-300'
    : badgeTone === 'green'
    ? 'bg-blue-100 text-[#1d4ed8] border border-blue-300'
    : 'bg-sky-100 text-[#1899d6] border border-sky-300';
  return (
    <div className="bg-white border-2 border-gray-200 hover:border-[#93c5fd] hover:shadow-[0_10px_28px_-18px_rgba(37,99,235,0.55)] rounded-2xl p-4 flex flex-col gap-3 transition">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-black text-sm sm:text-base text-gray-800">{title}</h3>
          <p className="text-[11px] sm:text-xs font-bold text-gray-500 mt-0.5">{subtitle}</p>
        </div>
        {badge && (
          <span className={`shrink-0 text-[10px] font-black px-2 py-0.5 rounded-full ${badgeColor}`}>
            {badge}
          </span>
        )}
      </div>
      {note && <p className="text-[11px] font-bold text-gray-400">{note}</p>}
      <TestStartButton onClick={onStart} disabled={disabled} tone={tone}>
        {startLabel}
      </TestStartButton>
    </div>
  );
}

function TestSetGrid({ sets = [], tone = 'green', disabled = false }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {sets.map((set) => (
        <div key={set.id} className="bg-white border-2 border-gray-200 hover:border-[#93c5fd] hover:shadow-[0_10px_28px_-18px_rgba(37,99,235,0.55)] rounded-2xl p-4 flex flex-col gap-3 transition">
          <div>
            <h3 className="font-black text-sm text-gray-800">{set.title}</h3>
            <p className="text-[11px] font-bold text-gray-500 mt-0.5">
              {set.subtitle || `${set.count} question`}
            </p>
          </div>
          <TestStartButton onClick={set.onStart} disabled={disabled} tone={tone}>
            ▶️ Start
          </TestStartButton>
        </div>
      ))}
    </div>
  );
}

function PracticeList({ items = [] }) {
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex flex-wrap items-center justify-between gap-2 bg-white border-2 border-red-200 rounded-2xl px-4 py-3"
        >
          <div className="min-w-0">
            <p className="font-black text-sm text-gray-800">{item.label}</p>
            <p className="text-[11px] font-bold text-gray-500">
              {item.count} times error • {item.section === 'geometry' ? "Geometry" : 'Algebra'} • 25 new examples
            </p>
          </div>
          <TestStartButton tone="blue" onClick={item.onStart}>
            🔁 25 exercises
          </TestStartButton>
        </div>
      ))}
    </div>
  );
}

// «Chorak test» sahifasi: maktab chorak imtihoniga tayyorgarlik.
function QuarterTestView({ poolCount = 0, result = null, onStart }) {
  const TOTAL = 50;
  const ready = poolCount >= TOTAL && !!onStart;
  const dateText = result?.completedAt
    ? new Date(result.completedAt).toLocaleDateString('uz-UZ')
    : '';
  const advice = !result
    ? "You have not submitted yet. Make the first attempt."
    : result.accuracy >= 90
    ? "Great! You are ready for the exam."
    : result.accuracy >= 70
    ? "Good. Try again and increase above 90%."
    : "Please process the errors in Review and try again.";

  return (
    <div className="space-y-5 pb-16">
      <header className="space-y-1.5">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-[#dbeafe] text-[#1d4ed8] border-2 border-[#93c5fd] px-2.5 py-1 rounded-full">
          🏆 Quarterly exam
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900">📅 Quarter test</h1>
        <p className="text-xs sm:text-sm font-bold text-gray-500">
          Hard preparation for the quarter exam. 50 questions are picked at random from the 160-question Algebra160 bank (16 topics).
        </p>
      </header>

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2563eb] via-[#1d4ed8] to-[#1e40af] text-white p-5 sm:p-8 space-y-5 shadow-[0_16px_40px_-20px_rgba(37,99,235,0.8)]">
        <div className="pointer-events-none absolute -right-16 -top-16 w-56 h-56 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -left-10 -bottom-20 w-48 h-48 rounded-full bg-[#1cb0f6]/20" />
        <div className="relative space-y-4">
          <div className="flex flex-wrap gap-2">
            {[`${TOTAL} question`, '16 algebra topics', "Mixed", "Error analysis"].map((chip) => (
              <span
                key={chip}
                className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 border border-white/25 text-white"
              >
                {chip}
              </span>
            ))}
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-3xl font-black leading-tight">Are you ready for the test?</h2>
            <p className="text-sm sm:text-base font-bold text-blue-100 max-w-xl">
              50 examples follow in a row. The wrong answer is also explained, the test does not stop.
            </p>
          </div>
          <button
            type="button"
            onClick={onStart}
            disabled={!ready}
            className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white hover:bg-[#eff6ff] text-[#1d4ed8] font-black text-base sm:text-lg uppercase tracking-wider shadow-[0_6px_0_#93c5fd] active:translate-y-1 active:shadow-none transition disabled:bg-white/40 disabled:text-white/70 disabled:shadow-none disabled:cursor-not-allowed"
          >
            🚀 Shall we start the test?
          </button>
          <p className="text-[11px] font-bold text-blue-200">
            Question bank: {poolCount} questions. 50 are picked at random on each attempt.
          </p>
        </div>
      </section>

      <section className="bg-white border-2 border-[#dbeafe] rounded-3xl p-5 space-y-2 shadow-sm">
        <h2 className="text-xs font-black uppercase tracking-wider text-gray-500">📊 Your last result</h2>
        {result ? (
          <>
            <div className="flex items-end gap-3">
              <p className="text-4xl font-black text-[#2563eb]">
                {result.correct}/{result.total}
              </p>
              <p className="text-sm font-black text-gray-500 pb-1">{result.accuracy}%</p>
            </div>
            {dateText && <p className="text-[11px] font-bold text-gray-400">{dateText}</p>}
            <p className="text-xs sm:text-sm font-bold text-gray-600">{advice}</p>
          </>
        ) : (
          <p className="text-xs sm:text-sm font-bold text-gray-500">{advice}</p>
        )}
      </section>

      <section className="bg-gradient-to-br from-[#f8fbff] to-white border-2 border-[#dbeafe] rounded-3xl p-5 space-y-3 shadow-sm">
        <h2 className="text-xs font-black uppercase tracking-wider text-gray-500">📚 How do we prepare?</h2>
        <ol className="space-y-2 text-xs sm:text-sm font-bold text-gray-600 list-decimal pl-5">
          <li>Review the 16 algebra topics one by one.</li>
          <li>Solve the quarter test: 50 mixed examples.</li>
          <li>Rework your mistakes in the Review section.</li>
          <li>Try again until the result is above 90%.</li>
        </ol>
      </section>
    </div>
  );
}

// `mode="page"` — to‘liq «Testga tayyorgarlik» sahifasi.
// `mode="algebra"` — Algebra (Registon) sahifasidagi ixcham blok.
function TestCenterView({ tests, mode = 'page' }) {
  if (!tests) return null;
  const isPage = mode === 'page';
  // Har mavzu sahifasida faqat shu mavzuning testi. Test hali bo‘lmasa — «Tez orada».
  const topicSection = tests.section || null;
  const topicName = tests.topicName || "This is the topic";
  const {
    weekly,
    weeklies,
    quarter,
    completed,
    practice = [],
    optionalSets = [],
    prepSets = [],
    onOpenPrep,
    testLang = 'en',
    onSetTestLang
  } = tests;

  // Test oynasining tili: UZB yoki ENG.
  const testLangSwitch = onSetTestLang ? (
    <div className="flex items-center gap-1">
      <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 mr-1">Test language</span>
      {['uz', 'en'].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => onSetTestLang(code)}
          className={`text-[10px] font-black px-2 py-1 rounded-lg border-2 transition ${
            testLang === code
              ? 'bg-[#1cb0f6] text-white border-[#1cb0f6]'
              : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
          }`}
        >
          {code === 'uz' ? "🇺🇿" : '🇬🇧 ENG'}
        </button>
      ))}
    </div>
  ) : null;

  // Algebra va geometriya testlari alohida bloklarda ko‘rsatiladi.
  const weeklyList = weeklies || (weekly ? [{ ...weekly, section: 'algebra' }] : []);
  const weeklyCards = (section) =>
    weeklyList
      .filter((item) => (item.section || 'algebra') === section)
      .map((item) => (
        <TestStartCard
          key={item.section || item.title}
          title={`🗓️ ${item.title}`}
          subtitle={item.subtitle}
          note={item.note}
          badge={item.result ? `${item.result.correct}/${item.result.total}` : "NEW OPTION"}
          badgeTone="green"
          onStart={item.onStart}
          startLabel="🚀 Start (50 questions)"
        />
      ));
  const algebraSets = optionalSets.filter((set) => set.section !== 'geometry');
  const geometrySets = optionalSets.filter((set) => set.section === 'geometry');
  const algebraPrep = prepSets.filter((set) => set.section !== 'geometry');
  const geometryPrep = prepSets.filter((set) => set.section === 'geometry');

  const quarterCard = quarter && (
    <TestStartCard
      title={`📅 ${quarter.title}`}
      subtitle={quarter.subtitle}
      note={quarter.note}
      badge="NEW"
      badgeTone="green"
      onStart={quarter.onOpen}
      disabled={!quarter.onOpen}
      startLabel="▶️ Opening"
    />
  );

  const completedCard = completed && (
    <TestStartCard
      title={`🎓 ${completed.title}`}
      subtitle={completed.subtitle}
      note={completed.note}
      badge={completed.count > 0 ? `${completed.count} question` : "EMPTY"}
      onStart={completed.onStart}
      disabled={!completed.count || !completed.onStart}
      startLabel={completed.count ? `▶️ Start (${Math.min(50, completed.count)} question)` : "🔒 Finish the lesson first"}
      tone="blue"
    />
  );

  // Ingliz tili sahifasi: faqat ingliz tili testlari.
  if (!isPage && tests.kind === 'english') {
    return (
      <div className="rounded-3xl border-2 border-[#84d8ff] bg-gradient-to-br from-[#eef9ff] via-white to-[#eff6ff] p-5 sm:p-6 space-y-4 shadow-sm">
        <div>
          <span className="inline-block text-[10px] font-black uppercase tracking-widest bg-[#1cb0f6] text-white px-2.5 py-0.5 rounded-full mb-2">
            🇬🇧 English
          </span>
          <h2 className="text-lg sm:text-2xl font-black text-gray-800">English tests</h2>
          <p className="text-[11px] sm:text-sm font-bold text-gray-500 mt-1">
            A separate test for each section. The test window and questions are in English.
          </p>
          {testLangSwitch}
        </div>

        {(tests.unitTests || []).length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-500 px-1">
              Section tests - 10 questions each
            </h3>
            <TestSetGrid sets={tests.unitTests} />
          </div>
        )}

        {completedCard}
      </div>
    );
  }

  if (!isPage) {
    return (
      <div className="rounded-3xl border-2 border-[#84d8ff] bg-gradient-to-br from-[#eef9ff] via-white to-[#eff6ff] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-block text-[10px] font-black uppercase tracking-widest bg-[#1cb0f6] text-white px-2.5 py-0.5 rounded-full mb-2">
              📝 Tests
            </span>
            <h2 className="text-lg sm:text-2xl font-black text-gray-800">Weekly test and additional exercises</h2>
            <p className="text-[11px] sm:text-sm font-bold text-gray-500 mt-1">
              Not mandatory. New questions every time. If you make a mistake, practice on that topic.
            </p>
            {testLangSwitch}
          </div>
          {onOpenPrep && (
            <TestStartButton tone="blue" onClick={onOpenPrep}>
              📝 Test preparation (500)
            </TestStartButton>
          )}
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-500 px-1">
            📐 Algebra tests
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{weeklyCards('algebra')}</div>
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-500 px-1">
            📏 Geometry tests
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{weeklyCards('geometry')}</div>
          {completedCard}
        </div>

        {practice.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-500 px-1">
              ⚠️ Topics you made a mistake - 25 exercises
            </h3>
            <PracticeList items={practice} />
          </div>
        )}

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-500">
              📐 Additional algebra sets (3 × 50)
            </h3>
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
              NOT MANDATORY
            </span>
          </div>
          <TestSetGrid sets={algebraSets} />
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-500">
              📏 Additional geometry sets (3 × 50)
            </h3>
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
              NOT MANDATORY
            </span>
          </div>
          <TestSetGrid sets={geometrySets} />
        </div>
      </div>
    );
  }

  // Test hali qo‘shilmagan mavzu: faqat «Tez orada» kartasi.
  if (!topicSection) {
    return (
      <div className="space-y-5 pb-16">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-2xl sm:text-3xl font-black text-gray-800">📝 Tests</h1>
          {testLangSwitch}
        </header>
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-5 space-y-2">
          <span className="inline-block text-[10px] font-black uppercase tracking-widest bg-amber-100 text-amber-700 border border-amber-300 px-2.5 py-0.5 rounded-full">
            ⏳ Coming soon
          </span>
          <h2 className="text-lg sm:text-xl font-black text-gray-800">{topicName} test</h2>
          <p className="text-[11px] sm:text-sm font-bold text-gray-500">
            No test has been added for this topic yet. When the book is added, the test will appear on this page.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-16">
      <header className="space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-2xl sm:text-3xl font-black text-gray-800">📝 Tests</h1>
          {testLangSwitch}
        </div>
        <p className="text-xs sm:text-sm font-bold text-gray-500">
          {topicName} — only a test of this topic.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xs font-black uppercase tracking-wider text-gray-500 px-1">
          {topicSection === 'geometry' ? "📏 Geometry test - 50 questions" : "📐 Algebra test — 50 questions"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{weeklyCards(topicSection)}</div>
        <TestSetGrid sets={topicSection === 'geometry' ? geometryPrep : algebraPrep} />
        <TestSetGrid sets={topicSection === 'geometry' ? geometrySets : algebraSets} />
      </section>

      <section className="space-y-2">
        <h2 className="text-xs font-black uppercase tracking-wider text-gray-500 px-1">Other tests</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {completedCard}
          {quarterCard}
        </div>
      </section>

      {practice.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-xs font-black uppercase tracking-wider text-gray-500 px-1">
            ⚠️ Topics you made a mistake - 25 exercises
          </h2>
          <PracticeList items={practice} />
        </section>
      )}

    </div>
  );
}


// ==========================================
// Module: src/app.js
// ==========================================

const missedTopicsKey = (userId) => `duomath:test-missed:${userId}`;
const weeklyResultKey = (userId) => `duomath:test-weekly:${userId}`;
const quarterResultKey = (userId) => `duomath:test-quarter:${userId}`;
// Test oynasining tili: 'en' (standart) yoki 'uz'.
const testLangKey = 'duomath:test-lang';
function loadTestLang() {
  try {
    const raw = localStorage.getItem(testLangKey);
    return raw === 'uz' ? 'uz' : 'en';
  } catch (err) {
    return 'en';
  }
}

// Ko‘rinish rejimi: 'light' yoki 'dark'. Tanlov brauzerda saqlanadi.
const themeKey = 'duomath:theme';
function loadTheme() {
  try {
    return localStorage.getItem(themeKey) === 'dark' ? 'dark' : 'light';
  } catch (err) {
    return 'light';
  }
}

// Hafta kaliti (dushanba boshlanishi) — haftalik test natijasi shu haftaga bog‘lanadi.
function getWeekKey(date = new Date()) {
  const t = new Date(date);
  const day = (t.getDay() + 6) % 7;
  t.setDate(t.getDate() - day);
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
}

function App() {
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [realLeaderboard, setRealLeaderboard] = useState([]);
  const [winnersHistory, setWinnersHistory] = useState([]);
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);
  const [leaderboardError, setLeaderboardError] = useState('');

  const [rivalSettings, setRivalSettings] = useState(() => RivalService.loadSettings());
  const [rivalTick, setRivalTick] = useState(0);
  const [lastRaceOutcome, setLastRaceOutcome] = useState(null);

  const [activeWorld, setActiveWorld] = useState(1);
  const [world2Units, setWorld2Units] = useState(() => WorldService.getLoadedWorld2Units() || []);
  const [world2Loading, setWorld2Loading] = useState(false);
  const [world2Error, setWorld2Error] = useState('');

  const [pro30Units, setPro30Units] = useState(() => WorldService.getLoadedPro30Units() || []);
  const [pro30Loading, setPro30Loading] = useState(false);
  const [pro30Error, setPro30Error] = useState('');
  const [examWindowTick, setExamWindowTick] = useState(0);

  const [promotedTrophy, setPromotedTrophy] = useState(null);

  const [activeTab, setActiveTab] = useState("learn"); // learn, glossary, ranking, trophies, review
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [activeSubject, setActiveSubject] = useState('math'); // math, english
  const [activeTopic, setActiveTopic] = useState('math-algebra');
  const [vocabLang, setVocabLang] = useState('en'); // SAT Vocab savol tili: 'en' | 'uz'
  const [activeSession, setActiveSession] = useState(null);
  const [soundOn, setSoundOn] = useState(true);
  const [missedTopics, setMissedTopics] = useState({});
  const [weeklyResults, setWeeklyResults] = useState({});
  const [quarterResult, setQuarterResult] = useState(null);
  const [theme, setTheme] = useState(loadTheme);
  const [testLang, setTestLang] = useState(loadTestLang);
  const changeTestLang = (next) => {
    const lang = next === 'uz' ? 'uz' : 'en';
    setTestLang(lang);
    try {
      localStorage.setItem(testLangKey, lang);
    } catch (err) {
      console.error('Test language save failed:', err);
    }
  };

  const profileRef = useRef(profile);
  profileRef.current = profile;

  const weeklyExamWindow = useMemo(() => WorldService.getWeeklyExamWindowStatus(), [examWindowTick]);

  useEffect(() => {
    if (!profile?.id) {
      setMissedTopics({});
      setWeeklyResults({});
      setQuarterResult(null);
      return;
    }
    try {
      const rawQuarter = localStorage.getItem(quarterResultKey(profile.id));
      setQuarterResult(rawQuarter ? JSON.parse(rawQuarter) : null);
    } catch (err) {
      setQuarterResult(null);
    }
    try {
      const rawMissed = localStorage.getItem(missedTopicsKey(profile.id));
      const parsed = rawMissed ? JSON.parse(rawMissed) : {};
      setMissedTopics(parsed && typeof parsed === 'object' ? parsed : {});
    } catch (err) {
      setMissedTopics({});
    }
    try {
      const rawWeekly = localStorage.getItem(weeklyResultKey(profile.id));
      const parsedWeekly = rawWeekly ? JSON.parse(rawWeekly) : null;
      setWeeklyResults(
        parsedWeekly && typeof parsedWeekly === 'object' && !parsedWeekly.weekKey ? parsedWeekly : {}
      );
    } catch (err) {
      setWeeklyResults({});
    }
  }, [profile?.id]);
  const world2Unlocked = WorldService.isWorld2Unlocked(profile);
  const world1Stats = useMemo(() => WorldService.getWorld1Stats(allUnitsRegistry, profile), [profile]);
  const world2Stats = useMemo(() => WorldService.getWorld2Stats(world2Units, profile), [world2Units, profile]);
  const pro30Stats = useMemo(() => WorldService.getPro30Stats(pro30Units, profile), [pro30Units, profile]);
  const allLoadedUnits = useMemo(
    () => [...allUnitsRegistry, ...englishA2Units, ...biologyUnits, ...satVocabUnits, ...satMathUnits, ...world2Units, ...pro30Units],
    [world2Units, pro30Units]
  );

  // SAT Vocab mavzusi endi matematika fanida turadi.
  const isSatVocab = activeTopic === 'en-sat-vocab';
  // EN / UZ savol tili tugmasi endi Sozlamalar sahifasida.


  // Tanlangan fan/mavzu bo‘yicha darslik bo‘limlari
  const activeCourseUnits = useMemo(() => {
    if (isSatVocab) return satVocabUnits;
    if (activeSubject === 'english') return englishA2Units;
    if (activeSubject === 'biology') return biologyUnits;
    if (activeTopic === 'math-sat-math') return satMathUnits;
    if (activeWorld === 3) return pro30Units;
    if (activeWorld === 2) return world2Units;
    return allUnitsRegistry;
  }, [activeSubject, activeTopic, activeWorld, world2Units, pro30Units]);

  // Lug‘at bo‘limi va lug‘at testi tanlangan fanga mos bo‘limlardan yig‘iladi
  const glossaryUnits = useMemo(() => {
    if (isSatVocab) return satVocabUnits;
    if (activeSubject === 'english') return englishA2Units;
    if (activeSubject === 'biology') return biologyUnits;
    return [...allUnitsRegistry, ...world2Units, ...pro30Units];
  }, [activeSubject, activeTopic, world2Units, pro30Units]);

  const ensureWorld2Loaded = useCallback(async () => {
    const cached = WorldService.getLoadedWorld2Units();
    if (cached && cached.length > 0) {
      setWorld2Units(cached);
      setWorld2Error('');
      return cached;
    }
    setWorld2Loading(true);
    setWorld2Error('');
    try {
      const units = await WorldService.loadWorld2Units();
      setWorld2Units(units);
      return units;
    } catch (err) {
      setWorld2Error(err?.message || "A new section could not be loaded.");
      return [];
    } finally {
      setWorld2Loading(false);
    }
  }, []);

  const ensurePro30Loaded = useCallback(async () => {
    const cached = WorldService.getLoadedPro30Units();
    if (cached && cached.length > 0) {
      setPro30Units(cached);
      setPro30Error('');
      return cached;
    }
    setPro30Loading(true);
    setPro30Error('');
    try {
      const units = await WorldService.loadPro30Units();
      setPro30Units(units);
      return units;
    } catch (err) {
      setPro30Error(err?.message || "Pro tests were not loaded.");
      return [];
    } finally {
      setPro30Loading(false);
    }
  }, []);

  const handleChangeSubject = useCallback((subjectId) => {
    const subject = getSubject(subjectId);
    setActiveSubject(subject.id);
    const firstAvailable = subject.topics.find(t => t.available) || subject.topics[0];
    setActiveTopic(firstAvailable.id);
  }, []);

  const handleChangeTopic = useCallback((topicId) => {
    setActiveTopic(topicId);
  }, []);

  const handleSelectWorld = useCallback((targetWorld) => {
    setActiveWorld(targetWorld);
    if (targetWorld === 2 && WorldService.isWorld2Unlocked(profileRef.current)) {
      ensureWorld2Loaded();
    } else if (targetWorld === 3 && WorldService.getWeeklyExamWindowStatus().isOpen) {
      ensurePro30Loaded();
    }
  }, [ensureWorld2Loaded, ensurePro30Loaded]);

  const leaderboard = useMemo(
    () => RivalService.mergeLeaderboard(realLeaderboard, profile, rivalSettings),
    [realLeaderboard, profile, rivalSettings, rivalTick]
  );

  const handleChangeRivalSettings = useCallback((nextSettings) => {
    setRivalSettings(RivalService.saveSettings(nextSettings));
  }, []);

  useEffect(() => {
    sound.enabled = soundOn;
  }, [soundOn]);

  // Tungi/yorug‘ rejim: <html> ga `dark` klassi qo‘yiladi.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(themeKey, theme);
    } catch (err) {
      console.error("View not saved:", err);
    }
  }, [theme]);

  // Restore session & auto-sync daily streak + competition rollover on load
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
    // Mehmon rejimida bulutga so‘rov yubormaymiz.
    if (BackendService.isGuest(profileRef.current)) {
      setLeaderboardLoading(false);
      setLeaderboardError('');
      return;
    }
    setLeaderboardLoading(true);
    setLeaderboardError('');
    try {
      const latestProf = profileRef.current
        ? await BackendService.refreshActiveProfile(profileRef.current)
        : null;
      if (latestProf) setProfile(latestProf);

      const [entries, winners] = await Promise.all([
        BackendService.getLeaderboard(),
        BackendService.getCompetitionWinners()
      ]);
      setRealLeaderboard(entries);
      setWinnersHistory(winners);
      setRivalTick(t => t + 1);
    } catch (err) {
      setLeaderboardError(err?.message || "Failed to load rating.");
    } finally {
      setLeaderboardLoading(false);
    }
  }, []);

  // Preload real leaderboard quietly on login so lesson victory screen has live classmate comparisons
  useEffect(() => {
    if (!profile?.id || BackendService.isGuest(profile)) return;
    let active = true;
    BackendService.getLeaderboard()
      .then(entries => {
        if (active && Array.isArray(entries)) {
          setRealLeaderboard(entries);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [profile?.id]);

  // Keep rival hourly sessions & weekly 5h exam countdown ticking every 60s
  useEffect(() => {
    if (!profile?.id) return;
    const tickTimer = setInterval(() => {
      setExamWindowTick(t => t + 1);
      if (rivalSettings.enabled) {
        setRivalTick(t => t + 1);
      }
    }, 30000);
    return () => clearInterval(tickTimer);
  }, [profile?.id, rivalSettings.enabled]);

  // Load World 2 or Pro 30 silently ONLY if unlocked or if user has mistakes from those modules
  useEffect(() => {
    if (!profile?.id) return;
    if (WorldService.isWorld2Unlocked(profile) || WorldService.hasWorld2Mistakes(profile)) {
      ensureWorld2Loaded();
    }
    if (WorldService.hasPro30Mistakes(profile)) {
      ensurePro30Loaded();
    }
  }, [profile?.id, world2Unlocked, ensureWorld2Loaded, ensurePro30Loaded]);

  useEffect(() => {
    if (!profile || activeTab !== "ranking") return;
    refreshLeaderboard();
    const intervalId = setInterval(refreshLeaderboard, 20000);
    const onFocus = () => refreshLeaderboard();
    window.addEventListener("focus", onFocus);
    return () => {
      clearInterval(intervalId);
      window.removeEventListener("focus", onFocus);
    };
  }, [profile?.id, activeTab, refreshLeaderboard]);

  const checkTrophyPromotion = (prevGems, nextGems) => {
    const oldTrophy = getCurrentTrophyForGems(prevGems);
    const newTrophy = getCurrentTrophyForGems(nextGems);
    if (newTrophy && (!oldTrophy || newTrophy.rankIndex > oldTrophy.rankIndex)) {
      setPromotedTrophy(newTrophy);
      sound.playPurchase?.();
      if (typeof window !== 'undefined' && window.confetti) {
        window.confetti({ particleCount: 110, spread: 75, origin: { y: 0.55 } });
      }
    }
  };

  const handleLessonComplete = async (lessonId, xpEarned, meta = {}) => {
    const latest = profileRef.current;
    if (!latest) return;

    // Xato qilingan mavzu bo‘yicha 25 savollik mashq tugadi — mavzuni ro‘yxatdan olib tashlaymiz.
    if (lessonId.startsWith('practice_')) {
      const topicId = lessonId.slice('practice_'.length);
      setMissedTopics(prev => {
        if (!(topicId in prev)) return prev;
        const next = { ...prev };
        delete next[topicId];
        try {
          localStorage.setItem(missedTopicsKey(latest.id), JSON.stringify(next));
        } catch (err) {
          console.error('Missed topics save failed:', err);
        }
        return next;
      });
    }

    // Haftalik test natijasi: algebra va geometriya alohida saqlanadi.
    if (lessonId === 'g9-weekly-algebra' || lessonId === 'g9-weekly-geometry') {
      const section = lessonId === 'g9-weekly-geometry' ? 'geometry' : 'algebra';
      const total = 50;
      const accuracy = Math.max(0, Math.min(100, Number(meta?.accuracy ?? 0)));
      const result = {
        correct: Math.round((accuracy / 100) * total),
        total,
        accuracy,
        weekKey: getWeekKey(),
        completedAt: new Date().toISOString()
      };
      setWeeklyResults(prev => {
        const next = { ...prev, [section]: result };
        try {
          localStorage.setItem(weeklyResultKey(latest.id), JSON.stringify(next));
        } catch (err) {
          console.error('Weekly result save failed:', err);
        }
        return next;
      });
    }

    // Chorak test natijasi saqlanadi.
    if (lessonId === 'quarter_test') {
      const total = 50;
      const accuracy = Math.max(0, Math.min(100, Number(meta?.accuracy ?? 0)));
      const result = {
        correct: Math.round((accuracy / 100) * total),
        total,
        accuracy,
        completedAt: new Date().toISOString()
      };
      setQuarterResult(result);
      try {
        localStorage.setItem(quarterResultKey(latest.id), JSON.stringify(result));
      } catch (err) {
        console.error('Quarter result save failed:', err);
      }
    }

    let newUnlocked = [...(latest.unlockedLessons || ['1-1'])];

    if (meta?.passedExam && (lessonId === 'w1-gate' || lessonId === 'w1-jump')) {
      newUnlocked = [...new Set([...newUnlocked, 'w2-unlock', WORLD2_INFO.firstLessonId])];
      ensureWorld2Loaded();
    } else {
      const inPro30 = pro30Units.some(u => (u.lessons || []).some(l => l.id === lessonId));
      if (!inPro30) {
        const inEnglish = englishA2Units.some(u => (u.lessons || []).some(l => l.id === lessonId));
        const inBiology = biologyUnits.some(u => (u.lessons || []).some(l => l.id === lessonId));
        const inSatVocab = satVocabUnits.some(u => (u.lessons || []).some(l => l.id === lessonId));
        const inSatMath = satMathUnits.some(u => (u.lessons || []).some(l => l.id === lessonId));
        const inWorld2 = world2Units.some(u => (u.lessons || []).some(l => l.id === lessonId));
        const nextLessonId = LessonService.getNextLessonId(
          inEnglish
            ? englishA2Units
            : inSatVocab
            ? satVocabUnits
            : inSatMath
            ? satMathUnits
            : inBiology
            ? biologyUnits
            : inWorld2
            ? world2Units
            : allUnitsRegistry,
          lessonId,
          latest.unlockedLessons
        );
        if (nextLessonId) {
          newUnlocked = [...new Set([...newUnlocked, nextLessonId])];
        }
      }
    }

    const newCompletedList = [lessonId];
    if (lessonId.startsWith('pro-')) {
      const win = WorldService.getWeeklyExamWindowStatus();
      WorldService.recordWeeklyExamAttempt(latest.id, win.weekKey, lessonId, {
        status: 'completed',
        accuracy: meta?.accuracy ?? 100
      });
      newCompletedList.push(WorldService.getWeeklyExamMarkerId(win.weekKey, lessonId, 'done'));
    }

    const newCompleted = [...new Set([...(latest.completedLessons || []), ...newCompletedList])];
    const gemsEarned = Number(meta?.gemsEarned ?? (meta?.kind === 'chest' ? 40 : 15));
    const prevGems = Number(latest.gems ?? 0);
    const nextGems = prevGems + gemsEarned;

    checkTrophyPromotion(prevGems, nextGems);

    const nextOptimistic = {
      ...latest,
      xp: latest.xp + xpEarned,
      weeklyXp: (latest.weeklyXp ?? latest.xp) + xpEarned,
      monthlyXp: (latest.monthlyXp ?? latest.xp) + xpEarned,
      gems: nextGems,
      activeTrophy: getCurrentTrophyForGems(nextGems)?.id || latest.activeTrophy,
      unlockedLessons: newUnlocked,
      completedLessons: newCompleted
    };

    const outcome = RivalService.evaluateLessonRaceOutcome({
      realEntries: realLeaderboard,
      prevProfile: latest,
      nextProfile: nextOptimistic,
      settings: rivalSettings,
      leagueTab: 'weekly'
    });
    setLastRaceOutcome(outcome);
    setProfile(nextOptimistic);

    try {
      const updated = await BackendService.completeLessonProgress(latest, {
        xpEarned,
        gemsEarned,
        unlockedLessons: newUnlocked,
        completedLessons: newCompleted
      });
      if (updated) setProfile(updated);
    } catch (err) {
      console.error('Lesson completion sync failed:', err);
    }

    if (activeTab === "ranking") {
      refreshLeaderboard();
    }
  };

  const handleAntiCheatKick = async (lessonId, payload = {}) => {
    const latest = profileRef.current;
    if (!latest || !lessonId) return;
    const win = WorldService.getWeeklyExamWindowStatus();
    WorldService.recordWeeklyExamAttempt(latest.id, win.weekKey, lessonId, {
      status: 'kicked',
      ...payload
    });
    const kickedMarker = WorldService.getWeeklyExamMarkerId(win.weekKey, lessonId, 'kicked');
    const nextCompleted = [...new Set([...(latest.completedLessons || []), kickedMarker])];
    setProfile(prev => (prev ? { ...prev, completedLessons: nextCompleted } : prev));
    try {
      await BackendService.completeLessonProgress(latest, {
        xpEarned: 0,
        gemsEarned: 0,
        completedLessons: nextCompleted
      });
    } catch (err) {
      console.error('Anti-cheat lock sync failed:', err);
    }
  };

  const handleLoseHeart = async () => {
    const latest = profileRef.current;
    if (!latest) return;
    const nextHearts = Math.max(0, latest.hearts - 1);
    setProfile(prev => (prev ? { ...prev, hearts: nextHearts } : prev));
    await BackendService.updateProfile(latest.id, { hearts: nextHearts });
  };

  const handleRecordMistake = async (question, lessonId, extra = {}) => {
    const latest = profileRef.current;
    if (!latest) return;

    // Test savoli xato bo‘lsa, mavzuni eslab qolamiz (keyin 25 ta mashq taklif qilinadi).
    if (question?.topicId) {
      setMissedTopics(prev => {
        const next = { ...prev, [question.topicId]: (prev[question.topicId] || 0) + 1 };
        try {
          localStorage.setItem(missedTopicsKey(latest.id), JSON.stringify(next));
        } catch (err) {
          console.error('Missed topics save failed:', err);
        }
        return next;
      });
    }

    const nextBank = await BackendService.recordMistake(latest, question, lessonId, extra);
    setProfile(prev => (prev ? { ...prev, mistakesBank: nextBank } : prev));
  };

  const handleReviewCorrect = async (reviewQuestion) => {
    const latest = profileRef.current;
    if (!latest) return;
    const nextBank = await BackendService.clearMistake(latest, reviewQuestion);
    setProfile(prev => (prev ? { ...prev, mistakesBank: nextBank } : prev));
  };

  const handleReviewComplete = async (_lessonId, xpEarned, meta = {}) => {
    const latest = profileRef.current;
    if (!latest || !xpEarned) return;
    const gemsEarned = Number(meta?.gemsEarned ?? 10);
    const prevGems = Number(latest.gems ?? 0);
    const nextGems = prevGems + gemsEarned;

    checkTrophyPromotion(prevGems, nextGems);

    const nextOptimistic = {
      ...latest,
      xp: latest.xp + xpEarned,
      weeklyXp: (latest.weeklyXp ?? latest.xp) + xpEarned,
      monthlyXp: (latest.monthlyXp ?? latest.xp) + xpEarned,
      gems: nextGems,
      activeTrophy: getCurrentTrophyForGems(nextGems)?.id || latest.activeTrophy
    };

    const outcome = RivalService.evaluateLessonRaceOutcome({
      realEntries: realLeaderboard,
      prevProfile: latest,
      nextProfile: nextOptimistic,
      settings: rivalSettings,
      leagueTab: 'weekly'
    });
    setLastRaceOutcome(outcome);
    setProfile(nextOptimistic);

    try {
      const updated = await BackendService.completeLessonProgress(latest, {
        xpEarned,
        gemsEarned
      });
      if (updated) setProfile(updated);
    } catch (err) {
      console.error('Review completion sync failed:', err);
    }
  };

  const handleRefillHearts = async () => {
    const latest = profileRef.current;
    if (!latest || latest.hearts >= 5) return;

    const updated = await BackendService.emergencyRefillHearts(latest);
    if (updated) {
      setProfile(updated);
      sound.playCorrect();
    }
  };

  const handleChangeAvatar = async (avatar) => {
    const latest = profileRef.current;
    if (!latest) return;
    setProfile(prev => (prev ? { ...prev, avatar } : prev));
    const updated = await BackendService.updateAvatar(latest, avatar);
    if (updated) setProfile(updated);
  };

  const handleAcknowledgeRewards = async () => {
    const latest = profileRef.current;
    if (!latest) return;
    const updated = await BackendService.acknowledgePendingRewards(latest);
    if (updated) setProfile(updated);
  };

  const startLessonSession = async (lesson) => {
    const latest = profileRef.current;
    if (!latest) return;

    // Nazariya darsi: test emas, tushuntirish oynasi (jon yo‘qotilmaydi, xatolar to‘snaydi)
    if (lesson?.kind === 'theory') {
      setLastRaceOutcome(null);
      setActiveSession({
        isReview: false,
        isTheory: true,
        lesson,
        questions: [],
        sessionKey: `theory-${lesson.id}-${Date.now()}`
      });
      return;
    }

    if (lesson?.isGrade9Test) {
      const status = getGrade9TestStatus();
      if (!status.isOpen) {
        alert(`⏳ ${status.message}\\n\\nTrial period: ${status.windowLabel}`);
        return;
      }
    }

    if (lesson?.weeklyGated) {
      const win = WorldService.getWeeklyExamWindowStatus();
      if (!win.isOpen) {
        alert(`⏳ This week's exam is now closed! To open: ${win.opensInText} (${win.windowLabel}).`);
        return;
      }
      const lock = WorldService.getWeeklyExamLessonLock(latest, win.weekKey, lesson.id);
      if (lock?.status === 'kicked') {
        alert("🚨 Anti-Cheat: Your attempt for this week has been closed due to site/window exit!");
        return;
      }
      if (lock?.status === 'completed') {
        alert("✅ You have already passed this week's exam! It will reopen next week.");
        return;
      }
    }

    // Har qanday test (sinov, haftalik, mashq, to‘plam) yurak va Review to‘sig‘ini chetlab o‘tadi.
    const isTestLesson = !!(lesson?.isGrade9Test || lesson?.isTest);
    const pendingMistakes = (latest.mistakesBank || []).length;
    if (!isTestLesson && pendingMistakes >= 10) {
      sound.playWarningAlarm();
      alert(`🚨 in the Review section ${pendingMistakes} error has accumulated! Take the Review test before starting a new lesson.`);
      setActiveTab("review");
      return;
    }
    if (pendingMistakes > 0) {
      sound.playWarningAlarm();
    }

    if (!isTestLesson && (latest.hearts ?? 5) <= 0) {
      if (confirm("Your lives are gone! Shall we start the lesson by restoring souls to 5 ❤️ for free?")) {
        await handleRefillHearts();
      } else {
        return;
      }
    }

    // SAT Vocab: past daraja uchun savol o‘zbekcha bo‘ladi, javoblar inglizcha qoladi.
    // Test boshlangach til yana inglizchaga qaytadi.
    const useUzPrompt = activeTopic === 'en-sat-vocab' && vocabLang === 'uz' && lesson?.kind === 'vocab';
    const sessionLesson = useUzPrompt
      ? {
          ...lesson,
          questions: lesson.questions.map(q =>
            q.questionUz ? { ...q, question: q.questionUz } : q
          )
        }
      : lesson;

    const recentIds = (latest.recentQuestions && latest.recentQuestions[lesson.id]) || [];
    // Sattashkent MathBook: savollar kitobdagi tartibda, mavzu aralashtirilmaydi.
    // Variantlar (A–D) esa har safar aralashtiriladi.
    const OPT_LABELS = ['A', 'B', 'C', 'D'];
    const sessionQuestions = sessionLesson?.fixedOrder
      ? sessionLesson.questions
          .slice(0, Math.min(sessionLesson.sessionSize || sessionLesson.questions.length, sessionLesson.questions.length))
          .map(q => {
            if (q.type !== 'sat_mc' || !Array.isArray(q.options)) return { ...q };
            const options = shuffleArray(q.options).map((opt, i) => ({
              ...opt,
              label: OPT_LABELS[i] || String(i + 1)
            }));
            return { ...q, options };
          })
      : LessonService.buildRandomLessonSession(
          sessionLesson,
          recentIds,
          sessionLesson.sessionSize || 7
        );
    // SAT Vocab: test boshlangach til inglizchaga qaytadi. Matematikada tanlov saqlanadi.
    const keepLang = activeSubject === 'math' && !isSatVocab;
    if (!keepLang && vocabLang !== 'en') setVocabLang('en');
    const nextRecent = BackendService.computeNextRecentQuestions(
      latest,
      lesson.id,
      sessionQuestions.map(q => q.id),
      lesson.questions.length
    );

    setProfile(prev => (prev ? { ...prev, recentQuestions: nextRecent } : prev));
    BackendService.updateProfile(latest.id, { recentQuestions: nextRecent });

    // Matematika darslarida topshiriq inglizcha buyruq bilan ko‘rsatiladi (Solve, Simplify ...).
    // UZ tanlansa, o‘zbekcha topshiriq ko‘rsatiladi.
    const preparedQuestions = activeSubject === 'math'
      ? (vocabLang === 'uz'
          ? sessionQuestions.map(q => {
              const { promptEn, ...rest } = q;
              return rest;
            })
          : withEnglishPrompts(sessionQuestions))
      : sessionQuestions;

    setLastRaceOutcome(null);
    setActiveSession({
      isReview: false,
      lesson: sessionLesson,
      questions: preparedQuestions,
      sessionKey: `${lesson.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    });
  };

  // Lug‘at bo‘limidan test: tanlangan mavzularning so‘zlaridan 10 ta savol.
  // Har bir to‘g‘ri javob uchun +2 XP.
  const startGlossaryQuizSession = (selectedUnits = []) => {
    if (!profileRef.current) return;
    const chosen = Array.isArray(selectedUnits) ? selectedUnits : [];
    const quizUnits = chosen.length === 0
      ? glossaryUnits
      : glossaryUnits.filter(u => chosen.includes(u.unitLabel || `Unit ${u.id}`));
    const quiz = GlossaryQuizService.buildGlossaryQuizSession(quizUnits, 10);
    if (!quiz.questions.length) return;

    const quizLesson = {
      id: 'glossary-quiz',
      title: "Vocabulary Test",
      subtitle: `${quiz.questions.length} ta word • +${quiz.xp} XP`,
      kind: 'glossary',
      forgiving: true,
      xp: quiz.xp,
      sessionSize: quiz.questions.length,
      questions: quiz.questions
    };

    setLastRaceOutcome(null);
    setActiveSession({
      isReview: false,
      isGlossaryQuiz: true,
      lesson: quizLesson,
      questions: quiz.questions,
      sessionKey: `glossary-${Date.now()}`
    });
  };

  const startWorld1ExamSession = (mode = 'jump') => {
    const latest = profileRef.current;
    if (!latest) return;
    if (mode === 'gate' && !WorldService.getWorld1Stats(allUnitsRegistry, latest).allLessonsDone) {
      alert("To take the final test, first complete all 45 lessons in Fundamentals of Algebra (or choose the 10/10 Jump Test).");
      return;
    }

    const exam = WorldService.buildWorld1ExamSession(allUnitsRegistry, mode);
    setLastRaceOutcome(null);
    setActiveSession({
      isReview: false,
      lesson: exam.lesson,
      questions: exam.questions,
      sessionKey: `${exam.lesson.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    });
  };

  const startReviewSession = () => {
    const latest = profileRef.current;
    if (!latest) return;
    const allQuestionUnits = [...allLoadedUnits];
    const reviewQuestions = LessonService.buildReviewSession(latest.mistakesBank || [], allQuestionUnits, 10);
    if (reviewQuestions.length === 0) {
      setActiveTab("review");
      return;
    }

    const reviewLesson = {
      id: "review",
      title: "Mistake Review",
      xp: Math.max(10, reviewQuestions.length * 3),
      questions: reviewQuestions
    };

    setLastRaceOutcome(null);
    setActiveSession({
      isReview: true,
      lesson: reviewLesson,
      questions: reviewQuestions,
      sessionKey: `review-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    });
  };

  const handleLogout = async () => {
    try {
      await BackendService.logout();
    } finally {
      setActiveSession(null);
      setLastRaceOutcome(null);
      setRealLeaderboard([]);
      setWinnersHistory([]);
      setPromotedTrophy(null);
      setActiveWorld(1);
      setProfile(null);
      setActiveTab("learn");
    }
  };

  // Maktab rejimi: fan -> mavzu ochish va darsni boshlash.
  // Diqqat: bu hooklar erta `return` lardan OLDIN turishi shart (React qoidasi).
  const subjectForTopic = (topicId) =>
    topicId && topicId.startsWith('en-') ? 'english' : topicId && topicId.startsWith('bio-') ? 'biology' : 'math';
  const openTopicTab = useCallback((topicId, tab) => {
    setActiveSubject(subjectForTopic(topicId));
    setActiveTopic(topicId);
    setActiveWorld(1);
    setActiveTab(tab || 'learn');
  }, []);
  const startTopicLesson = useCallback(
    (topicId) => {
      const units =
        topicId === 'en-a2-registon'
          ? englishA2Units
          : topicId === 'bio-9-sinf'
          ? biologyUnits
          : topicId === 'math-sat-math'
          ? satMathUnits
          : topicId === 'math-geometry'
          ? []
          : allUnitsRegistry;
      const lesson = units.flatMap((u) => u.lessons || []).find((l) => l && l.questions && l.questions.length > 0);
      if (!lesson) {
        alert("A textbook for this subject will be added soon.");
        return;
      }
      setActiveSubject(subjectForTopic(topicId));
      setActiveTopic(topicId);
      setActiveWorld(1);
      setActiveTab('learn');
      startLessonSession(lesson);
    },
    [startLessonSession]
  );
  const handleUpdateProfile = useCallback(async (patch) => {
    const latest = profileRef.current;
    if (!latest?.id || !patch) return;
    setProfile((prev) => (prev ? { ...prev, ...patch } : prev));
    try {
      const updated = await BackendService.updateProfile(latest.id, patch);
      if (updated) setProfile(updated);
    } catch (err) {
      console.error("Profile not saved:", err);
    }
  }, []);

  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white text-gray-500 p-6">
        <div className="w-14 h-14 rounded-2xl bg-[#2563eb] text-white font-black text-3xl flex items-center justify-center shadow-[0_4px_0_#1d4ed8] animate-bounce mb-4">
          ∑
        </div>
        <p className="font-black text-lg text-gray-700">Loading DuoMath...</p>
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

  const mistakesCount = (profile.mistakesBank || []).length;
  const gems = Number(profile.gems ?? 0);
  const currentTrophyObj = getCurrentTrophyForGems(gems);
  const unlockedTrophiesCount = getUnlockedTrophiesCount(gems);

  // Test markazi: haftalik test, xato mavzusi mashqi, 300 va 500 savollik to‘plamlar.
  const testUnits = [...allUnitsRegistry, ...world2Units, ...pro30Units];
  const completedTestPool = countCompletedLessonQuestions(testUnits, profile.completedLessons || []);
  const englishCompletedPool = countCompletedLessonQuestions(englishA2Units, profile.completedLessons || []);
  const startTest = (builder) => {
    const lesson = builder();
    if (lesson) startLessonSession(lesson);
  };
  // Quarter test: 160-question Algebra160 bank (16 topics).
  const quarterPoolCount = countQuarterTestPool();
  const weekKey = getWeekKey();
  // Har mavzu sahifasi o‘z testini ko‘rsatadi. Test faqat algebra va geometriyada bor.
  const activeTopicInfo = getTopic(activeSubject, activeTopic) || {};
  const topicTestSection =
    activeSubject === 'math' && activeTopic === 'math-algebra'
      ? 'algebra'
      : activeSubject === 'math' && activeTopic === 'math-geometry'
      ? 'geometry'
      : null;
  const testHub = {
    section: topicTestSection,
    topicName: activeTopicInfo.name || "This is the topic",
    weeklies: WEEKLY_TEST_SECTIONS.map((info) => {
      const saved = weeklyResults[info.section];
      return {
        ...info,
        note: WEEKLY_TEST_INFO.note,
        result: saved && saved.weekKey === weekKey ? saved : null,
        onStart: () => startTest(() => buildWeeklyTestLesson(info.section, Date.now()))
      };
    }),
    quarter: {
      title: QUARTER_TEST_INFO.title,
      subtitle: QUARTER_TEST_INFO.subtitle,
      note: QUARTER_TEST_INFO.note,
      onOpen: () => setActiveTab('quarter')
    },
    completed: {
      title: "A test from my finished lessons",
      subtitle: "50 of the lesson questions you have solved",
      note:
        completedTestPool > 0
          ? `In the pool ${completedTestPool} I have a question`
          : "Complete at least one lesson first",
      count: completedTestPool,
      onStart:
        completedTestPool > 0
          ? () =>
              startTest(() =>
                buildCompletedLessonsTest(testUnits, profile.completedLessons || [], Date.now())
              )
          : null
    },
    practice: Object.keys(missedTopics)
      .filter((topicId) => missedTopics[topicId] > 0)
      .map((topicId) => {
        const topic = getBankTopic(topicId);
        if (!topic) return null;
        return {
          id: topicId,
          label: topic.label,
          section: topic.section,
          count: missedTopics[topicId],
          onStart: () => startTest(() => buildPracticeLesson(topicId, Date.now()))
        };
      })
      .filter(Boolean),
    optionalSets: OPTIONAL_TEST_SETS.map((set) => ({
      ...set,
      subtitle: `${set.count} question • ${set.section === 'geometry' ? "Geometry" : 'Algebra'} • not mandatory`,
      onStart: () => startTest(() => buildOptionalTestLesson(set.id, Date.now()))
    })),
    prepSets: PREP_TEST_SETS.map((set) => ({
      ...set,
      subtitle: `${set.count} question • ${set.section === 'geometry' ? "Geometry" : 'Algebra'}`,
      onStart: () => startTest(() => buildPrepTestLesson(set.id, Date.now()))
    })),
    onOpenPrep: () => setActiveTab('tests'),
    testLang,
    onSetTestLang: changeTestLang
  };
  // Ingliz tili sahifasi: faqat ingliz tili testlari (matematika testlari bu yerga kirmaydi).
  const englishTests =
    activeSubject === 'english'
      ? {
          kind: 'english',
          unitTests: englishA2Units
            .map((unit) => {
              const count = countUnitTestQuestions(unit);
              if (!count) return null;
              return {
                id: `en_test_${unit.id}`,
                title: `${unit.unitLabel || unit.title} test`,
                subtitle: `${Math.min(count, 10)} question • in English`,
                count,
                onStart: () => startTest(() => buildUnitTestLesson(unit, Date.now()))
              };
            })
            .filter(Boolean),
          completed: {
            title: "A test from my finished lessons",
            subtitle: "50 English lessons that you have solved yourself",
            note:
              englishCompletedPool > 0
                ? `In the pool ${englishCompletedPool} I have a question`
                : "Complete at least one English class first",
            count: englishCompletedPool,
            onStart:
              englishCompletedPool > 0
                ? () =>
                    startTest(() =>
                      buildCompletedLessonsTest(englishA2Units, profile.completedLessons || [], Date.now())
                    )
                : null
          }
        }
      : null;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#ffffff] text-[#4b4b4b]">
      {/* Competition Winner Celebration Modal */}
      {Array.isArray(profile.pendingRewards) && profile.pendingRewards.length > 0 && !activeSession && (
        <RewardClaimModal
          rewards={profile.pendingRewards}
          onAcknowledge={handleAcknowledgeRewards}
        />
      )}

      {/* Automatic Trophy Promotion Celebration Banner/Modal */}
      {promotedTrophy && !activeSession && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-sm bg-white rounded-3xl border-4 border-[#2563eb] p-6 text-center shadow-2xl space-y-4">
            <div className="text-5xl">{promotedTrophy.emoji}</div>
            <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-[#1d4ed8] text-xs font-black uppercase tracking-wider">
              🎉 New Trophy Level ({promotedTrophy.rankIndex}/25)
            </span>
            <h3 className="text-2xl font-black text-gray-800">{promotedTrophy.name}</h3>
            <p className="text-xs sm:text-sm font-bold text-gray-500">
              Your diamonds {promotedTrophy.requiredGems.toLocaleString()} 💎 and your trophy is automatically raised!
            </p>
            <Button3D
              variant="green"
              size="lg"
              onClick={() => {
                setPromotedTrophy(null);
                setActiveTab("trophies");
              }}
            >
              🏅 View Path of Trophies
            </Button3D>
            <button
              type="button"
              onClick={() => setPromotedTrophy(null)}
              className="text-xs font-black text-gray-400 hover:text-gray-600"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Active Lesson or Review Modal */}
      {activeSession && activeSession.isTheory && (
        <TheoryModal
          key={activeSession.sessionKey}
          lesson={activeSession.lesson}
          onComplete={handleLessonComplete}
          onClose={() => setActiveSession(null)}
        />
      )}
      {activeSession && !activeSession.isTheory && (
        <LessonModal
          key={activeSession.sessionKey}
          lesson={activeSession.lesson}
          sessionQuestions={activeSession.questions}
          poolSize={activeSession.lesson.questions.length}
          testLang={testLang}
          hearts={profile.hearts}
          gems={profile.gems}
          isReviewMode={!!activeSession.isReview}
          raceOutcome={lastRaceOutcome}
          onOpenLeaderboard={() => {
            setActiveSession(null);
            setLastRaceOutcome(null);
            setActiveTab("ranking");
          }}
          onOpenWorld2={() => {
            setActiveSession(null);
            setLastRaceOutcome(null);
            setActiveTab("learn");
            setActiveWorld(2);
            ensureWorld2Loaded();
          }}
          onClose={() => {
            setActiveSession(null);
            setLastRaceOutcome(null);
          }}
          onComplete={
            activeSession.isReview || activeSession.isGlossaryQuiz ? handleReviewComplete : handleLessonComplete
          }
          onAntiCheatKick={handleAntiCheatKick}
          onLoseHeart={handleLoseHeart}
          onRefillHearts={handleRefillHearts}
          onRecordMistake={handleRecordMistake}
          onReviewCorrect={handleReviewCorrect}
          onPlayAnotherRound={
            activeSession.isReview
              ? ((profile.mistakesBank || []).length > 0 ? startReviewSession : null)
              : activeSession.isGlossaryQuiz
              ? startGlossaryQuizSession
              : activeSession.lesson?.examMode
              ? () => startWorld1ExamSession(activeSession.lesson.examMode)
              : () => startLessonSession(activeSession.lesson)
          }
        />
      )}

      {/* Left Navigation Sidebar (Desktop) */}
      <aside className="sidebar-shell hidden md:flex flex-col w-64 border-r-2 border-[#e5e5e5] px-4 py-6 justify-between shrink-0 h-screen sticky top-0 bg-gradient-to-b from-white to-[#f8fbff]">
        <div>
          {/* Brand */}
          <div className="flex items-center gap-3 px-3 mb-8 cursor-pointer" onClick={() => setActiveTab("learn")}>
            <div className="w-10 h-10 rounded-2xl bg-[#2563eb] flex items-center justify-center text-white font-black text-2xl shadow-[0_3px_0_#1d4ed8]">
              ∑
            </div>
            <div>
              <h1 className="font-black text-2xl tracking-wider text-[#2563eb]">DuoMath</h1>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                {isSatVocab
                  ? 'SAT Vocab • Sattashkent'
                  : activeSubject === 'english'
                  ? "English • A2"
                  : activeSubject === 'biology'
                  ? "Biology • Grade 9"
                  : "SAT Math"}
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1.5">
            <button
              onClick={() => setActiveTab("learn")}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl font-black text-[13px] uppercase tracking-wide transition-colors ${
                activeTab === "learn"
                  ? "bg-[#ddf4ff] text-[#1cb0f6] border-2 border-[#84d8ff]"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <span className="text-xl">🗺️</span>
              <span>Study Map</span>
            </button>

            <button
              onClick={() => setActiveTab("tests")}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl font-black text-[13px] uppercase tracking-wide transition-colors ${
                activeTab === "tests"
                  ? "bg-[#ddf4ff] text-[#1cb0f6] border-2 border-[#84d8ff]"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <span className="text-xl">📝</span>
              <span>Tests</span>
            </button>

            <button
              onClick={() => setActiveTab("quarter")}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl font-black text-[13px] uppercase tracking-wide transition-colors ${
                activeTab === "quarter"
                  ? "bg-[#dbeafe] text-[#1d4ed8] border-2 border-[#2563eb]"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <span className="text-xl">📅</span>
              <span>Quarter test</span>
            </button>

            <button
              onClick={() => setActiveTab("glossary")}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl font-black text-[13px] uppercase tracking-wide transition-colors ${
                activeTab === "glossary"
                  ? "bg-[#ddf4ff] text-[#1cb0f6] border-2 border-[#84d8ff]"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <span className="text-xl">📖</span>
              <span>Vocabulary & Rules</span>
            </button>

            <button
              onClick={() => setActiveTab("ranking")}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl font-black text-[13px] uppercase tracking-wide transition-colors ${
                activeTab === "ranking"
                  ? "bg-[#ddf4ff] text-[#1cb0f6] border-2 border-[#84d8ff]"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <span className="text-xl">🏆</span>
              <span>Classmates</span>
            </button>

            <button
              onClick={() => setActiveTab("trophies")}
              className={`w-full flex items-center justify-between gap-2 px-3.5 py-3 rounded-2xl font-black text-[13px] uppercase tracking-wide transition-colors ${
                activeTab === "trophies"
                  ? "bg-amber-50 text-amber-600 border-2 border-amber-300"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <span className="flex items-center gap-3">
                <span className="text-xl">🏅</span>
                <span>Trophies</span>
              </span>
              <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                {unlockedTrophiesCount}/{TROPHIES_CATALOG.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("school")}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl font-black text-[13px] uppercase tracking-wide transition-colors ${
                activeTab === "school"
                  ? "bg-[#dbeafe] text-[#1d4ed8] border-2 border-[#2563eb]"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <span className="text-xl">🏫</span>
              <span>School</span>
            </button>

            <button
              onClick={() => setActiveTab("settings")}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl font-black text-[13px] uppercase tracking-wide transition-colors ${
                activeTab === "settings"
                  ? "bg-[#ddf4ff] text-[#1cb0f6] border-2 border-[#84d8ff]"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <span className="text-xl">⚙️</span>
              <span>Settings</span>
            </button>

            <button
              onClick={() => {
                if (mistakesCount > 0) sound.playWarningAlarm();
                setActiveTab("review");
              }}
              className={`w-full flex items-center justify-between gap-2 px-4 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-all ${
                mistakesCount > 0
                  ? activeTab === "review"
                    ? "bg-[#ff4b4b] text-white border-2 border-[#cc2929] alert-pulse"
                    : "bg-[#ffdfe0] text-[#cc2929] border-2 border-[#ff4b4b] alert-pulse"
                  : activeTab === "review"
                  ? "bg-[#ddf4ff] text-[#1cb0f6] border-2 border-[#84d8ff]"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <span className="flex items-center gap-3">
                <span className="text-xl">{mistakesCount > 0 ? "🚨" : "🔁"}</span>
                <span>Review</span>
              </span>
              {mistakesCount > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-xs font-black ${
                  activeTab === "review" ? "bg-white text-[#cc2929]" : "bg-[#ff4b4b] text-white"
                }`}>
                  {mistakesCount}
                </span>
              )}
            </button>
          </nav>
        </div>

        {/* Fan & Mavzu tanlash + Account Summary (pastki chap burchak) */}
        <div className="space-y-3">
        <SubjectTopicBar
          subjects={SUBJECTS}
          activeSubject={activeSubject}
          activeTopic={activeTopic}
          onChangeSubject={handleChangeSubject}
          onChangeTopic={handleChangeTopic}
        />
        <div className="sidebar-profile p-3.5 bg-gradient-to-br from-[#f8fbff] to-[#eff6ff] rounded-2xl border-2 border-[#dbeafe] space-y-2.5">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl shrink-0">{profile.avatar || "🦊"}</span>
            <div className="min-w-0">
              <p className="font-extrabold text-sm text-gray-800 truncate">{profile.name}</p>
              <p className="text-[11px] font-bold text-gray-400 truncate">
                {profile.xp} XP • {unlockedTrophiesCount} trophy
              </p>
            </div>
          </div>
          {currentTrophyObj && (
            <div>
              <TrophyBadgePill gems={gems} compact />
            </div>
          )}
          <div className="flex gap-2">
            <Button3D
              variant="outline"
              size="sm"
              onClick={() => setActiveTab("school")}
              className="flex-1"
            >
              🏫 School
            </Button3D>
            <Button3D
              variant="outline"
              size="sm"
              onClick={() => setActiveTab("settings")}
              className="flex-1"
            >
              ⚙️ Settings
            </Button3D>
          </div>
          <Button3D
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="w-full text-red-500 border-red-200 hover:bg-red-50"
          >
            🚪 Sign out of the account
          </Button3D>
        </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 flex flex-col pb-20 md:pb-8">
        {/* Top Header Bar */}
        <header className="sticky top-0 bg-white/95 backdrop-blur z-20 border-b-2 border-[#e8f0fe] shadow-[0_2px_14px_-8px_rgba(37,99,235,0.25)] px-3 sm:px-4 md:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-2">
          {/* Mobile Brand & Profile */}
          <div className="flex md:hidden items-center gap-1.5 min-w-0 flex-1">
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#2563eb] text-white font-black flex items-center justify-center text-base sm:text-lg shrink-0 shadow-[0_2px_0_#1d4ed8]">∑</span>
            <span className="font-extrabold text-xs sm:text-sm text-gray-800 truncate">
              {profile.avatar || "🦊"} {profile.name}
            </span>
            {currentTrophyObj && <span className="shrink-0" title={currentTrophyObj.name}>{currentTrophyObj.emoji}</span>}
          </div>

          {/* Gamification Stats */}
          <div className="flex items-center gap-1.5 sm:gap-4 md:gap-5 ml-auto shrink-0">
            <StreakFlame streak={profile.streak || 1} />

            <div className="flex items-center gap-0.5 sm:gap-1 font-black text-[#ffc800]" title="Jami XP">
              <span className="text-base sm:text-xl">⚡</span>
              <span className="text-xs sm:text-base font-extrabold text-amber-600">{profile.xp}</span>
            </div>

            <button
              type="button"
              onClick={() => setActiveTab("trophies")}
              className="flex items-center gap-0.5 sm:gap-1 font-black text-[#1cb0f6] hover:bg-sky-50 px-1 sm:px-2 py-1 rounded-xl transition"
              title="Diamonds - Unlocking the Path of Trophies"
            >
              <span className="text-lg sm:text-2xl">💎</span>
              <span className="text-xs sm:text-base font-extrabold">{gems}</span>
            </button>

            <HeartCounter
              hearts={profile.hearts !== undefined ? profile.hearts : 5}
              onRefill={handleRefillHearts}
            />

            <button
              onClick={() => setSoundOn(!soundOn)}
              className="hidden sm:block p-1 sm:p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition text-sm sm:text-base"
              title={soundOn ? "Mute" : "Turn on the sound"}
            >
              {soundOn ? "🔊" : "🔇"}
            </button>


          </div>
        </header>

        {/* Persistent Annoying Red Alert Banner when Review Mistakes > 0 */}
        {mistakesCount > 0 && activeTab !== "review" && (
          <div className="bg-[#ff4b4b] text-white px-4 md:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-md">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-black">
              <span className="text-lg animate-bounce">🚨</span>
              <span>
                ATTENTION! In Review {mistakesCount} error not resolved! {mistakesCount < 10 ? "The red signal will not go off until it drops to 0." : "10+ Bugs Collected - Solve Now!"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                sound.playWarningAlarm();
                setActiveTab("review");
              }}
              className="px-3.5 py-1.5 rounded-xl bg-white text-[#cc2929] font-black text-xs uppercase tracking-wider shadow-sm hover:bg-red-50 transition alert-pulse"
            >
              ⚡ Unlock Review ({mistakesCount})
            </button>
          </div>
        )}

        {/* Dynamic Views */}
        <div className="flex-1 px-4 md:px-8 py-6 max-w-4xl mx-auto w-full">
          {activeTab === "learn" && (
            <>
            <div className="md:hidden mb-4">
              <SubjectTopicBar
                subjects={SUBJECTS}
                activeSubject={activeSubject}
                activeTopic={activeTopic}
                onChangeSubject={handleChangeSubject}
                onChangeTopic={handleChangeTopic}
              />
            </div>
            <LearningPathView
              units={activeCourseUnits}
              hideWorlds={activeSubject !== 'math' || activeTopic === 'math-sat-math' || isSatVocab}
              courseLabel={
                isSatVocab
                  ? 'Sattashkent Vocab'
                  : activeSubject === 'english'
                  ? "English language A2"
                  : activeSubject === 'biology'
                  ? "Biology • Grade 9"
                  : undefined
              }
              unlockedLessons={profile.unlockedLessons || ["1-1"]}
              completedLessons={profile.completedLessons || []}
              onStartLesson={startLessonSession}
              activeWorld={activeWorld}
              onSelectWorld={handleSelectWorld}
              world1Stats={world1Stats}
              world2Stats={world2Stats}
              pro30Stats={pro30Stats}
              world2Unlocked={world2Unlocked}
              world2Loading={world2Loading}
              world2Error={world2Error}
              pro30Loading={pro30Loading}
              pro30Error={pro30Error}
              weeklyExamWindow={weeklyExamWindow}
              getWeeklyExamLock={(lessonId) =>
                WorldService.getWeeklyExamLessonLock(profile, weeklyExamWindow.weekKey, lessonId)
              }
              onStartGateExam={() => startWorld1ExamSession('gate')}
              onStartJumpExam={() => startWorld1ExamSession('jump')}
              tests={englishTests}
            />
            </>
          )}

          {activeTab === "glossary" && (
            <GlossaryView
              units={glossaryUnits}
              onStartQuiz={startGlossaryQuizSession}
              heading={
                isSatVocab
                  ? "SAT Vocab"
                  : activeSubject === 'biology'
                  ? "Biology Vocabulary"
                  : activeSubject === 'english'
                  ? "English Vocabulary"
                  : "Math Vocabulary"
              }
            />
          )}

          {activeTab === "tests" && <TestCenterView tests={testHub} />}

          {activeTab === "quarter" && (
            <QuarterTestView
              poolCount={quarterPoolCount}
              result={quarterResult}
              onStart={() =>
                startTest(() => buildQuarterTestLesson(Date.now()))
              }
            />
          )}

          {activeTab === "school" && (
            <SchoolView profile={profile} onOpenTopic={openTopicTab} onStartLesson={startTopicLesson} />
          )}

          {activeTab === "settings" && (
            <SettingsView
              profile={profile}
              testLang={testLang}
              onChangeTestLang={changeTestLang}
              vocabLang={vocabLang}
              onChangeVocabLang={setVocabLang}
              theme={theme}
              onChangeTheme={setTheme}
              soundOn={soundOn}
              onToggleSound={() => setSoundOn(!soundOn)}
              onOpenSchool={() => setActiveTab('school')}
              onLogout={handleLogout}
              onUpdateProfile={handleUpdateProfile}
            />
          )}

          {activeTab === "ranking" && (
            <LeaderboardView
              entries={leaderboard}
              winnersHistory={winnersHistory}
              currentUserId={profile.id}
              loading={leaderboardLoading}
              error={leaderboardError}
              onRefresh={refreshLeaderboard}
              onOpenTrophies={() => setActiveTab("trophies")}
              rivalSettings={rivalSettings}
              onChangeRivalSettings={handleChangeRivalSettings}
            />
          )}

          {activeTab === "trophies" && (
            <TrophiesView
              profile={profile}
              onChangeAvatar={handleChangeAvatar}
            />
          )}

          {activeTab === "review" && (
            <ReviewView
              mistakesBank={profile.mistakesBank || []}
              units={[...allLoadedUnits]}
              onStartReview={startReviewSession}
              onGoToLearn={() => setActiveTab("learn")}
            />
          )}
        </div>
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur border-t-2 border-[#e8f0fe] shadow-[0_-4px_16px_-10px_rgba(37,99,235,0.35)] px-1.5 py-1.5 flex items-stretch justify-between gap-1 z-30">
        <button
          onClick={() => setActiveTab("learn")}
          className={`shrink-0 flex-1 flex flex-col items-center py-1 px-1.5 font-black text-[10px] ${activeTab === "learn" ? "text-[#1cb0f6]" : "text-gray-400"}`}
        >
          <span className="text-lg">🗺️</span>
          <span>Map</span>
        </button>
        <button
          onClick={() => setActiveTab("tests")}
          className={`shrink-0 flex-1 flex flex-col items-center py-1 px-1.5 font-black text-[10px] ${activeTab === "tests" ? "text-[#1cb0f6]" : "text-gray-400"}`}
        >
          <span className="text-lg">📝</span>
          <span>Tests</span>
        </button>
        <button
          onClick={() => setActiveTab("school")}
          className={`shrink-0 flex-1 flex flex-col items-center py-1 px-1.5 font-black text-[10px] ${activeTab === "school" ? "text-[#2563eb]" : "text-gray-400"}`}
        >
          <span className="text-lg">🏫</span>
          <span>School</span>
        </button>
        <button
          onClick={() => setMobileMoreOpen((v) => !v)}
          className={`shrink-0 flex-1 flex flex-col items-center py-1 px-1.5 font-black text-[10px] relative ${
            mobileMoreOpen ? "text-[#1cb0f6]" : "text-gray-400"
          }`}
        >
          <span className="text-lg leading-none">☰</span>
          <span className="mt-0.5">More</span>
          {mistakesCount > 0 && (
            <span className="absolute top-0.5 right-2 w-2 h-2 rounded-full bg-[#ff4b4b]" />
          )}
        </button>
      </nav>

      {/* Mobilda qo‘shimcha bo‘limlar oynasi */}
      {mobileMoreOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 bg-black/30 z-20"
            onClick={() => setMobileMoreOpen(false)}
          />
          <div className="mobile-more-sheet md:hidden fixed bottom-[60px] left-0 right-0 z-30 bg-white rounded-t-3xl border-t-2 border-gray-200 shadow-[0_-12px_30px_-12px_rgba(15,23,42,0.3)] p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-black text-gray-800">Sections</p>
              <button
                onClick={() => setMobileMoreOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 font-black"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'quarter', icon: '📅', label: "Quarter test" },
                { id: 'glossary', icon: '📖', label: "Vocabulary" },
                { id: 'ranking', icon: '🏆', label: "Leaderboard" },
                { id: 'trophies', icon: '🏅', label: "Trophies" },
                { id: 'review', icon: '🔁', label: 'Review' },
                { id: 'settings', icon: '⚙️', label: "Settings" }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.id === 'review' && mistakesCount > 0) sound.playWarningAlarm();
                    setActiveTab(item.id);
                    setMobileMoreOpen(false);
                  }}
                  className={`flex flex-col items-center gap-1 py-3 rounded-2xl border-2 font-black text-[11px] transition ${
                    activeTab === item.id
                      ? 'bg-[#ddf4ff] border-[#84d8ff] text-[#1cb0f6]'
                      : 'bg-gray-50 border-gray-100 text-gray-600'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}


// Catch the error and show a clear message to the user
class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error, info) {
    console.error('DuoMath error:', error, info);
  }
  render() {
    if (this.state.failed) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#eff6ff] via-white to-[#e8f6ff] p-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#ff4b4b] text-white font-black text-3xl flex items-center justify-center mb-4">!</div>
          <h1 className="text-xl font-black text-gray-800">Something went wrong</h1>
          <p className="text-sm font-bold text-gray-500 mt-2 max-w-sm">
            Reload the page. If the problem repeats, sign out and sign in again.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-5 px-5 py-3 rounded-2xl bg-[#2563eb] text-white font-black shadow-[0_4px_0_#1d4ed8]"
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Mount React Root
const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<AppErrorBoundary><App /></AppErrorBoundary>);
}
