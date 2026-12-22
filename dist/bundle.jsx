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
    label: 'Mis Kuboklari',
    badgeBg: 'bg-orange-50 border-orange-300 text-orange-800',
    cardAccent: 'border-orange-200 hover:border-orange-400',
    glow: 'from-orange-100 to-amber-50',
    primary: '#c87533',
    secondary: '#9c4f19',
    highlight: '#f7b983'
  },
  bronza: {
    key: 'bronza',
    label: 'Bronza Kuboklari',
    badgeBg: 'bg-amber-100 border-amber-400 text-amber-900',
    cardAccent: 'border-amber-200 hover:border-amber-400',
    glow: 'from-amber-100 to-orange-50',
    primary: '#b4692c',
    secondary: '#783f12',
    highlight: '#e6a56b'
  },
  kumush: {
    key: 'kumush',
    label: 'Kumush Kuboklari',
    badgeBg: 'bg-slate-100 border-slate-400 text-slate-800',
    cardAccent: 'border-slate-300 hover:border-slate-500',
    glow: 'from-slate-100 to-gray-50',
    primary: '#94a3b8',
    secondary: '#475569',
    highlight: '#f1f5f9'
  },
  oltin: {
    key: 'oltin',
    label: 'Oltin Kuboklari',
    badgeBg: 'bg-yellow-100 border-yellow-400 text-yellow-900',
    cardAccent: 'border-yellow-300 hover:border-yellow-500',
    glow: 'from-yellow-100 to-amber-50',
    primary: '#f59e0b',
    secondary: '#b45309',
    highlight: '#fef08a'
  },
  yoqut: {
    key: 'yoqut',
    label: 'Yoqut Kuboklari',
    badgeBg: 'bg-rose-100 border-rose-400 text-rose-900',
    cardAccent: 'border-rose-200 hover:border-rose-400',
    glow: 'from-rose-100 to-red-50',
    primary: '#e11d48',
    secondary: '#881337',
    highlight: '#fda4af'
  },
  zumrad: {
    key: 'zumrad',
    label: 'Zumrad Kuboklari',
    badgeBg: 'bg-blue-100 border-blue-400 text-blue-900',
    cardAccent: 'border-blue-200 hover:border-blue-400',
    glow: 'from-blue-100 to-blue-50',
    primary: '#0ea5e9',
    secondary: '#1e40af',
    highlight: '#bfdbfe'
  },
  feruza: {
    key: 'feruza',
    label: 'Feruza Kubogi',
    badgeBg: 'bg-cyan-100 border-cyan-400 text-cyan-900',
    cardAccent: 'border-cyan-200 hover:border-cyan-400',
    glow: 'from-cyan-100 to-sky-50',
    primary: '#06b6d4',
    secondary: '#155e75',
    highlight: '#a5f3fc'
  },
  olmos: {
    key: 'olmos',
    label: 'Olmos Kuboklari',
    badgeBg: 'bg-sky-100 border-sky-400 text-sky-900',
    cardAccent: 'border-sky-300 hover:border-sky-500',
    glow: 'from-sky-100 to-indigo-50',
    primary: '#0ea5e9',
    secondary: '#1e40af',
    highlight: '#bae6fd'
  },
  afsona: {
    key: 'afsona',
    label: 'Afsonaviy Kuboklar',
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
    desc: '60 💎 olmos yig‘ilganda avtomatik beriladigan ilk mis kubogi'
  },
  {
    id: 'mis_sayqal',
    rankIndex: 2,
    name: 'Sayqallangan Mis',
    tierKey: 'mis',
    shape: 'star',
    emoji: '🪙',
    requiredGems: 140,
    desc: 'Yaltiroq ishlangan tirishqoqlik nishoni'
  },
  {
    id: 'mis_qalqon',
    rankIndex: 3,
    name: 'Mis Qalqon kubogi',
    tierKey: 'mis',
    shape: 'shield',
    emoji: '🛡️',
    requiredGems: 240,
    desc: 'Qiyin misollardan qo‘rqmaydigan o‘quvchi qalqoni'
  },
  {
    id: 'mis_usta',
    rankIndex: 4,
    name: 'Katta Mis kubogi',
    tierKey: 'mis',
    shape: 'chalice',
    emoji: '🏺',
    requiredGems: 360,
    desc: 'Matematika yo‘lidagi qat’iyat va sabr ramzi'
  },

  // 2. Bronza Darajasi (4 ta)
  {
    id: 'bronza_kichik',
    rankIndex: 5,
    name: 'Kichik Bronza kubogi',
    tierKey: 'bronza',
    shape: 'cup',
    emoji: '🥉',
    requiredGems: 500,
    desc: 'Mustahkam algebra poydevori egasining ilk bronza yutug‘i'
  },
  {
    id: 'bronza_jangchi',
    rankIndex: 6,
    name: 'G‘ayratli Bronza',
    tierKey: 'bronza',
    shape: 'shield',
    emoji: '⚔️',
    requiredGems: 700,
    desc: 'Har kuni muntazam mashq qiladigan faol o‘quvchi nishoni'
  },
  {
    id: 'bronza_yulduz',
    rankIndex: 7,
    name: 'Bronza Yulduzi',
    tierKey: 'bronza',
    shape: 'star',
    emoji: '🌟',
    requiredGems: 950,
    desc: 'Sinfdoshlar orasida ajralib turuvchi porloq nishon'
  },
  {
    id: 'bronza_oliy',
    rankIndex: 8,
    name: 'Usta Bronza kubogi',
    tierKey: 'bronza',
    shape: 'crown',
    emoji: '🏅',
    requiredGems: 1250,
    desc: 'Asosiy mavzularni zabt etgan ustozona bronza kubok'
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
    desc: 'Kumush bosqichga ko‘tarilgan bilimdon belgisi'
  },
  {
    id: 'kumush_asosiy',
    rankIndex: 10,
    name: 'Yaltiroq Kumush kubok',
    tierKey: 'kumush',
    shape: 'cup',
    emoji: '🥈',
    requiredGems: 2000,
    desc: '2,000 💎 olmosga erishiladigan mashhur Kumush kubok!'
  },
  {
    id: 'kumush_qadah',
    rankIndex: 11,
    name: 'Kumush Qadah',
    tierKey: 'kumush',
    shape: 'chalice',
    emoji: '🍸',
    requiredGems: 2500,
    desc: 'Yuqori aniqlik va tezkor fikrlash mahorati ramzi'
  },
  {
    id: 'kumush_oliy',
    rankIndex: 12,
    name: 'Oliy Kumush kubogi',
    tierKey: 'kumush',
    shape: 'crown',
    emoji: '🩶',
    requiredGems: 3100,
    desc: 'Sinf yetakchilari safiga qo‘shilgan o‘quvchi nishoni'
  },

  // 4. Oltin Darajasi (4 ta)
  {
    id: 'oltin_kichik',
    rankIndex: 13,
    name: 'Kichik Oltin kubok',
    tierKey: 'oltin',
    shape: 'cup',
    emoji: '🥇',
    requiredGems: 3800,
    desc: 'Oltin darajaga qo‘yilgan ilk shohona qadam'
  },
  {
    id: 'oltin_toj',
    rankIndex: 14,
    name: 'Sof Oltin toji',
    tierKey: 'oltin',
    shape: 'crown',
    emoji: '👑',
    requiredGems: 4800,
    desc: 'Matematika maydonining sof oltin toji'
  },
  {
    id: 'oltin_zafar',
    rankIndex: 15,
    name: 'Zafarli Oltin kubogi',
    tierKey: 'oltin',
    shape: 'shield',
    emoji: '🏆',
    requiredGems: 6000,
    desc: 'Barcha boblar bo‘yicha yuqori natija ko‘rsatgan g‘olib ramzi'
  },
  {
    id: 'oltin_buyuk',
    rankIndex: 16,
    name: 'Buyuk Oltin qadahi',
    tierKey: 'oltin',
    shape: 'chalice',
    emoji: '✨',
    requiredGems: 7500,
    desc: 'Eng kuchli o‘quvchilar safida porlaydigan oliy kubok'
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
    desc: 'Olovli intilish va tuganmas matonat ramzi'
  },
  {
    id: 'yoqut_shohona',
    rankIndex: 18,
    name: 'Shohona Yoqut qadahi',
    tierKey: 'yoqut',
    shape: 'chalice',
    emoji: '❤️‍🔥',
    requiredGems: 11500,
    desc: 'Haftalik va oylik musobaqalar chempioniga xos noyob kubok'
  },
  {
    id: 'zumrad_yulduz',
    rankIndex: 19,
    name: 'Yashil Zumrad kubogi',
    tierKey: 'zumrad',
    shape: 'star',
    emoji: '❇️',
    requiredGems: 14000,
    desc: 'Haqiqiy ilm gavhari va donolik nishoni'
  },
  {
    id: 'zumrad_ziyo',
    rankIndex: 20,
    name: 'Ziyoli Zumrad qadahi',
    tierKey: 'zumrad',
    shape: 'cup',
    emoji: '💚',
    requiredGems: 17000,
    desc: 'Algebra va SAT masalalari bilimdoni faxriy unvoni'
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
    desc: 'Teran fikr va tiniq mantiq egalari uchun maxsus kubok'
  },
  {
    id: 'olmos_tiniq',
    rankIndex: 22,
    name: 'Tiniq Olmos kubogi',
    tierKey: 'olmos',
    shape: 'diamond',
    emoji: '💎',
    requiredGems: 25000,
    desc: 'Mukammal aniqlik va porloq aql ramzi'
  },
  {
    id: 'olmos_xorazmiy',
    rankIndex: 23,
    name: 'Al-Xorazmiy Kubogi',
    tierKey: 'olmos',
    shape: 'crown',
    emoji: '📜',
    requiredGems: 32000,
    desc: 'Algebra asoschisi sharafiga atalgan oliy mukofot'
  },
  {
    id: 'afsona_toj',
    rankIndex: 24,
    name: 'Cheksizlik Oltin Toji',
    tierKey: 'afsona',
    shape: 'crown',
    emoji: '🔱',
    requiredGems: 42000,
    desc: 'DuoMath tarixidagi eng yorqin rekordlar belgisi'
  },
  {
    id: 'afsona_mutlaq',
    rankIndex: 25,
    name: 'Matematika Afsonasi Kubogi',
    tierKey: 'afsona',
    shape: 'chalice',
    emoji: '🌠',
    requiredGems: 55000,
    desc: 'Eng oliy, noyob va mutlaq chempionlar kubogi!'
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
  if (days > 0) return `${days} kun ${hours} soat`;
  if (hours > 0) return `${hours} soat ${mins} daqiqa`;
  return `${Math.max(1, mins)} daqiqa`;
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
    console.error('Saqlash muvaffaqiyatsiz:', err);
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
    name: raw.name || "O'quvchi",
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

function withTimeout(promise, ms = AUTH_TIMEOUT_MS, message = "Server javob bermadi (vaqt tugadi). Internetni tekshirib qayta urining.") {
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
      return "Email yuborish limiti vaqtincha to‘ldi (soatiga 2 ta xat cheklovi). Admin Supabase’da 'Confirm email' ni o‘chirib qo‘ysa, hamma cheklovsiz kiradi!";
    }
    const secMatch = lower.match(/after\s+(\d+)\s+second/);
    if (secMatch) {
      return `Juda ko‘p urinish (429). Iltimos, ${secMatch[1]} soniya kutib qayta urining.`;
    }
    return "Juda ko‘p urinish (429). Iltimos, 1 daqiqacha kutib qayta urining.";
  }

  if (
    lower.includes('failed to fetch') ||
    lower.includes('networkerror') ||
    lower.includes('network request failed') ||
    lower.includes('load failed') ||
    lower.includes('vaqt tugadi') ||
    lower.includes('timeout') ||
    lower.includes('timed out') ||
    err?.name === 'AbortError'
  ) {
    return "Internet aloqasi uzildi yoki serverga ulanib bo‘lmadi. Aloqani tekshirib qayta urining.";
  }

  if (lower.includes('invalid login credentials') || code === 'invalid_credentials') {
    return "Gmail yoki parol noto‘g‘ri.";
  }
  if (lower.includes('email not confirmed') || code === 'email_not_confirmed') {
    return "Gmail manzilingiz hali tasdiqlanmagan. Pochtani tekshiring yoki admin tasdiqlashni yoqib/o‘chirib qo‘ysin.";
  }
  if (
    lower.includes('already registered') ||
    lower.includes('user already exists') ||
    code === 'user_already_exists' ||
    code === 'email_exists'
  ) {
    return "Bu Gmail manzili allaqachon ro‘yxatdan o‘tgan. 'Kirish' bo‘limidan kiring.";
  }
  if (lower.includes('password should be at least') || code === 'weak_password') {
    return "Parol kamida 6 ta belgidan iborat bo‘lishi kerak.";
  }
  if (
    code === 'email_address_invalid' ||
    code === 'email_address_not_authorized' ||
    lower.includes('unable to validate email') ||
    lower.includes('invalid email') ||
    /email\s+address.*invalid/i.test(msg)
  ) {
    return "Bu Gmail manzili tizim tomonidan qabul qilinmadi (test/soxta yoki xato manzil). O‘zingizning haqiqiy ishlaydigan Gmail manzilingizni kiriting!";
  }
  if (lower.includes('signup is disabled') || code === 'signup_disabled') {
    return "Hozirda yangi ro‘yxatdan o‘tish vaqtincha o‘chirilgan.";
  }
  if (code === 'validation_failed') {
    return "Kiritilgan ma’lumotlar formati noto‘g‘ri. Gmail va parolni tekshiring.";
  }
  return "Tizim xatoligi yuz berdi. Birozdan so‘ng qayta urining.";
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
    throw new Error("Bulutli baza (Supabase) sozlanmagan. Administrator SUPABASE_URL va SUPABASE_ANON_KEY ni ulashi kerak.");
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
    name: cleanName || 'Mehmon o‘quvchi',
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
      throw new Error("Ism kamida 2 ta harfdan iborat bo‘lishi kerak.");
    }
    if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      throw new Error("To‘g‘ri Gmail/email manzilini kiriting.");
    }
    if (!password || password.length < 6) {
      throw new Error("Parol kamida 6 ta belgidan iborat bo‘lishi kerak.");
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
      throw new Error("Bu Gmail manzili allaqachon ro‘yxatdan o‘tgan.");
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
      throw new Error("Gmail manzilini kiriting.");
    }
    if (!password) {
      throw new Error("Parolni kiriting.");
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
    if (!data?.user) throw new Error("Kirishda xatolik yuz berdi.");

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
      console.error('Mehmon sessiyasi tozalanmadi:', err);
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
          question: `Lug‘at: «${missedPair.en}» — ${missedPair.uz}`,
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
        name: row.name || "O'quvchi",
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
          question: `Lug‘at Review: «${item.missedPair.en}» atamasi o‘zbekchada nimani anglatadi?`,
          math: null,
          options: shuffledOpts,
          explanation: `«${item.missedPair.en}» — o‘zbekchada «${item.missedPair.uz}» degan ma’noni bildiradi.`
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
    label: '🐢 Oson',
    shortLabel: 'Oson',
    factor: 0.72,
    description: 'Kuniga 1–2 dars (15–35 XP/kun)'
  },
  medium: {
    key: 'medium',
    label: '⚡ O‘rtacha',
    shortLabel: 'O‘rtacha',
    factor: 1.0,
    description: '5 ta yurak tempi (20–55 XP/kun)'
  },
  hard: {
    key: 'hard',
    label: '🔥 Qiyin',
    shortLabel: 'Qiyin',
    factor: 1.45,
    description: 'Chempionlar tempi (40–85 XP/kun)'
  }
};

const AI_RIVAL_PROFILES = [
  {
    id: 'rival_jasur',
    name: 'Jasur Raximov',
    avatar: '🦅',
    title: 'Tezkor yetakchi',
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
    title: 'Barqaror a’lochi',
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
    title: 'Kechki poygachi',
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
    title: 'Dam olish chempioni',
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
    title: 'Quvib kelayotgan',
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
    title: 'Tungi matematik',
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
        name: currentProfile.name || "O'quvchi",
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
  if (days > 0) return `${days} kun ${hours} soat ${mins} daqiqa`;
  if (hours > 0) return `${hours} soat ${mins} daqiqa`;
  return `${Math.max(1, mins)} daqiqa`;
}

const WORLD1_INFO = {
  id: 1,
  badge: 'ASOSIY BO‘LIM',
  title: 'Algebra Asoslari',
  subtitle: 'Qavslar, tenglamalar, darajalar va ko‘phadlar',
  totalLessons: 45
};

const WORLD2_INFO = {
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

const PRO30_INFO = {
  id: 3,
  badge: 'HAFTALIK • 5 SOAT',
  title: '9 AB Pro Haftalik Imtihon',
  subtitle: 'Har yakshanba 19:00–00:00 (5 soat) • Anti-Cheat faol',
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
    console.error('Maktab ma’lumoti o‘qilmadi:', err);
    return emptyState();
  }
}

function saveSchool(userId, data) {
  if (!userId) return;
  try {
    localStorage.setItem(schoolKey(userId), JSON.stringify(data));
  } catch (err) {
    console.error('Maktab ma’lumoti saqlanmadi:', err);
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
    name: 'Matematika',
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
        subtitle: 'Maktab algebra kitobi • 1-qism',
        available: true
      },
      {
        id: 'math-sat-math',
        name: 'Sattashkent — Algebra',
        subtitle: 'SAT Math • mavzu bo‘yicha testlar',
        available: true
      },
      {
        id: 'en-sat-vocab',
        name: 'Sattashkent — Vocab',
        subtitle: 'SAT so‘zlar • boblar, nazariya + test',
        available: true
      },
      {
        id: 'math-sat-verb',
        name: 'Sattashkent — Verb',
        subtitle: 'SAT fe’l savollari',
        available: false
      },
      {
        id: 'math-sat-reading',
        name: 'Sattashkent — Reading',
        subtitle: 'SAT o‘qib tushunish',
        available: false
      },
      {
        id: 'math-geometry',
        name: 'Registon — Geometry',
        subtitle: 'Geometriya kitobi',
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
        name: 'A2 — Registon kitobi',
        subtitle: '10 unit + starter • lug‘at, grammatika, testlar',
        available: true
      },
      {
        id: 'en-a1',
        name: 'A1',
        subtitle: 'Boshlang‘ich daraja',
        available: false
      },
      {
        id: 'en-b1',
        name: 'B1',
        subtitle: 'O‘rta daraja',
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
        name: '9-sinf Biologiya (2014)',
        subtitle: 'Sitologiya va genetika • 6 bo‘lim, nazariya + testlar',
        available: true
      },
      { id: 'bio-soon', name: 'Tez orada', subtitle: 'Keyingi kitoblar qo‘shiladi', available: false }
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
    topics: [{ id: 'chem-soon', name: 'Tez orada', subtitle: 'Kitob qo‘shilishi bilan ochiladi', available: false }]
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
  titleUz: 'Boshlang‘ich Bo‘lim: Birinchi Qadamlar',
  desc: "Sinf jihozlari, davlatlar va millatlar, oila, to be fe'li, have got (Kitob 6–13-betlar)",
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'es-1',
      title: 'Lug‘at: Sinf va dunyo',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_es_1_q1', 'Sinf jihozlarini o‘zbekcha tarjimasi bilan juftlang:', [
          { en: 'whiteboard', uz: 'oq doska' },
          { en: 'desk', uz: 'parta' },
          { en: 'rubber', uz: 'o‘chirg‘ich' },
          { en: 'ruler', uz: 'chizg‘ich' }
        ], 'whiteboard — oq doska, desk — parta, rubber — o‘chirg‘ich, ruler — chizg‘ich.'),
        enGl('en_es_1_q2', 'Davlatlarni juftlang:', [
          { en: 'the UK', uz: 'Buyuk Britaniya' },
          { en: 'Canada', uz: 'Kanada' },
          { en: 'Australia', uz: 'Avstraliya' },
          { en: 'Japan', uz: 'Yaponiya' }
        ], 'the UK — Buyuk Britaniya. Davlat nomlari inglizchada bosh harf bilan yoziladi.'),
        enGl('en_es_1_q3', 'Oila a’zolarini juftlang:', [
          { en: 'cousin', uz: 'amakivachcha' },
          { en: 'aunt', uz: 'amma / xola' },
          { en: 'grandmother', uz: 'buvi' },
          { en: 'parents', uz: 'ota-ona' }
        ], 'parents — ota-ona (ko‘plik), aunt — amma yoki xola.'),
        en('en_es_1_q4', '«o‘chirg‘ich» so‘zining inglizchasi qaysi?', 'Men doskadagi xatoni o‘chirdim: I need a ______ .', 'rubber', ['ruler', 'notebook', 'sharpener'], 'rubber (amerikancha: eraser) — o‘chirg‘ich.'),
        en('en_es_1_q5', 'Millatni to‘g‘ri tanlang:', 'Anna is from Canada. She is ______ .', 'Canadian', ['Canadan', 'Canada', 'Canadese'], 'Davlat + -ian/-an: Canada -> Canadian.'),
        en('en_es_1_q6', 'Oila a’zosini toping:', 'My mother’s brother is my ______ .', 'uncle', ['aunt', 'cousin', 'grandfather'], 'Onaning akasi/ukasi — uncle (amaki/tog‘a).'),
        en('en_es_1_q7', 'Maktab fanini toping:', '______ is my favourite subject. I love numbers and problems.', 'Maths', ['Art', 'PE', 'Geography'], 'Maths (matematika) — sonlar va masalalar. PE — jismoniy tarbiya.'),
        en('en_es_1_q8', 'Ta’rifni to‘ldiring:', 'My sister has got long ______ hair.', 'curly', ['curls', 'curling', 'curled'], 'Sifat ot oldidan o‘zgarmaydi: long curly hair.')
      ]
    },
    {
      id: 'es-2',
      title: 'To be va ega olmoshlari',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_es_2_q1', 'To‘g‘ri shaklni tanlang:', 'I ______ a student at School No. 12.', 'am', ['is', 'are', 'be'], 'I + am, he/she/it + is, we/you/they + are.'),
        en('en_es_2_q2', 'To‘g‘ri shaklni tanlang:', 'My brother ______ ten years old.', 'is', ['am', 'are', 'be'], 'My brother = he -> is.'),
        en('en_es_2_q3', 'To‘g‘ri shaklni tanlang:', 'We ______ from Uzbekistan.', 'are', ['is', 'am', 'be'], 'We + are.'),
        en('en_es_2_q4', 'Olmoshni tanlang:', '______ is my teacher. She is very kind.', 'She', ['He', 'It', 'They'], 'Ayol kishi haqida — she.'),
        en('en_es_2_q5', 'Olmoshni tanlang:', 'Tom and I are friends. ______ are in Class 8.', 'We', ['They', 'You', 'He'], 'Tom and I = we.'),
        en('en_es_2_q6', 'Olmoshni tanlang:', 'This is my bag. ______ is blue.', 'It', ['He', 'She', 'They'], 'Narsa (bag) — it.'),
        en('en_es_2_q7', 'Qisqa javobni to‘ldiring:', '— Are you from Tashkent? — Yes, I ______ .', 'am', ['is', 'are', 'be'], 'Are you...? — Yes, I am. (qisqa javobda olmosh + to be)'),
        en('en_es_2_q8', 'To‘g‘ri shaklni tanlang:', 'My parents ______ teachers.', 'are', ['is', 'am', 'be'], 'parents — ko‘plik, shuning uchun are.')
      ]
    },
    {
      id: 'es-3',
      title: 'Have got & ko‘rsatish olmoshlari',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_es_3_q1', 'Have got ning to‘g‘ri shakli:', 'I ______ got two sisters.', 'have', ['has', 'am', 'is'], 'I/you/we/they + have got; he/she/it + has got.'),
        en('en_es_3_q2', 'Have got ning to‘g‘ri shakli:', 'She ______ got a new bike.', 'has', ['have', 'is', 'are'], 'She (3-shaxs birlik) + has got.'),
        en('en_es_3_q3', 'Ko‘rsatish olmoshini tanlang:', '______ books are mine. (yaqin turgan, ko‘plik)', 'These', ['This', 'That', 'Those'], 'This/these — yaqin; that/those — uzoq. Ko‘plik: these / those.'),
        en('en_es_3_q4', 'Ko‘rsatish olmoshini tanlang:', '______ is my pen. (uzoqda turgan, birlik)', 'That', ['This', 'These', 'Those'], 'Birlik + uzoq = that.'),
        en('en_es_3_q5', 'Inkor gapni to‘ldiring:', 'We haven’t ______ a car.', 'got', ['get', 'have', 'has'], 'have got ning inkori: haven’t got.'),
        en('en_es_3_q6', 'Buyruq gapni tanlang:', '______ your books on the desk, please!', 'Put', ['To put', 'Putting', 'Puts'], 'Buyruq gap fe’lning boshlang‘ich shaklida boshlanadi: Put!'),
        en('en_es_3_q7', 'Vaqtni to‘g‘ri ayting:', 'Soat 7:15. Inglizchada qanday aytiladi?', 'It’s quarter past seven.', ['It’s quarter to seven.', 'It’s half past seven.', 'It’s half to seven.'], 'quarter past — o‘tgan 15 daqiqa; quarter to — qolgan 15 daqiqa.'),
        en('en_es_3_q8', 'Egalik olmoshini tanlang:', 'My father’s car is new. ______ colour is black.', 'Its', ['It’s', 'It', 'Their'], 'Narsaga tegishli egalik: its (apostrofsiz). It’s = it is.')
      ]
    },
    {
      id: 'es-4',
      title: 'Starter Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 30,
      questions: [
        en('en_es_4_q1', 'Egalik olmoshini tanlang:', '______ name is Aziza. (meniki)', 'My', ['I', 'Me', 'Mine'], 'Ot oldidan egalik sifatdoshi: my name.'),
        en('en_es_4_q2', 'Egalik olmoshini tanlang:', 'This is my friend. ______ name is Bekzod.', 'His', ['Her', 'Him', 'He'], 'Bekzod — o‘g‘il bola, shuning uchun his.'),
        en('en_es_4_q3', 'Egalik olmoshini tanlang:', 'Are these ______ pens? (sizniki)', 'your', ['you', 'yours', 'your’s'], 'Ot oldidan: your pens.'),
        en('en_es_4_q4', 'To‘g‘ri tarjimani tanlang:', '«Bu mening kitobim.»', 'This is my book.', ['This is book my.', 'This my is book.', 'This is mine book.'], 'Inglizchada tartib: ega + fe’l + egalik + ot.'),
        en('en_es_4_q5', 'To be shaklini tanlang:', 'The children ______ in the classroom.', 'are', ['is', 'am', 'be'], 'children — ko‘plik -> are.'),
        en('en_es_4_q6', 'Egalik olmoshini tanlang:', 'I have got a cat. ______ name is Tom.', 'Its', ['It’s', 'His', 'Hers'], 'Hayvon uchun — its.'),
        en('en_es_4_q7', 'To‘g‘ri tarjimani tanlang:', '«Sinfda yigirma nafar o‘quvchi bor.»', 'There are twenty students in the classroom.', ['There is twenty students in the classroom.', 'It has twenty students in classroom.', 'The classroom are twenty students.'], 'Ko‘plikda: There are + ko‘plik ot.'),
        en('en_es_4_q8', 'To‘g‘ri tarjimani tanlang:', '«Mening ismim Jasur.»', 'My name is Jasur.', ['I name is Jasur.', 'Me name is Jasur.', 'Mine name is Jasur.'], 'My name is ... — «mening ismim ...».')
      ]
    }
  ]
};

const enUnit1 = {
  id: 'e1',
  unitLabel: 'A2 • Unit 1',
  emoji: '⏰',
  title: 'Unit 1: From Day to Day',
  titleUz: 'Kundan-kunga: Kundalik hayot',
  desc: "Kundalik ishlar, bo‘sh vaqt mashg‘ulotlari, shahardagi joylar; Present Simple, chastota ravishlari va vaqt predloglari (Kitob 14–29-betlar)",
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]',
  lessons: [
    {
      id: 'e1-1',
      title: 'Lug‘at: Kundalik ishlar',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u1_1_q1', 'Kundalik ishlarni juftlang:', [
          { en: 'get up', uz: 'o‘rindan turmoq' },
          { en: 'have breakfast', uz: 'nonushta qilmoq' },
          { en: 'do homework', uz: 'uyga vazifa qilmoq' },
          { en: 'go to bed', uz: 'uxlashga yotmoq' }
        ], 'get up — o‘rindan turmoq. Diqqat: go to bed — yotmoq, go to sleep — uxlab qolmoq.'),
        enGl('en_u1_1_q2', 'Bo‘sh vaqt mashg‘ulotlarini juftlang:', [
          { en: 'play football', uz: 'futbol o‘ynamoq' },
          { en: 'go swimming', uz: 'suzishga bormoq' },
          { en: 'ride a bike', uz: 'velosiped minmoq' },
          { en: 'listen to music', uz: 'musiqa tinglamoq' }
        ], 'go + -ing: go swimming, go shopping, go fishing.'),
        enGl('en_u1_1_q3', 'Shahardagi joylarni juftlang:', [
          { en: 'library', uz: 'kutubxona' },
          { en: 'cinema', uz: 'kinoteatr' },
          { en: 'shopping centre', uz: 'savdo markazi' },
          { en: 'museum', uz: 'muzey' }
        ], 'library — kutubxona, shopping centre — savdo markazi.'),
        en('en_u1_1_q4', 'Fe’lni to‘g‘ri tanlang:', 'I ______ up at seven o’clock every morning.', 'get', ['gets', 'getting', 'got'], 'I bilan fe’l -s olmaydi: I get up.'),
        en('en_u1_1_q5', 'Fe’lni to‘g‘ri tanlang:', 'She ______ her homework in the evening.', 'does', ['do', 'doing', 'did'], 'do homework — she does homework (3-shaxs: does).'),
        en('en_u1_1_q6', 'Predlogni tanlang:', 'We go to the sports centre ______ Saturday.', 'on', ['in', 'at', 'by'], 'Hafta kunlari bilan — on: on Saturday.'),
        en('en_u1_1_q7', '«tushlik qilmoq» qanday aytiladi?', 'We usually ______ at one o’clock.', 'have lunch', ['have breakfast', 'have dinner', 'have a shower'], 'have breakfast / lunch / dinner — nonushta / tushlik / kechki ovqat.'),
        en('en_u1_1_q8', 'So‘zni tanlang:', 'My favourite place is the ______ — I love reading books there.', 'library', ['cinema', 'museum', 'café'], 'Kitob o‘qiladigan joy — library.')
      ]
    },
    {
      id: 'e1-2',
      title: 'Present Simple: +, –, ?',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u1_2_q1', 'Fe’lning to‘g‘ri shaklini tanlang:', 'She ______ to school by bus.', 'goes', ['go', 'going', 'goed'], 'he/she/it + fe’l + -s: she goes.'),
        en('en_u1_2_q2', 'Fe’lning to‘g‘ri shaklini tanlang:', 'They ______ football every Sunday.', 'play', ['plays', 'playing', 'is play'], 'they — ko‘plik, fe’l -s olmaydi.'),
        en('en_u1_2_q3', 'Inkor shaklni tanlang:', 'He ______ like fish.', 'doesn’t', ['don’t', 'isn’t', 'not'], 'he/she/it uchun inkor: doesn’t + fe’l.'),
        en('en_u1_2_q4', 'Savol shaklini tanlang:', '— ______ you live in Tashkent? — Yes, I do.', 'Do', ['Does', 'Are', 'Is'], 'you bilan savol: Do you ...?'),
        en('en_u1_2_q5', 'Fe’lning to‘g‘ri shaklini tanlang:', 'My sister ______ TV in the evening.', 'watches', ['watch', 'watching', 'watchs'], '-ch, -sh, -s, -x, -o bilan tugasa: -es: watch -> watches.'),
        en('en_u1_2_q6', 'Inkor shaklni tanlang:', 'We ______ get up early on Sundays.', 'don’t', ['doesn’t', 'aren’t', 'not'], 'we bilan inkor: don’t + fe’l.'),
        en('en_u1_2_q7', 'Savol shaklini tanlang:', '______ your brother play tennis?', 'Does', ['Do', 'Is', 'Are'], 'your brother = he -> Does ...?'),
        en('en_u1_2_q8', 'Fe’lning to‘g‘ri shaklini tanlang:', 'I ______ breakfast at 7:00.', 'have', ['has', 'having', 'haves'], 'I have; he/she has.')
      ]
    },
    {
      id: 'e1-3',
      title: 'Chastota ravishlari & vaqt predloglari',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u1_3_q1', 'To‘g‘ri gapni tanlang:', 'always (har doim) qaysi gapda to‘g‘ri joylashgan?', 'I usually go to bed at ten.', ['I go usually to bed at ten.', 'I go to bed usually at ten.', 'Usually I go at ten to bed.'], 'Chastota ravishi asosiy fe’ldan oldin turadi: I usually go ...'),
        en('en_u1_3_q2', 'To‘g‘ri shaklni tanlang:', 'She ______ late for school. (hech qachon)', 'is never', ['never is', 'never', 'is not never'], 'to be fe’lidan keyin: is never.'),
        en('en_u1_3_q3', '«har doim» so‘zining inglizchasi:', 'I ______ do my homework after school.', 'always', ['usually', 'sometimes', 'never'], 'always — har doim, usually — odatda, sometimes — ba’zan, never — hech qachon.'),
        en('en_u1_3_q4', 'Predlogni tanlang:', 'My birthday is ______ May.', 'in', ['on', 'at', 'by'], 'Oy va yil bilan — in: in May, in 2026.'),
        en('en_u1_3_q5', 'Predlogni tanlang:', 'The lesson starts ______ 9 o’clock.', 'at', ['in', 'on', 'by'], 'Aniq vaqt bilan — at: at 9 o’clock.'),
        en('en_u1_3_q6', 'Predlogni tanlang:', 'We play football ______ Friday.', 'on', ['in', 'at', 'by'], 'Hafta kuni bilan — on: on Friday.'),
        en('en_u1_3_q7', 'Savolni to‘ldiring:', '— ______ do you get up? — At half past six.', 'What time', ['How time', 'When time', 'What hour'], 'Vaqtni so‘rashda: What time ...?'),
        en('en_u1_3_q8', 'Predlogni tanlang:', 'I go to the swimming pool ______ the afternoon.', 'in', ['on', 'at', 'by'], 'in the morning / in the afternoon / in the evening, lekin at night.')
      ]
    },
    {
      id: 'e1-4',
      title: 'Unit 1 Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u1_4_q1', 'Fe’lning to‘g‘ri shaklini tanlang:', 'My mother ______ up at five o’clock.', 'gets', ['get', 'getting', 'getted'], 'my mother = she -> gets.'),
        en('en_u1_4_q2', 'Qisqa javobni tanlang:', '— Do you like tea? — No, I ______ .', 'don’t', ['doesn’t', 'am not', 'not'], 'Do ...? savoliga qisqa javob: Yes, I do / No, I don’t.'),
        en('en_u1_4_q3', 'Fe’lning to‘g‘ri shaklini tanlang:', 'He ______ his homework after dinner.', 'does', ['do', 'doing', 'dos'], 'he -> does.'),
        en('en_u1_4_q4', 'Fe’lning to‘g‘ri shaklini tanlang:', 'We ______ to the cinema on Sundays.', 'go', ['goes', 'going', 'are go'], 'we -> go.'),
        en('en_u1_4_q5', 'To‘g‘ri tarjimani tanlang:', '«Men hech qachon kech qolmayman.»', 'I am never late.', ['I never am late.', 'I am not never late.', 'Never I am late.'], 'never to be fe’lidan keyin: am never.'),
        en('en_u1_4_q6', 'Predlogni tanlang:', 'The film starts ______ 8 p.m.', 'at', ['in', 'on', 'of'], 'Soat vaqti bilan — at.'),
        en('en_u1_4_q7', 'Fe’lning to‘g‘ri shaklini tanlang:', 'She ______ English very well.', 'speaks', ['speak', 'speaking', 'is speak'], 'she -> speaks.'),
        en('en_u1_4_q8', 'Savol shaklini tanlang:', '______ your parents work in an office?', 'Do', ['Does', 'Are', 'Is'], 'your parents = they -> Do ...?')
      ]
    }
  ]
};

const enUnit2 = {
  id: 'e2',
  unitLabel: 'A2 • Unit 2',
  emoji: '🏠',
  title: 'Unit 2: Welcome Home',
  titleUz: 'Uyga xush kelibsiz: Uy va jihozlar',
  desc: "Uy xonalari, mebel va uy ishlari; there is/are, joy predloglari, Present Continuous (Kitob 30–45-betlar)",
  color: 'purple',
  bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#8b3fd1]',
  lessons: [
    {
      id: 'e2-1',
      title: 'Lug‘at: Xonalar va mebel',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u2_1_q1', 'Uy xonalarini juftlang:', [
          { en: 'living room', uz: 'mehmonxona' },
          { en: 'bedroom', uz: 'yotoqxona' },
          { en: 'kitchen', uz: 'oshxona' },
          { en: 'bathroom', uz: 'hammom' }
        ], 'living room — mehmonxona, kitchen — oshxona.'),
        enGl('en_u2_1_q2', 'Mebel va jihozlarni juftlang:', [
          { en: 'sofa', uz: 'divan' },
          { en: 'wardrobe', uz: 'kiyim shkafi' },
          { en: 'fridge', uz: 'muzlatgich' },
          { en: 'carpet', uz: 'gilam' }
        ], 'wardrobe — kiyim shkafi, cupboard — oshxona javoni.'),
        enGl('en_u2_1_q3', 'Uy ishlarini juftlang:', [
          { en: 'do the washing-up', uz: 'idish yuvmoq' },
          { en: 'make the bed', uz: 'karavotni yig‘ishtirmoq' },
          { en: 'sweep the floor', uz: 'pol supurmoq' },
          { en: 'take out the rubbish', uz: 'axlatni chiqarmoq' }
        ], 'washing-up — idishlar; rubbish — axlat.'),
        en('en_u2_1_q4', 'So‘zni tanlang:', 'We cook and eat in the ______ .', 'kitchen', ['bedroom', 'bathroom', 'garage'], 'Ovqat pishiriladigan joy — kitchen.'),
        en('en_u2_1_q5', 'So‘zni tanlang:', 'I keep my clothes in the ______ .', 'wardrobe', ['fridge', 'sink', 'mirror'], 'Kiyim — wardrobe.'),
        en('en_u2_1_q6', 'So‘zni tanlang:', 'The plates are dirty. Let’s do the ______ .', 'washing-up', ['shopping', 'beds', 'floor'], 'Idish yuvish — do the washing-up.'),
        en('en_u2_1_q7', 'So‘zni tanlang:', 'There is a big ______ on the floor in the living room.', 'carpet', ['curtain', 'cupboard', 'cooker'], 'Poldagi gilam — carpet.'),
        en('en_u2_1_q8', '«kir yuvmoq» qanday aytiladi?', 'On Saturdays my mother ______ .', 'does the washing', ['does the washing-up', 'makes the bed', 'tidies up'], 'do the washing — kir yuvish; do the washing-up — idish yuvish.')
      ]
    },
    {
      id: 'e2-2',
      title: 'There is / There are + joy predloglari',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u2_2_q1', 'To‘g‘ri shaklni tanlang:', '______ a book on the table.', 'There is', ['There are', 'It is', 'There have'], 'Birlik ot bilan: There is.'),
        en('en_u2_2_q2', 'To‘g‘ri shaklni tanlang:', '______ four chairs in the kitchen.', 'There are', ['There is', 'It is', 'There have'], 'Ko‘plik ot bilan: There are.'),
        en('en_u2_2_q3', 'So‘zni tanlang:', 'There aren’t ______ pictures on the wall.', 'any', ['some', 'a', 'much'], 'Inkor va savolda — any.'),
        en('en_u2_2_q4', 'Predlogni tanlang:', 'The cat is ______ the table. (stol ostida)', 'under', ['on', 'in', 'between'], 'under — ostida.'),
        en('en_u2_2_q5', 'Predlogni tanlang:', 'The bank is ______ the shop and the café.', 'between', ['next', 'opposite', 'behind'], 'between A and B — A va B orasida.'),
        en('en_u2_2_q6', 'To‘g‘ri shaklni tanlang:', 'There ______ some milk in the fridge.', 'is', ['are', 'have', 'be'], 'milk — sanab bo‘lmaydigan ot, shuning uchun is.'),
        en('en_u2_2_q7', 'Predlogni tanlang:', 'The lamp is ______ the bed. (karavot yonida)', 'next to', ['between', 'under', 'on'], 'next to — yonida.'),
        en('en_u2_2_q8', 'Savol shaklini tanlang:', '______ there a TV in your room?', 'Is', ['Are', 'Have', 'Do'], 'a TV — birlik -> Is there ...?')
      ]
    },
    {
      id: 'e2-3',
      title: 'Present Continuous',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u2_3_q1', 'To‘g‘ri shaklni tanlang:', 'Look! The baby ______ .', 'is sleeping', ['sleeps', 'sleep', 'are sleeping'], 'Hozir bo‘layotgan ish: am/is/are + fe’l-ing.'),
        en('en_u2_3_q2', 'To‘g‘ri shaklni tanlang:', 'I ______ TV now.', 'am watching', ['watch', 'watches', 'is watching'], 'I + am + watching.'),
        en('en_u2_3_q3', 'To‘g‘ri shaklni tanlang:', 'They ______ football at the moment.', 'are playing', ['play', 'is playing', 'plays'], 'they + are + playing.'),
        en('en_u2_3_q4', 'To‘g‘ri shaklni tanlang:', 'She ______ a shower right now.', 'is having', ['has', 'have', 'are having'], 'she + is + having.'),
        en('en_u2_3_q5', 'Inkor shaklni tanlang:', 'We ______ dinner now — we are waiting for dad.', 'aren’t having', ['don’t have', 'not having', 'isn’t having'], 'Present Continuous inkori: aren’t + fe’l-ing.'),
        en('en_u2_3_q6', 'Javobni to‘ldiring:', '— What are you doing? — I ______ my homework.', 'am doing', ['do', 'does', 'are doing'], 'you -> I am doing.'),
        en('en_u2_3_q7', 'To‘g‘ri shaklni tanlang:', 'The children ______ in the garden now.', 'are playing', ['is playing', 'play', 'plays'], 'children — ko‘plik -> are.'),
        en('en_u2_3_q8', 'To‘g‘ri shaklni tanlang:', 'It ______ outside. Take an umbrella!', 'is raining', ['rains', 'rain', 'are raining'], 'Hozirgi payt: It is raining.')
      ]
    },
    {
      id: 'e2-4',
      title: 'Simple vs Continuous + Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u2_4_q1', 'Ikkala bo‘sh joyni to‘g‘ri to‘ldiring:', 'I usually ______ tea, but today I ______ coffee.', 'drink / am drinking', ['am drinking / drink', 'drinks / am drinking', 'drink / drink'], 'Odat — Present Simple, hozirgi payt — Continuous.'),
        en('en_u2_4_q2', 'To‘g‘ri shaklni tanlang:', 'She ______ to school every day.', 'walks', ['is walking', 'walk', 'walking'], 'every day — odat, Present Simple.'),
        en('en_u2_4_q3', 'To‘g‘ri shaklni tanlang:', 'Be quiet! The baby ______ .', 'is sleeping', ['sleeps', 'sleep', 'are sleeping'], 'Hozir — Continuous.'),
        en('en_u2_4_q4', 'To‘g‘ri shaklni tanlang:', 'My father ______ work at 8 o’clock every morning.', 'starts', ['is starting', 'start', 'starting'], 'every morning — odat.'),
        en('en_u2_4_q5', 'To‘g‘ri shaklni tanlang:', 'They ______ TV at the moment.', 'are watching', ['watch', 'watches', 'is watching'], 'at the moment — Continuous.'),
        en('en_u2_4_q6', 'To‘g‘ri shaklni tanlang:', 'We ______ to the park on Sundays.', 'go', ['are going', 'goes', 'going'], 'on Sundays — odat, Present Simple.'),
        en('en_u2_4_q7', 'To‘g‘ri shaklni tanlang:', 'Look! It ______ .', 'is snowing', ['snows', 'snow', 'are snowing'], 'Look! — hozirgi payt.'),
        en('en_u2_4_q8', 'To‘g‘ri shaklni tanlang:', 'He never ______ meat.', 'eats', ['is eating', 'eat', 'eating'], 'never — odat, Present Simple; he -> eats.')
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
  titleUz: 'Faol hayot: Tana va sport',
  desc: "Tana a’zolari, jismoniy mashg‘ulotlar va sport; can/can’t, ravish uslubi, have to va must (Kitob 46–61-betlar)",
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'e3-1',
      title: 'Lug‘at: Tana a’zolari',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u3_1_q1', 'Tana a’zolarini juftlang:', [
          { en: 'shoulder', uz: 'yelka' },
          { en: 'knee', uz: 'tizza' },
          { en: 'finger', uz: 'barmoq (qo‘l)' },
          { en: 'back', uz: 'orqa, bel' }
        ], 'shoulder — yelka, knee — tizza. Barmoq: finger (qo‘l), toe (oyoq).'),
        enGl('en_u3_1_q2', 'Sport va harakat fe’llarini juftlang:', [
          { en: 'run', uz: 'yugurmoq' },
          { en: 'jump', uz: 'sakramoq' },
          { en: 'climb', uz: 'tirmashib chiqmoq' },
          { en: 'swim', uz: 'suzmoq' }
        ], 'climb — tirmashmoq, masalan climb a mountain.'),
        enGl('en_u3_1_q3', 'Sport turlarini juftlang:', [
          { en: 'play basketball', uz: 'basketbol o‘ynamoq' },
          { en: 'do exercise', uz: 'mashq qilmoq' },
          { en: 'ride a bike', uz: 'velosiped minmoq' },
          { en: 'go running', uz: 'yugurishga bormoq' }
        ], 'O‘yin sportlari: play; mashqlar: do; go + -ing: go running.'),
        en('en_u3_1_q4', 'So‘zni tanlang:', 'I have five ______ on each hand.', 'fingers', ['knees', 'shoulders', 'toes'], 'Qo‘lda besh barmoq — five fingers.'),
        en('en_u3_1_q5', 'So‘zni tanlang:', 'You have 32 ______ in your mouth.', 'teeth', ['tooths', 'toothes', 'teeths'], 'tooth — birlik, teeth — ko‘plik.'),
        en('en_u3_1_q6', 'Fe’lni tanlang:', 'My brother can ______ 100 metres in 12 seconds.', 'run', ['runs', 'running', 'ran'], 'can + fe’lning boshlang‘ich shakli.'),
        en('en_u3_1_q7', 'So‘zni tanlang:', 'Football, tennis and swimming are all ______ .', 'sports', ['hobbies', 'homeworks', 'houseworks'], 'sport turlari — sports.'),
        en('en_u3_1_q8', 'So‘zni tanlang:', 'After running I can feel my heart in my ______ .', 'chest', ['finger', 'toe', 'hair'], 'Ko‘krak qafasi — chest.')
      ]
    },
    {
      id: 'e3-2',
      title: 'can / can’t + ravish uslubi',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u3_2_q1', 'To‘g‘ri shaklni tanlang:', 'I ______ swim very well.', 'can', ['can to', 'cans', 'canning'], 'can dan keyin fe’l -to olmaydi: can swim.'),
        en('en_u3_2_q2', 'Inkor shaklni tanlang:', 'He ______ play the piano.', 'can’t', ['don’t can', 'not can', 'can not to'], 'Inkor: can’t (cannot) + fe’l.'),
        en('en_u3_2_q3', 'Savol shaklini tanlang:', '______ you ride a bike?', 'Can', ['Do can', 'Are', 'Have'], 'can savol boshiga chiqadi: Can you ...?'),
        en('en_u3_2_q4', 'Qisqa javobni tanlang:', '— Can she dance? — Yes, she ______ .', 'can', ['does', 'is', 'cans'], 'can savoliga: Yes, she can.'),
        en('en_u3_2_q5', 'Ravishni tanlang:', 'He speaks English very ______ .', 'well', ['good', 'goodly', 'better'], 'Fe’lni ravish aniqlaydi: speaks well.'),
        en('en_u3_2_q6', 'Ravishni tanlang:', 'The turtle moves ______ .', 'slowly', ['slow', 'slowness', 'slowing'], 'Sifat + -ly = ravish: slow -> slowly.'),
        en('en_u3_2_q7', 'Ravishni tanlang:', 'She is a ______ dancer. She dances ______ .', 'good / well', ['well / good', 'good / good', 'well / well'], 'Ot oldidan sifat (good), fe’l oldidan ravish (well).'),
        en('en_u3_2_q8', 'To‘g‘ri gapni tanlang:', '«Men velosiped mina olaman, lekin suza olmayman.»', 'I can ride a bike, but I can’t swim.', ['I can to ride a bike, but I can’t to swim.', 'I can ride a bike, but I don’t can swim.', 'I cans ride a bike, but I can’t swim.'], 'can/can’t dan keyin fe’l o‘zgarmaydi.')
      ]
    },
    {
      id: 'e3-3',
      title: 'have to / must',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u3_3_q1', 'To‘g‘ri shaklni tanlang:', 'I ______ wear a school uniform every day.', 'have to', ['has to', 'having to', 'have'], 'I/you/we/they + have to; he/she/it + has to.'),
        en('en_u3_3_q2', 'To‘g‘ri shaklni tanlang:', 'She ______ get up early on Mondays.', 'has to', ['have to', 'haves to', 'have'], 'she -> has to.'),
        en('en_u3_3_q3', 'Inkor shaklni tanlang:', 'We ______ go to school on Sundays.', 'don’t have to', ['haven’t to', 'doesn’t have to', 'mustn’t to'], 'have to inkori: don’t have to (shart emas).'),
        en('en_u3_3_q4', 'Qoidani tanlang:', 'You ______ smoke here. It’s a hospital!', 'mustn’t', ['don’t have to', 'must', 'haven’t to'], 'mustn’t — qat’iyan taqiqlangan.'),
        en('en_u3_3_q5', 'Qoidani tanlang:', 'You ______ be quiet in the library.', 'must', ['mustn’t', 'don’t have to', 'can’t to'], 'must — majburiy/qoida.'),
        en('en_u3_3_q6', 'Ma’noni tanlang:', '«You don’t have to come.» — bu nima degani?', 'Kelishing shart emas.', ['Kelishing mumkin emas.', 'Kelishing kerak.', 'Albatta kelishing kerak.'], 'don’t have to — shart emas; mustn’t — mumkin emas.'),
        en('en_u3_3_q7', 'To‘g‘ri shaklni tanlang:', 'My father ______ work at weekends.', 'doesn’t have to', ['don’t have to', 'hasn’t to', 'mustn’t to'], 'my father = he -> doesn’t have to.'),
        en('en_u3_3_q8', 'To‘g‘ri gapni tanlang:', '«Mashg‘ulotdan keyin uy vazifasini qilishim kerak.»', 'I have to do my homework after the lesson.', ['I have to doing my homework after the lesson.', 'I has to do my homework after the lesson.', 'I must to do my homework after the lesson.'], 'have to + fe’l; must dan keyin to ishlatilmaydi.')
      ]
    },
    {
      id: 'e3-4',
      title: 'Unit 3 Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u3_4_q1', 'To‘g‘ri shaklni tanlang:', 'My sister ______ swim when she was five.', 'could', ['can', 'cans', 'is can'], 'O‘tgan zamondagi qobiliyat: could.'),
        en('en_u3_4_q2', 'So‘zni tanlang:', 'Touch your ______ with your hand. (oyog‘ingni)', 'foot', ['knee', 'shoulder', 'head'], 'Oyoq — foot (ko‘plik: feet).'),
        en('en_u3_4_q3', 'Ravishni tanlang:', 'Please speak ______ , I can’t hear you.', 'loudly', ['loud', 'loudness', 'louding'], 'Sifat + -ly: loud -> loudly.'),
        en('en_u3_4_q4', 'To‘g‘ri shaklni tanlang:', 'You ______ wear a helmet when you ride a motorbike.', 'must', ['mustn’t', 'don’t have to', 'can’t to'], 'Xavfsizlik qoidasi — must.'),
        en('en_u3_4_q5', 'To‘g‘ri shaklni tanlang:', 'They ______ do sport at school twice a week.', 'have to', ['has to', 'haves to', 'having to'], 'they -> have to.'),
        en('en_u3_4_q6', 'Savolga javobni tanlang:', '— Can you play chess? — No, I ______ .', 'can’t', ['don’t', 'am not', 'not can'], 'Can ...? — No, I can’t.'),
        en('en_u3_4_q7', 'To‘g‘ri gapni tanlang:', '«U juda tez yuguradi.»', 'He runs very fast.', ['He runs very fastly.', 'He run very fast.', 'He is run very fast.'], 'fast — ravish ham, sifat ham bo‘la oladi; «fastly» yo‘q.'),
        en('en_u3_4_q8', 'So‘zni tanlang:', 'Basketball, volleyball and football are ______ games.', 'team', ['teams', 'single', 'alone'], 'Jamoa o‘yinlari — team games.')
      ]
    }
  ]
};

const enUnit4 = {
  id: 'e4',
  unitLabel: 'A2 • Unit 4',
  emoji: '✈️',
  title: 'Unit 4: On the Move',
  titleUz: 'Yo‘lda: Sayohat va transport',
  desc: "Transport, sayohat so‘zlari; Past Simple (was/were, there was/were), to‘g‘ri va noto‘g‘ri fe’llar, could (Kitob 62–77-betlar)",
  color: 'yellow',
  bannerBg: 'bg-gradient-to-r from-[#ffc800] to-[#e6a800]',
  lessons: [
    {
      id: 'e4-1',
      title: 'Lug‘at: Transport va sayohat',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u4_1_q1', 'Transport turlarini juftlang:', [
          { en: 'train', uz: 'poyezd' },
          { en: 'plane', uz: 'samolyot' },
          { en: 'ship', uz: 'kema' },
          { en: 'underground', uz: 'metro' }
        ], 'underground (metro) — yer ostidagi poyezd.'),
        enGl('en_u4_1_q2', 'Sayohat so‘zlarini juftlang:', [
          { en: 'ticket', uz: 'chipta' },
          { en: 'luggage', uz: 'yuk, bagaj' },
          { en: 'passport', uz: 'pasport' },
          { en: 'journey', uz: 'sayohat, yo‘l' }
        ], 'luggage — sanab bo‘lmaydi: much luggage, not «luggages».'),
        enGl('en_u4_1_q3', 'Fe’llarni juftlang:', [
          { en: 'arrive', uz: 'yetib kelmoq' },
          { en: 'leave', uz: 'jo‘nab ketmoq' },
          { en: 'book', uz: 'band qilmoq' },
          { en: 'catch', uz: 'ulgurib olmoq (transport)' }
        ], 'catch a bus — avtobusga ulgurmoq.'),
        en('en_u4_1_q4', 'So‘zni tanlang:', 'You need a ______ to travel to another country.', 'passport', ['ticket office', 'luggage', 'platform'], 'Chet elga chiqish uchun pasport kerak.'),
        en('en_u4_1_q5', 'So‘zni tanlang:', 'We waited for the train on the ______ .', 'platform', ['airport', 'garage', 'harbour'], 'Poyezd kutish joyi — platform.'),
        en('en_u4_1_q6', 'So‘zni tanlang:', 'A ______ is a journey by plane.', 'flight', ['drive', 'ride', 'walk'], 'Samolyotda sayohat — flight.'),
        en('en_u4_1_q7', 'So‘zni tanlang:', 'I ______ the bus at 7:30 every morning.', 'catch', ['book', 'arrive', 'leave'], 'Transportga ulgurib minish — catch.'),
        en('en_u4_1_q8', 'So‘zni tanlang:', 'The train ______ at the station at 9:15.', 'arrives', ['arrive', 'arriving', 'is arrive'], '3-shaxs birlik: arrives.')
      ]
    },
    {
      id: 'e4-2',
      title: 'Past Simple: was / were',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u4_2_q1', 'To‘g‘ri shaklni tanlang:', 'I ______ at home yesterday evening.', 'was', ['were', 'am', 'been'], 'I/he/she/it + was.'),
        en('en_u4_2_q2', 'To‘g‘ri shaklni tanlang:', 'They ______ in Samarkand last summer.', 'were', ['was', 'are', 'be'], 'we/you/they + were.'),
        en('en_u4_2_q3', 'Inkor shaklni tanlang:', 'She ______ at school yesterday — she was ill.', 'wasn’t', ['weren’t', 'isn’t', 'didn’t'], 'she + wasn’t.'),
        en('en_u4_2_q4', 'Savol shaklini tanlang:', '______ you at the cinema last night?', 'Were', ['Was', 'Did', 'Are'], 'you + Were ...?'),
        en('en_u4_2_q5', 'To‘g‘ri shaklni tanlang:', 'There ______ two tickets in my bag.', 'were', ['was', 'are', 'is'], 'two tickets — ko‘plik -> there were.'),
        en('en_u4_2_q6', 'To‘g‘ri shaklni tanlang:', 'There ______ a big queue at the airport.', 'was', ['were', 'are', 'have'], 'a big queue — birlik -> there was.'),
        en('en_u4_2_q7', 'To‘g‘ri tarjimani tanlang:', '«Kecha men kutubxonada edim.»', 'I was at the library yesterday.', ['I were at the library yesterday.', 'I am at the library yesterday.', 'I was in library yesterday.'], 'was + at the library.'),
        en('en_u4_2_q8', 'To‘g‘ri shaklni tanlang:', '— Where ______ you last weekend?', 'were', ['was', 'did', 'are'], 'you -> were.')
      ]
    },
    {
      id: 'e4-3',
      title: 'Past Simple: to‘g‘ri va noto‘g‘ri fe’llar',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u4_3_q1', 'Fe’lning to‘g‘ri shaklini tanlang:', 'We ______ to Bukhara last year.', 'went', ['goed', 'go', 'gone'], 'go -> went (noto‘g‘ri fe’l).'),
        en('en_u4_3_q2', 'Fe’lning to‘g‘ri shaklini tanlang:', 'She ______ a new dress yesterday.', 'bought', ['buyed', 'buys', 'buy'], 'buy -> bought.'),
        en('en_u4_3_q3', 'Fe’lning to‘g‘ri shaklini tanlang:', 'They ______ football on Saturday.', 'played', ['play', 'plaied', 'playing'], 'To‘g‘ri fe’l: play + -ed.'),
        en('en_u4_3_q4', 'Fe’lning to‘g‘ri shaklini tanlang:', 'I ______ my homework an hour ago.', 'did', ['doed', 'do', 'done'], 'do -> did.'),
        en('en_u4_3_q5', 'Inkor shaklni tanlang:', 'He ______ come to the party.', 'didn’t', ['doesn’t', 'wasn’t', 'not'], 'Past Simple inkori: didn’t + fe’l (to‘liq shakl).'),
        en('en_u4_3_q6', 'Savol shaklini tanlang:', '______ you see the match last night?', 'Did', ['Do', 'Were', 'Was'], 'Past Simple savoli: Did + fe’l.'),
        en('en_u4_3_q7', 'Fe’lning to‘g‘ri shaklini tanlang:', 'We ______ a lot of photos in Registan.', 'took', ['taked', 'take', 'taken'], 'take -> took.'),
        en('en_u4_3_q8', 'Fe’lning to‘g‘ri shaklini tanlang:', 'My mother ______ dinner for the whole family.', 'cooked', ['cook', 'cooks', 'cooking'], 'cook + -ed.')
      ]
    },
    {
      id: 'e4-4',
      title: 'could / couldn’t + Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u4_4_q1', 'To‘g‘ri shaklni tanlang:', 'When I was five, I ______ read but I ______ write.', 'could / couldn’t', ['can / can’t', 'could / can’t', 'can / couldn’t'], 'O‘tgan zamon: could / couldn’t.'),
        en('en_u4_4_q2', 'Fe’lning to‘g‘ri shaklini tanlang:', 'We ______ a taxi to the airport.', 'took', ['taked', 'take', 'taken'], 'take -> took.'),
        en('en_u4_4_q3', 'To‘g‘ri shaklni tanlang:', 'There ______ many people at the station yesterday.', 'were', ['was', 'are', 'is'], 'many people — ko‘plik -> were.'),
        en('en_u4_4_q4', 'Predlogni tanlang:', 'We arrived ______ Tashkent at night.', 'in', ['at', 'to', 'on'], 'arrive in + shahar/davlat; arrive at + bino/joy.'),
        en('en_u4_4_q5', 'Savol shaklini tanlang:', '______ did you go last summer?', 'Where', ['What', 'When', 'Who'], 'Joy so‘rovi — Where.'),
        en('en_u4_4_q6', 'Fe’lning to‘g‘ri shaklini tanlang:', 'She ______ her ticket at home.', 'left', ['leaved', 'leave', 'leaving'], 'leave -> left.'),
        en('en_u4_4_q7', 'Inkor shaklni tanlang:', 'I ______ like the film yesterday.', 'didn’t', ['don’t', 'wasn’t', 'haven’t'], 'O‘tgan zamon inkori: didn’t.'),
        en('en_u4_4_q8', 'To‘g‘ri tarjimani tanlang:', '«Men poyezdda Buxoroga bordim.»', 'I went to Bukhara by train.', ['I go to Bukhara by train.', 'I went to Bukhara on train.', 'I did went to Bukhara by train.'], 'Transport bilan: by train; go -> went.')
      ]
    }
  ]
};

const enUnit5 = {
  id: 'e5',
  unitLabel: 'A2 • Unit 5',
  emoji: '🎬',
  title: 'Unit 5: Stories',
  titleUz: 'Hikoyalar: Kasblar, kino va san’at',
  desc: "Kasblar, ish joylari va san’at turlari; Past Simple vs Past Continuous, when/while (Kitob 78–93-betlar)",
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]',
  lessons: [
    {
      id: 'e5-1',
      title: 'Lug‘at: Kasblar va san’at',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u5_1_q1', 'Kasblarni juftlang:', [
          { en: 'actor', uz: 'aktyor' },
          { en: 'director', uz: 'rejissor' },
          { en: 'painter', uz: 'rassom' },
          { en: 'scientist', uz: 'olim' }
        ], 'actor — aktyor, director — rejissor.'),
        enGl('en_u5_1_q2', 'Ish joylarini juftlang:', [
          { en: 'cinema', uz: 'kinoteatr' },
          { en: 'hospital', uz: 'kasalxona' },
          { en: 'laboratory', uz: 'laboratoriya' },
          { en: 'garage', uz: 'avtomobil ustaxonasi' }
        ], 'mechanic works in a garage; scientist works in a laboratory.'),
        enGl('en_u5_1_q3', 'San’at so‘zlarini juftlang:', [
          { en: 'orchestra', uz: 'orkestr' },
          { en: 'band', uz: 'musiqa guruhi' },
          { en: 'novel', uz: 'roman' },
          { en: 'play', uz: 'spektakl' }
        ], 'novel — roman, play — spektakl (teatr uchun).'),
        en('en_u5_1_q4', 'Kasbni tanlang:', 'A ______ plays roles in films and theatre.', 'actor', ['director', 'painter', 'dentist'], 'Rol o‘ynovchi — actor.'),
        en('en_u5_1_q5', 'Kasbni tanlang:', 'A ______ takes care of your teeth.', 'dentist', ['nurse', 'mechanic', 'singer'], 'Tish shifokori — dentist.'),
        en('en_u5_1_q6', 'Kasbni tanlang:', 'A ______ writes for a newspaper.', 'journalist', ['pianist', 'engineer', 'driver'], 'Gazeta uchun yozuvchi — journalist.'),
        en('en_u5_1_q7', 'Ish joyini tanlang:', 'A musician records songs in a ______ .', 'recording studio', ['garage', 'laboratory', 'hospital'], 'Qo‘shiq yozish joyi — recording studio.'),
        en('en_u5_1_q8', 'So‘zni tanlang:', 'He plays the guitar in a ______ .', 'band', ['novel', 'play', 'studio'], 'Musiqa guruhi — band.')
      ]
    },
    {
      id: 'e5-2',
      title: 'Past Simple vs Past Continuous',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u5_2_q1', 'To‘g‘ri shaklni tanlang:', 'At 8 o’clock yesterday I ______ dinner.', 'was having', ['had', 'were having', 'am having'], 'Ma’lum bir vaqtda davom etgan ish — Past Continuous.'),
        en('en_u5_2_q2', 'To‘g‘ri shaklni tanlang:', 'They ______ TV when the phone rang.', 'were watching', ['watched', 'was watching', 'watch'], 'Davom etayotgan ish: were watching.'),
        en('en_u5_2_q3', 'To‘g‘ri shaklni tanlang:', 'While she ______ , her brother was playing.', 'was reading', ['read', 'were reading', 'reads'], 'While + Past Continuous.'),
        en('en_u5_2_q4', 'To‘g‘ri shaklni tanlang:', 'I ______ my leg while I was skiing.', 'broke', ['was breaking', 'break', 'broken'], 'Qisqa tugallangan ish — Past Simple: broke.'),
        en('en_u5_2_q5', 'To‘g‘ri shaklni tanlang:', 'It ______ when we left the house.', 'was raining', ['rained', 'were raining', 'rains'], 'Orqa fon holati — was raining.'),
        en('en_u5_2_q6', 'To‘g‘ri shaklni tanlang:', 'When I saw him, he ______ a book.', 'was reading', ['read', 'reads', 'were reading'], 'Ko‘rgan paytda davom etayotgan ish.'),
        en('en_u5_2_q7', 'To‘g‘ri shaklni tanlang:', 'We ______ to music when the lights went out.', 'were listening', ['listened', 'was listening', 'listen'], 'we + were + -ing.'),
        en('en_u5_2_q8', 'To‘g‘ri tarjimani tanlang:', '«Men uyga kirganimda, onam ovqat pishirayotgan edi.»', 'When I came home, my mother was cooking.', ['When I came home, my mother cooked.', 'When I was coming home, my mother cooked.', 'When I come home, my mother was cooking.'], 'Qisqa ish — came, fon — was cooking.')
      ]
    },
    {
      id: 'e5-3',
      title: 'when / while',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u5_3_q1', 'Bog‘lovchini tanlang:', '______ I was walking home, I met an old friend.', 'While', ['When', 'During', 'As soon'], 'while + davomiy ish (Past Continuous).'),
        en('en_u5_3_q2', 'Bog‘lovchini tanlang:', 'I was cooking ______ the telephone rang.', 'when', ['while', 'during', 'that'], 'when + qisqa tugallangan ish (Past Simple).'),
        en('en_u5_3_q3', 'Bog‘lovchini tanlang:', 'She called me ______ I was doing my homework.', 'while', ['when', 'during', 'until'], 'while + Past Continuous.'),
        en('en_u5_3_q4', 'Bog‘lovchini tanlang:', '______ he opened the door, the cat ran out.', 'When', ['While', 'During', 'Since'], 'when + Past Simple.'),
        en('en_u5_3_q5', 'To‘g‘ri gapni tanlang:', '«U kitob o‘qiyotganda uxlab qoldi.»', 'He fell asleep while he was reading a book.', ['He fell asleep while he read a book.', 'He was falling asleep while he read a book.', 'He fell asleep when he was reading a book.'], 'while + was reading; asosiy ish — fell asleep.'),
        en('en_u5_3_q6', 'Bog‘lovchini tanlang:', 'We were playing football ______ it started to rain.', 'when', ['while', 'during', 'because'], 'when + qisqa hodisa.'),
        en('en_u5_3_q7', 'So‘zni tanlang:', '______ the film, I fell asleep.', 'During', ['While', 'When', 'Between'], 'Ot bilan — during; fe’l bilan — while/when.'),
        en('en_u5_3_q8', 'To‘g‘ri gapni tanlang:', '«Ular suzayotganda kema ko‘rindi.»', 'They saw a ship while they were swimming.', ['They saw a ship while they swam.', 'They were seeing a ship while they swam.', 'They saw a ship when they were swim.'], 'while + were swimming.')
      ]
    },
    {
      id: 'e5-4',
      title: 'Unit 5 Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u5_4_q1', 'To‘g‘ri shaklni tanlang:', 'At 10 p.m. last night I ______ .', 'was sleeping', ['slept', 'am sleeping', 'were sleeping'], 'O‘sha paytda davom etgan ish.'),
        en('en_u5_4_q2', 'Kasbni tanlang:', 'A ______ makes and repairs machines.', 'mechanic', ['singer', 'actor', 'dentist'], 'Mashina ta’mirlovchi — mechanic.'),
        en('en_u5_4_q3', 'To‘g‘ri shaklni tanlang:', 'She ______ when I called her.', 'was studying', ['studied', 'studies', 'were studying'], 'called — qisqa ish, studying — davomiy.'),
        en('en_u5_4_q4', 'Bog‘lovchini tanlang:', 'I broke my arm ______ I was playing basketball.', 'while', ['when', 'during', 'so'], 'while + Past Continuous.'),
        en('en_u5_4_q5', 'To‘g‘ri shaklni tanlang:', 'We ______ the museum last Sunday.', 'visited', ['were visiting', 'visit', 'visiting'], 'last Sunday — tugallangan ish: Past Simple.'),
        en('en_u5_4_q6', 'So‘zni tanlang:', 'A ______ writes novels and stories.', 'writer', ['director', 'pianist', 'nurse'], 'Yozuvchi — writer.'),
        en('en_u5_4_q7', 'To‘g‘ri gapni tanlang:', '«Men televizor ko‘rayotganimda u kirdi.»', 'He came in while I was watching TV.', ['He came in while I watched TV.', 'He was coming in while I watched TV.', 'He came in during I was watching TV.'], 'while + was watching.'),
        en('en_u5_4_q8', 'To‘g‘ri shaklni tanlang:', 'They ______ home at midnight.', 'got', ['were getting', 'get', 'getting'], 'Tugallangan harakat — got.')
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
  titleUz: 'Mazali taomlar: Ovqat va ichimlik',
  desc: "Ovqat va ichimlik lug‘ati; sanaladigan/sanalmaydigan otlar, some/any, how much/how many, should/shouldn’t (Kitob 94–109-betlar)",
  color: 'purple',
  bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#8b3fd1]',
  lessons: [
    {
      id: 'e6-1',
      title: 'Lug‘at: Ovqat va ichimlik',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u6_1_q1', 'Meva-sabzavotlarni juftlang:', [
          { en: 'apple', uz: 'olma' },
          { en: 'carrot', uz: 'sabzi' },
          { en: 'onion', uz: 'piyoz' },
          { en: 'strawberry', uz: 'qulupnay' }
        ], 'carrot — sabzi, onion — piyoz.'),
        enGl('en_u6_1_q2', 'Oziq-ovqatlarni juftlang:', [
          { en: 'bread', uz: 'non' },
          { en: 'butter', uz: 'sariyog‘' },
          { en: 'cheese', uz: 'pishloq' },
          { en: 'honey', uz: 'asal' }
        ], 'butter — sariyog‘, honey — asal.'),
        enGl('en_u6_1_q3', 'Ichimlik va taomlarni juftlang:', [
          { en: 'fizzy drink', uz: 'gazli ichimlik' },
          { en: 'yoghurt', uz: 'qatiq, yogurt' },
          { en: 'pasta', uz: 'makaron' },
          { en: 'chips', uz: 'kartoshka fri' }
        ], 'fizzy drink — gazlangan ichimlik.'),
        en('en_u6_1_q4', 'So‘zni tanlang:', 'We need some ______ for the salad. (bodring)', 'cucumber', ['cabbage', 'pepper', 'pear'], 'Bodring — cucumber.'),
        en('en_u6_1_q5', 'So‘zni tanlang:', 'I would like a glass of ______ water.', 'mineral', ['meal', 'dish', 'plate'], 'Mineral suv — mineral water.'),
        en('en_u6_1_q6', 'So‘zni tanlang:', 'For breakfast I usually eat ______ with milk.', 'cereal', ['oil', 'salt', 'pepper'], 'Nonushtada sut bilan — cereal.'),
        en('en_u6_1_q7', 'So‘zni tanlang:', 'Fish, chicken and eggs are good sources of ______ .', 'protein', ['sugar', 'salt', 'fat'], 'Protein — oqsil.'),
        en('en_u6_1_q8', 'So‘zni tanlang:', 'This soup is too ______ — please add some salt.', 'tasteless', ['tasty', 'sweet', 'spicy'], 'Tuzsiz — tasteless.')
      ]
    },
    {
      id: 'e6-2',
      title: 'Sanaladigan va sanalmaydigan otlar',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u6_2_q1', 'To‘g‘ri shaklni tanlang:', 'I would like ______ apple, please.', 'an', ['a', 'some', 'any'], 'Unli tovush bilan boshlanadi: an apple.'),
        en('en_u6_2_q2', 'To‘g‘ri shaklni tanlang:', 'There is ______ bread on the table.', 'some', ['a', 'an', 'many'], 'Sanalmaydigan ot bilan — some bread.'),
        en('en_u6_2_q3', 'To‘g‘ri shaklni tanlang:', 'How ______ sugar do you want?', 'much', ['many', 'a', 'few'], 'Sanalmaydigan ot: how much.'),
        en('en_u6_2_q4', 'To‘g‘ri shaklni tanlang:', 'How ______ eggs are there in the fridge?', 'many', ['much', 'a', 'some'], 'Sanaladigan ko‘plik: how many.'),
        en('en_u6_2_q5', 'To‘g‘ri shaklni tanlang:', 'We haven’t got ______ milk.', 'any', ['some', 'a', 'many'], 'Inkor gapda — any.'),
        en('en_u6_2_q6', 'Qaysi so‘z sanalmaydi?', 'Quyidagi so‘zlardan qaysi biri sanalmaydigan ot?', 'rice', ['egg', 'tomato', 'banana'], 'rice — guruch (sanalmaydi): some rice.'),
        en('en_u6_2_q7', 'To‘g‘ri shaklni tanlang:', 'I have got ______ oranges and ______ cheese.', 'some / some', ['some / a', 'a / some', 'many / much'], 'Ko‘plik va sanalmaydigan ot bilan — some.'),
        en('en_u6_2_q8', 'To‘g‘ri gapni tanlang:', '«Men bir stakan suv ichdim.»', 'I drank a glass of water.', ['I drank a water.', 'I drank some waters.', 'I drank a glass of a water.'], 'Sanalmaydigan otga o‘lchov: a glass of water.')
      ]
    },
    {
      id: 'e6-3',
      title: 'a lot of, much, many',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u6_3_q1', 'To‘g‘ri shaklni tanlang:', 'There are ______ tomatoes in the garden.', 'a lot of', ['much', 'a', 'any'], 'Ko‘plik ot bilan a lot of ishlatiladi.'),
        en('en_u6_3_q2', 'To‘g‘ri shaklni tanlang:', 'I don’t drink ______ coffee.', 'much', ['many', 'a', 'few'], 'Sanalmaydigan ot inkorda — much.'),
        en('en_u6_3_q3', 'To‘g‘ri shaklni tanlang:', 'She doesn’t have ______ friends at school.', 'many', ['much', 'a', 'some'], 'Ko‘plik ot inkorda — many.'),
        en('en_u6_3_q4', 'To‘g‘ri shaklni tanlang:', 'There is ______ milk in the fridge.', 'a lot of', ['many', 'a', 'an'], 'a lot of sanalmaydigan ot bilan ham ishlaydi.'),
        en('en_u6_3_q5', 'To‘g‘ri shaklni tanlang:', 'How ______ water should I drink every day?', 'much', ['many', 'a', 'few'], 'water — sanalmaydi -> much.'),
        en('en_u6_3_q6', 'To‘g‘ri shaklni tanlang:', 'I have ______ homework today.', 'a lot of', ['many', 'a', 'an'], 'homework — sanalmaydi, a lot of ishlatiladi.'),
        en('en_u6_3_q7', 'To‘g‘ri shaklni tanlang:', 'There aren’t ______ chairs in the kitchen.', 'many', ['much', 'a', 'some'], 'chairs — ko‘plik, inkor -> many.'),
        en('en_u6_3_q8', 'To‘g‘ri gapni tanlang:', '«Muzlatgichda ozgina sut bor.»', 'There is a little milk in the fridge.', ['There is a few milk in the fridge.', 'There are a little milk in the fridge.', 'There is many milk in the fridge.'], 'a little — sanalmaydigan ot bilan «ozgina».')
      ]
    },
    {
      id: 'e6-4',
      title: 'should / shouldn’t + Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u6_4_q1', 'Maslahatni tanlang:', 'You look tired. You ______ go to bed.', 'should', ['shouldn’t', 'mustn’t', 'aren’t'], 'Maslahat uchun — should.'),
        en('en_u6_4_q2', 'Maslahatni tanlang:', 'You ______ eat too much sugar.', 'shouldn’t', ['should', 'must', 'don’t should'], 'Zararli odat uchun — shouldn’t.'),
        en('en_u6_4_q3', 'To‘g‘ri shaklni tanlang:', 'How ______ bananas do we need?', 'many', ['much', 'a', 'some'], 'bananas — ko‘plik -> many.'),
        en('en_u6_4_q4', 'To‘g‘ri shaklni tanlang:', 'There is ______ sugar in my tea.', 'some', ['many', 'a', 'an'], 'sugar — sanalmaydi -> some.'),
        en('en_u6_4_q5', 'So‘zni tanlang:', 'A ______ is a small meal you eat between meals.', 'snack', ['dish', 'menu', 'recipe'], 'Yengil tamaddi — snack.'),
        en('en_u6_4_q6', 'To‘g‘ri shaklni tanlang:', 'We haven’t got ______ bread for sandwiches.', 'any', ['some', 'many', 'a'], 'Inkor: haven’t got any.'),
        en('en_u6_4_q7', 'Maslahatni tanlang:', 'You ______ drink more water in summer.', 'should', ['shouldn’t', 'mustn’t', 'don’t'], 'Foydali maslahat — should.'),
        en('en_u6_4_q8', 'To‘g‘ri gapni tanlang:', '«Men har kuni meva yeyishim kerak.»', 'I should eat fruit every day.', ['I should to eat fruit every day.', 'I should eating fruit every day.', 'I should eats fruit every day.'], 'should + fe’lning boshlang‘ich shakli.')
      ]
    }
  ]
};

const enUnit7 = {
  id: 'e7',
  unitLabel: 'A2 • Unit 7',
  emoji: '🗓️',
  title: 'Unit 7: Making Plans',
  titleUz: 'Rejalar: Kelasi zamon',
  desc: "Bo‘sh vaqt rejalari va taklif qilish; be going to, will/won’t, Present Continuous kelasi zamon uchun (Kitob 100–107-betlar)",
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'e7-1',
      title: 'Lug‘at: Reja va takliflar',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u7_1_q1', 'Bo‘sh vaqt mashg‘ulotlarini juftlang:', [
          { en: 'go bowling', uz: 'bouling o‘ynamoq' },
          { en: 'have a barbecue', uz: 'barbekyu qilmoq' },
          { en: 'go sightseeing', uz: 'diqqatga sazovor joylarni ko‘rmoq' },
          { en: 'go camping', uz: 'chodirda dam olmoq' }
        ], 'go sightseeing — shahar diqqatga sazovor joylarini ko‘rish.'),
        enGl('en_u7_1_q2', 'Tabiat va sport mashg‘ulotlarini juftlang:', [
          { en: 'go mountain biking', uz: 'tog‘da velosiped uchmoq' },
          { en: 'play beach volleyball', uz: 'plyaj voleyboli o‘ynamoq' },
          { en: 'go fishing', uz: 'baliq oviga bormoq' },
          { en: 'stay at home', uz: 'uyda qolmoq' }
        ], 'go + -ing: go fishing, go camping, go sightseeing.'),
        enGl('en_u7_1_q3', 'Taklif iboralarini juftlang:', [
          { en: 'How about ...?', uz: '...-chi?' },
          { en: 'Do you want to ...?', uz: '...-ni xohlaysanmi?' },
          { en: 'Sure, that sounds great!', uz: 'Albatta, juda yaxshi fikr!' },
          { en: 'Sorry, I can’t.', uz: 'Kechirasiz, kela olmayman.' }
        ], 'How about + fe’l-ing: How about going bowling?'),
        en('en_u7_1_q4', 'Taklifni to‘ldiring:', 'How about ______ to the cinema tonight?', 'going', ['go', 'to go', 'goes'], 'How about + fe’l-ing.'),
        en('en_u7_1_q5', 'Javobni tanlang:', '— Do you want to come with us? — ______ , I’d love to!', 'Sure', ['Sorry', 'No', 'Not'], 'Rozilik: Sure! / That sounds great!'),
        en('en_u7_1_q6', 'So‘zni tanlang:', 'We are going to ______ a barbecue on Sunday.', 'have', ['do', 'make', 'take'], 'have a barbecue — barbekyu qilmoq.'),
        en('en_u7_1_q7', 'So‘zni tanlang:', 'I’m ______ at home this weekend — I have a lot of homework.', 'staying', ['going', 'playing', 'having'], 'stay at home — uyda qolmoq.'),
        en('en_u7_1_q8', 'Taklifni tanlang:', '«Kinoga borish-chi?»', 'How about going to the cinema?', ['How about go to the cinema?', 'How about to go to the cinema?', 'What about go cinema?'], 'How about + -ing.')
      ]
    },
    {
      id: 'e7-2',
      title: 'be going to',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u7_2_q1', 'To‘g‘ri shaklni tanlang:', 'I ______ visit my grandmother tomorrow.', 'am going to', ['is going to', 'going to', 'am go to'], 'Reja: am/is/are + going to + fe’l.'),
        en('en_u7_2_q2', 'To‘g‘ri shaklni tanlang:', 'She ______ study medicine next year.', 'is going to', ['am going to', 'are going to', 'going to'], 'she -> is going to.'),
        en('en_u7_2_q3', 'To‘g‘ri shaklni tanlang:', 'They ______ play football on Saturday.', 'are going to', ['is going to', 'am going to', 'goes to'], 'they -> are going to.'),
        en('en_u7_2_q4', 'Inkor shaklni tanlang:', 'We ______ travel this summer.', 'aren’t going to', ['don’t going to', 'isn’t going to', 'not going to'], 'Inkor: aren’t going to.'),
        en('en_u7_2_q5', 'Savol shaklini tanlang:', '______ you going to buy a new phone?', 'Are', ['Do', 'Is', 'Will'], 'Are you going to ...?'),
        en('en_u7_2_q6', 'To‘g‘ri shaklni tanlang:', 'Look at those clouds! It ______ rain.', 'is going to', ['is raining', 'goes to', 'are going to'], 'Dalilga asoslangan bashorat — be going to.'),
        en('en_u7_2_q7', 'To‘g‘ri gapni tanlang:', '«Men ertaga kitob o‘qimoqchiman.»', 'I am going to read a book tomorrow.', ['I am going read a book tomorrow.', 'I going to read a book tomorrow.', 'I am go to read a book tomorrow.'], 'going to + fe’l.'),
        en('en_u7_2_q8', 'To‘g‘ri shaklni tanlang:', '— What ______ you going to do? — I’m going to rest.', 'are', ['is', 'do', 'will'], 'you -> are.')
      ]
    },
    {
      id: 'e7-3',
      title: 'will / won’t & hozirgi zamon kelasi uchun',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u7_3_q1', 'To‘g‘ri shaklni tanlang:', 'I think it ______ rain tomorrow.', 'will', ['is going to', 'will to', 'wills'], '«I think ...» bilan odatda will ishlatiladi.'),
        en('en_u7_3_q2', 'To‘g‘ri shaklni tanlang:', 'Don’t worry, I ______ help you.', 'will', ['am', 'going', 'wills'], 'Qaror/taklif — will.'),
        en('en_u7_3_q3', 'Inkor shaklni tanlang:', 'She ______ come to the party. She is ill.', 'won’t', ['don’t', 'isn’t', 'not will'], 'will inkori — won’t.'),
        en('en_u7_3_q4', 'To‘g‘ri shaklni tanlang:', 'We ______ meet at the café at six. (kelishilgan reja)', 'are meeting', ['meet', 'will meet', 'meeting'], 'Aniq kelishilgan reja — Present Continuous.'),
        en('en_u7_3_q5', 'To‘g‘ri shaklni tanlang:', 'The train ______ at 7:15 tomorrow. (jadval)', 'leaves', ['is leaving', 'will leaving', 'leave'], 'Jadval bo‘yicha — Present Simple.'),
        en('en_u7_3_q6', 'To‘g‘ri shaklni tanlang:', '— I can’t open the door. — I ______ help you!', 'will', ['am going to be', 'going to', 'am'], 'Hozir qabul qilingan qaror — will.'),
        en('en_u7_3_q7', 'Farqni tanlang:', 'Qaysi gap kelishilgan rejani bildiradi?', 'I’m seeing the dentist at 10 tomorrow.', ['I will see the dentist one day.', 'I think I will see the dentist.', 'I should see the dentist.'], 'Present Continuous — aniq vaqtga kelishilgan reja.'),
        en('en_u7_3_q8', 'To‘g‘ri gapni tanlang:', '«Ertaga maktabga bormayman.»', 'I won’t go to school tomorrow.', ['I don’t go to school tomorrow.', 'I won’t to go to school tomorrow.', 'I not will go to school tomorrow.'], 'won’t + fe’l.')
      ]
    },
    {
      id: 'e7-4',
      title: 'Unit 7 Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u7_4_q1', 'To‘g‘ri shaklni tanlang:', 'Next weekend we ______ go camping.', 'are going to', ['is going to', 'am going to', 'going to'], 'we -> are going to.'),
        en('en_u7_4_q2', 'Javobni tanlang:', '— How about playing tennis? — ______ .', 'That sounds great!', ['Not at all.', 'I don’t play.', 'You are welcome.'], 'Taklifga rozilik: That sounds great!'),
        en('en_u7_4_q3', 'To‘g‘ri shaklni tanlang:', 'I promise I ______ call you tonight.', 'will', ['am', 'going', 'wills'], 'Va’da — will.'),
        en('en_u7_4_q4', 'To‘g‘ri shaklni tanlang:', 'She ______ have a party on her birthday.', 'is going to', ['are going to', 'going to', 'is go to'], 'she -> is going to.'),
        en('en_u7_4_q5', 'To‘g‘ri shaklni tanlang:', 'Hurry up! The film ______ at 8:00.', 'starts', ['is starting', 'start', 'will starts'], 'Jadval — Present Simple.'),
        en('en_u7_4_q6', 'To‘g‘ri shaklni tanlang:', '— ______ you going to join us? — Yes, I am.', 'Are', ['Do', 'Is', 'Will'], 'Are you going to ...?'),
        en('en_u7_4_q7', 'So‘zni tanlang:', 'We are going ______ in the mountains this summer.', 'mountain biking', ['bowling', 'shopping', 'sightseeing'], 'Tog‘da velosiped — mountain biking.'),
        en('en_u7_4_q8', 'To‘g‘ri gapni tanlang:', '«U ertaga ishlaydi.» (bashorat)', 'I think she will work tomorrow.', ['I think she is work tomorrow.', 'I think she wills work tomorrow.', 'I think she working tomorrow.'], 'will + fe’l.')
      ]
    }
  ]
};

const enUnit8 = {
  id: 'e8',
  unitLabel: 'A2 • Unit 8',
  emoji: '🤝',
  title: 'Unit 8: Making a Difference',
  titleUz: 'O‘zgarish yaratish: Yordam va jamoa',
  desc: "Xayriya, ko‘ngillilik va jamoa lug‘ati; Present Perfect (have/has + V3), ever/never, just/already/yet (Kitob 108–123-betlar)",
  color: 'purple',
  bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#8b3fd1]',
  lessons: [
    {
      id: 'e8-1',
      title: 'Lug‘at: Xayriya va jamoa',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u8_1_q1', 'Jamoa so‘zlarini juftlang:', [
          { en: 'volunteer', uz: 'ko‘ngilli' },
          { en: 'donation', uz: 'xayriya, hadya' },
          { en: 'community', uz: 'jamoa, mahalla' },
          { en: 'neighbourhood', uz: 'mahalla, ko‘cha' }
        ], 'volunteer — ko‘ngilli yordamchi, donation — xayriya.'),
        enGl('en_u8_1_q2', 'Muammo so‘zlarini juftlang:', [
          { en: 'homeless', uz: 'uysiz' },
          { en: 'hungry', uz: 'och qolgan' },
          { en: 'rubbish', uz: 'axlat' },
          { en: 'waste', uz: 'isrof, chiqindi' }
        ], 'homeless — uysiz; food waste — ovqat isrofi.'),
        enGl('en_u8_1_q3', 'Fe’llarni juftlang:', [
          { en: 'recycle', uz: 'qayta ishlamoq' },
          { en: 'share', uz: 'bo‘lishmoq' },
          { en: 'raise money', uz: 'mablag‘ yig‘moq' },
          { en: 'support', uz: 'qo‘llab-quvvatlamoq' }
        ], 'raise money — pul yig‘moq (for charity).'),
        en('en_u8_1_q4', 'So‘zni tanlang:', 'A ______ helps other people without money.', 'volunteer', ['customer', 'director', 'passenger'], 'Ko‘ngilli yordamchi — volunteer.'),
        en('en_u8_1_q5', 'So‘zni tanlang:', 'We should ______ plastic bottles and paper.', 'recycle', ['throw', 'waste', 'buy'], 'Qayta ishlash — recycle.'),
        en('en_u8_1_q6', 'So‘zni tanlang:', 'The school organised a charity ______ to help poor families.', 'event', ['exam', 'lesson', 'ticket'], 'Xayriya tadbiri — charity event.'),
        en('en_u8_1_q7', 'So‘zni tanlang:', 'People who have no home are ______ .', 'homeless', ['hopeless', 'careless', 'useless'], 'Uysiz — homeless.'),
        en('en_u8_1_q8', 'So‘zni tanlang:', 'Don’t ______ food — give it to people who need it.', 'waste', ['cook', 'taste', 'share'], 'Isrof qilmoq — waste.')
      ]
    },
    {
      id: 'e8-2',
      title: 'Present Perfect: have/has + V3',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u8_2_q1', 'To‘g‘ri shaklni tanlang:', 'I ______ my homework already.', 'have finished', ['has finished', 'finished', 'am finishing'], 'I/you/we/they + have + V3.'),
        en('en_u8_2_q2', 'To‘g‘ri shaklni tanlang:', 'She ______ her keys.', 'has lost', ['have lost', 'lost', 'is losing'], 'she -> has + V3.'),
        en('en_u8_2_q3', 'To‘g‘ri shaklni tanlang:', 'They ______ in Tashkent since 2019.', 'have lived', ['has lived', 'live', 'lived'], 'since + boshlanish nuqtasi -> Present Perfect.'),
        en('en_u8_2_q4', 'Inkor shaklni tanlang:', 'He ______ his room yet.', 'hasn’t tidied', ['haven’t tidied', 'didn’t tidied', 'isn’t tidying'], 'he + hasn’t + V3.'),
        en('en_u8_2_q5', 'Savol shaklini tanlang:', '______ you ever been to London?', 'Have', ['Has', 'Did', 'Are'], 'you -> Have you ever ...?'),
        en('en_u8_2_q6', 'To‘g‘ri shaklni tanlang:', 'We ______ just ______ our project.', 'have / started', ['has / started', 'have / start', 'are / starting'], 'just + Present Perfect: have just started.'),
        en('en_u8_2_q7', 'To‘g‘ri shaklni tanlang:', 'My mother ______ dinner. It’s ready!', 'has cooked', ['have cooked', 'cooked', 'is cook'], 'Natija hozir ko‘rinadi -> Present Perfect.'),
        en('en_u8_2_q8', 'To‘g‘ri gapni tanlang:', '«Men bu kitobni o‘qiganman.»', 'I have read this book.', ['I has read this book.', 'I have readed this book.', 'I am read this book.'], 'read — read — read (V3 = read).')
      ]
    },
    {
      id: 'e8-3',
      title: 'ever / never, just / already / yet',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u8_3_q1', 'So‘zni tanlang:', 'Have you ______ eaten Uzbek plov?', 'ever', ['never', 'yet', 'already'], 'Savolda tajriba so‘rash — ever.'),
        en('en_u8_3_q2', 'So‘zni tanlang:', 'I have ______ been to Japan. (hech qachon)', 'never', ['ever', 'just', 'yet'], 'never — hech qachon.'),
        en('en_u8_3_q3', 'So‘zni tanlang:', 'She has ______ arrived — she is here now.', 'just', ['yet', 'ever', 'never'], 'just — hozirgina.'),
        en('en_u8_3_q4', 'So‘zni tanlang:', 'I have ______ done my homework, so I can play.', 'already', ['yet', 'ever', 'never'], 'already — allaqachon.'),
        en('en_u8_3_q5', 'So‘zni tanlang:', 'He hasn’t called me ______ .', 'yet', ['already', 'just', 'ever'], 'Inkor gap oxirida — yet.'),
        en('en_u8_3_q6', 'To‘g‘ri gapni tanlang:', '«Men hech qachon xayriya tadbirida qatnashmaganman.»', 'I have never taken part in a charity event.', ['I never have taken part in a charity event.', 'I have ever taken part in a charity event.', 'I didn’t never take part in a charity event.'], 'never + V3.'),
        en('en_u8_3_q7', 'So‘zni tanlang:', '— Has she finished? — Yes, she has ______ finished.', 'already', ['yet', 'ever', 'never'], 'Rozilik javobida — already.'),
        en('en_u8_3_q8', 'To‘g‘ri gapni tanlang:', '«Sen Londonda bo‘lganmisan?»', 'Have you ever been to London?', ['Did you ever been to London?', 'Have you ever gone in London?', 'Do you ever be in London?'], 'have been to — bo‘lgan joy haqida.')
      ]
    },
    {
      id: 'e8-4',
      title: 'Unit 8 Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u8_4_q1', 'To‘g‘ri shaklni tanlang:', 'We ______ already ______ money for the food bank.', 'have / raised', ['has / raised', 'have / raise', 'are / raising'], 'have + already + V3.'),
        en('en_u8_4_q2', 'So‘zni tanlang:', 'A ______ is a place where free food is given to people in need.', 'food bank', ['food shop', 'book shop', 'food waste'], 'Food bank — oziq-ovqat banki.'),
        en('en_u8_4_q3', 'To‘g‘ri shaklni tanlang:', 'She ______ never ______ a volunteer.', 'has / been', ['have / been', 'has / be', 'is / been'], 'she + has never been.'),
        en('en_u8_4_q4', 'So‘zni tanlang:', 'We should ______ old clothes to poor families.', 'donate', ['throw', 'sell', 'waste'], 'Hadya qilmoq — donate.'),
        en('en_u8_4_q5', 'To‘g‘ri shaklni tanlang:', '— Have you finished the project? — No, not ______ .', 'yet', ['already', 'just', 'ever'], 'No, not yet — «hali yo‘q».'),
        en('en_u8_4_q6', 'So‘zni tanlang:', 'Our ______ cleaned the park last Saturday.', 'community', ['customer', 'company', 'country'], 'Jamoa — community.'),
        en('en_u8_4_q7', 'To‘g‘ri gapni tanlang:', '«U ikki yildan beri ko‘ngilli.»', 'He has been a volunteer for two years.', ['He is a volunteer for two years.', 'He has been a volunteer since two years.', 'He was a volunteer for two years.'], 'for + vaqt davri; since + nuqta.'),
        en('en_u8_4_q8', 'To‘g‘ri shaklni tanlang:', 'I ______ this film three times.', 'have watched', ['has watched', 'watched', 'am watching'], 'Tajriba/natija — Present Perfect.')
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
  titleUz: 'Moda va xarid: Kiyim-kechak',
  desc: "Kiyim-kechak va xarid lug‘ati; Present Perfect (for/since) va Past Simple bilan farqi (Kitob 114–129-betlar)",
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]',
  lessons: [
    {
      id: 'e9-1',
      title: 'Lug‘at: Kiyim va xarid',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u9_1_q1', 'Kiyimlarni juftlang:', [
          { en: 'trousers', uz: 'shim' },
          { en: 'jacket', uz: 'kurtka' },
          { en: 'dress', uz: 'ko‘ylak (ayollar)' },
          { en: 'scarf', uz: 'sharf' }
        ], 'trousers — doim ko‘plikda: a pair of trousers.'),
        enGl('en_u9_1_q2', 'Poyabzal va aksessuarlarni juftlang:', [
          { en: 'trainers', uz: 'krossovka' },
          { en: 'boots', uz: 'etik' },
          { en: 'gloves', uz: 'qo‘lqop' },
          { en: 'belt', uz: 'kamar' }
        ], 'trainers — krossovka, gloves — qo‘lqop (juft).'),
        enGl('en_u9_1_q3', 'Xarid so‘zlarini juftlang:', [
          { en: 'shop assistant', uz: 'sotuvchi' },
          { en: 'receipt', uz: 'chek' },
          { en: 'discount', uz: 'chegirma' },
          { en: 'try on', uz: 'kiyib ko‘rmoq' }
        ], 'receipt — xarid cheki; try on — kiyib ko‘rmoq.'),
        en('en_u9_1_q4', 'So‘zni tanlang:', 'I need a new ______ for winter — it’s very cold.', 'coat', ['T-shirt', 'shorts', 'socks'], 'Qishki ustki kiyim — coat.'),
        en('en_u9_1_q5', 'So‘zni tanlang:', 'Can I ______ this shirt, please?', 'try on', ['try', 'put', 'wear on'], 'Kiyib ko‘rish — try on.'),
        en('en_u9_1_q6', 'So‘zni tanlang:', 'These shoes are too small. I need a bigger ______ .', 'size', ['price', 'colour', 'receipt'], 'O‘lcham — size.'),
        en('en_u9_1_q7', 'So‘zni tanlang:', 'The jacket was 500 000 so‘m, but with a 20% ______ it’s cheaper.', 'discount', ['receipt', 'change', 'size'], 'Chegirma — discount.'),
        en('en_u9_1_q8', 'So‘zni tanlang:', 'She is wearing a beautiful silver ______ on her finger.', 'ring', ['belt', 'scarf', 'hat'], 'Barmoqqa taqiladigan taqinchoq — ring.')
      ]
    },
    {
      id: 'e9-2',
      title: 'Present Perfect: for / since',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u9_2_q1', 'So‘zni tanlang:', 'I have known her ______ three years.', 'for', ['since', 'from', 'during'], 'for + vaqt davri (three years).'),
        en('en_u9_2_q2', 'So‘zni tanlang:', 'She has lived here ______ 2019.', 'since', ['for', 'from', 'in'], 'since + aniq nuqta (2019).'),
        en('en_u9_2_q3', 'So‘zni tanlang:', 'We have been friends ______ we were children.', 'since', ['for', 'during', 'from'], 'since + gap (we were children).'),
        en('en_u9_2_q4', 'So‘zni tanlang:', 'He has worked in this shop ______ six months.', 'for', ['since', 'in', 'at'], 'for + six months.'),
        en('en_u9_2_q5', 'To‘g‘ri shaklni tanlang:', 'They ______ married for ten years.', 'have been', ['has been', 'are', 'were'], 'they + have been.'),
        en('en_u9_2_q6', 'To‘g‘ri shaklni tanlang:', 'I ______ this jacket since Monday.', 'have had', ['has had', 'have', 'had'], 'have + V3 (had) + since.'),
        en('en_u9_2_q7', 'To‘g‘ri gapni tanlang:', '«U ikki soatdan beri xarid qilmoqda.»', 'She has been shopping for two hours.', ['She is shopping for two hours.', 'She has been shopping since two hours.', 'She shops for two hours.'], 'for + davr; since + nuqta.'),
        en('en_u9_2_q8', 'To‘g‘ri javobni tanlang:', '— How long have you had this bag? — ______ two years.', 'For', ['Since', 'From', 'During'], '«How long ...?» savoliga javob: For two years.')
      ]
    },
    {
      id: 'e9-3',
      title: 'Present Perfect vs Past Simple',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u9_3_q1', 'To‘g‘ri shaklni tanlang:', 'I ______ my keys yesterday.', 'lost', ['have lost', 'has lost', 'lose'], 'yesterday — aniq o‘tgan vaqt -> Past Simple.'),
        en('en_u9_3_q2', 'To‘g‘ri shaklni tanlang:', 'I ______ my keys. I can’t open the door now.', 'have lost', ['lost', 'has lost', 'lose'], 'Natija hozir muhim -> Present Perfect.'),
        en('en_u9_3_q3', 'To‘g‘ri shaklni tanlang:', 'She ______ to Samarkand last year.', 'went', ['has gone', 'has been', 'goes'], 'last year -> Past Simple.'),
        en('en_u9_3_q4', 'To‘g‘ri shaklni tanlang:', 'She ______ to Samarkand three times.', 'has been', ['went', 'was', 'has gone'], 'Tajriba (necha marta) -> have/has been.'),
        en('en_u9_3_q5', 'To‘g‘ri shaklni tanlang:', 'We ______ that film two days ago.', 'watched', ['have watched', 'has watched', 'watch'], 'ago -> Past Simple.'),
        en('en_u9_3_q6', 'To‘g‘ri shaklni tanlang:', '— ______ you ever bought clothes online?', 'Have', ['Did', 'Are', 'Do'], 'ever bilan — Have you ever ...?'),
        en('en_u9_3_q7', 'To‘g‘ri shaklni tanlang:', 'When ______ you buy this coat?', 'did', ['have', 'has', 'were'], 'When + Past Simple savoli.'),
        en('en_u9_3_q8', 'Farqni tanlang:', 'Qaysi gap «qachondir» ma’nosini beradi?', 'I have visited Paris.', ['I visited Paris in 2020.', 'I was visiting Paris.', 'I visit Paris.'], 'Aniq vaqtsiz tajriba -> Present Perfect.')
      ]
    },
    {
      id: 'e9-4',
      title: 'Unit 9 Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u9_4_q1', 'So‘zni tanlang:', 'I have had this phone ______ two years.', 'for', ['since', 'from', 'during'], 'for + davr.'),
        en('en_u9_4_q2', 'To‘g‘ri shaklni tanlang:', 'She ______ her new dress yesterday.', 'wore', ['has worn', 'wear', 'worn'], 'yesterday -> Past Simple.'),
        en('en_u9_4_q3', 'So‘zni tanlang:', 'The shop assistant gave me a ______ after I paid.', 'receipt', ['discount', 'size', 'sale'], 'To‘lov cheki — receipt.'),
        en('en_u9_4_q4', 'To‘g‘ri shaklni tanlang:', 'I ______ never ______ designer clothes.', 'have / bought', ['has / bought', 'have / buy', 'did / bought'], 'have never bought.'),
        en('en_u9_4_q5', 'So‘zni tanlang:', 'These trousers are too tight. Do you have a bigger ______ ?', 'size', ['colour', 'price', 'discount'], 'O‘lcham — size.'),
        en('en_u9_4_q6', 'To‘g‘ri shaklni tanlang:', 'We ______ shopping last Saturday.', 'went', ['have gone', 'has gone', 'go'], 'last Saturday -> Past Simple.'),
        en('en_u9_4_q7', 'So‘zni tanlang:', 'She has been a shop assistant ______ last summer.', 'since', ['for', 'from', 'during'], 'since + nuqta (last summer).'),
        en('en_u9_4_q8', 'To‘g‘ri gapni tanlang:', '«Men bu kurtkani uch yildan beri kiyaman.»', 'I have worn this jacket for three years.', ['I wear this jacket for three years.', 'I have wore this jacket for three years.', 'I am wearing this jacket for three years.'], 'have + V3 (worn) + for.')
      ]
    }
  ]
};

const enUnit10 = {
  id: 'e10',
  unitLabel: 'A2 • Unit 10',
  emoji: '🙂',
  title: 'Unit 10: The Inner World',
  titleUz: 'Ichki dunyo: Fe’l-atvor va hislar',
  desc: "Fe’l-atvor sifatlari va his-tuyg‘ular; -ed / -ing sifatlar, odamlar haqida savol berish (Kitob 124–139-betlar)",
  color: 'yellow',
  bannerBg: 'bg-gradient-to-r from-[#ffc800] to-[#e6a800]',
  lessons: [
    {
      id: 'e10-1',
      title: 'Lug‘at: Fe’l-atvor va hislar',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u10_1_q1', 'Ijobiy sifatlarni juftlang:', [
          { en: 'cheerful', uz: 'xushchaqchaq' },
          { en: 'confident', uz: 'o‘ziga ishongan' },
          { en: 'generous', uz: 'saxiy' },
          { en: 'hard-working', uz: 'mehnatkash' }
        ], 'cheerful — xushchaqchaq, generous — saxiy.'),
        enGl('en_u10_1_q2', 'Salbiy sifatlarni juftlang:', [
          { en: 'lazy', uz: 'dangasa' },
          { en: 'shy', uz: 'uyatchan' },
          { en: 'serious', uz: 'jiddiy' },
          { en: 'talkative', uz: 'gapdon' }
        ], 'shy — uyatchan, lazy — dangasa.'),
        enGl('en_u10_1_q3', 'His-tuyg‘ularni juftlang:', [
          { en: 'angry', uz: 'jahli chiqqan' },
          { en: 'bored', uz: 'zerikkan' },
          { en: 'excited', uz: 'hayajonlangan' },
          { en: 'worried', uz: 'xavotirda' }
        ], 'bored — zerikkan; excited — hayajonlangan (ijobiy).'),
        en('en_u10_1_q4', 'Sifatni tanlang:', 'My friend always helps other people and gives money to charity. He is very ______ .', 'generous', ['lazy', 'shy', 'boring'], 'Saxiy — generous.'),
        en('en_u10_1_q5', 'Sifatni tanlang:', 'She never talks in class because she is ______ .', 'shy', ['talkative', 'confident', 'rude'], 'Uyatchan — shy.'),
        en('en_u10_1_q6', 'Hisni tanlang:', 'I have nothing to do. I am ______ .', 'bored', ['boring', 'excited', 'interested'], 'O‘zim zerikkanman — bored.'),
        en('en_u10_1_q7', 'Hisni tanlang:', 'The exam is tomorrow and I don’t know anything. I am ______ .', 'worried', ['relaxed', 'cheerful', 'pleased'], 'Xavotirda — worried.'),
        en('en_u10_1_q8', 'Sifatni tanlang:', 'He always tells the truth. He is very ______ .', 'honest', ['dishonest', 'lazy', 'noisy'], 'Halol — honest.')
      ]
    },
    {
      id: 'e10-2',
      title: '-ed / -ing sifatlar',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u10_2_q1', 'Sifatni tanlang:', 'The film was ______ . I fell asleep.', 'boring', ['bored', 'bore', 'bores'], 'Narsa/hodisa -ing; odam -ed: The film is boring.'),
        en('en_u10_2_q2', 'Sifatni tanlang:', 'I was ______ during the film.', 'bored', ['boring', 'bore', 'bores'], 'Odam hissiyoti — bored.'),
        en('en_u10_2_q3', 'Sifatni tanlang:', 'The news was very ______ .', 'surprising', ['surprised', 'surprise', 'surprises'], 'Yangilik hayratga soladi — surprising.'),
        en('en_u10_2_q4', 'Sifatni tanlang:', 'We were ______ by the news.', 'surprised', ['surprising', 'surprise', 'surprises'], 'Bizni hayratga soldi — surprised.'),
        en('en_u10_2_q5', 'Sifatni tanlang:', 'Maths is ______ for me.', 'interesting', ['interested', 'interest', 'interests'], 'Narsa qiziqarli — interesting.'),
        en('en_u10_2_q6', 'Sifatni tanlang:', 'She is ______ in history.', 'interested', ['interesting', 'interest', 'interests'], 'Odam qiziqadi — interested in.'),
        en('en_u10_2_q7', 'Sifatni tanlang:', 'Walking in the rain is ______ .', 'tiring', ['tired', 'tire', 'tires'], 'Harakat charchatadi — tiring.'),
        en('en_u10_2_q8', 'To‘g‘ri gapni tanlang:', '«Men charchadim, chunki kun juda charchatuvchi edi.»', 'I am tired because the day was tiring.', ['I am tiring because the day was tired.', 'I am tired because the day was tired too.', 'I am boring because the day was bored.'], '-ed odam, -ing narsa/hodisa.')
      ]
    },
    {
      id: 'e10-3',
      title: 'Odamlar haqida savol berish',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u10_3_q1', 'Savolni tanlang:', '«U qanday odam?» (fe’l-atvor)', 'What is she like?', ['What does she like?', 'How is she like?', 'What is she look like?'], 'What is she like? — fe’l-atvori; What does she like? — nimani yaxshi ko‘radi.'),
        en('en_u10_3_q2', 'Savolni tanlang:', '«U qanday ko‘rinishda?» (tashqi ko‘rinish)', 'What does she look like?', ['What is she like?', 'How does she look like?', 'What she looks like?'], 'look like — tashqi ko‘rinish.'),
        en('en_u10_3_q3', 'Javobni tanlang:', '— What is your brother like? — ______ .', 'He is friendly and funny.', ['He likes football.', 'He is tall and thin.', 'He looks like his father.'], 'Fe’l-atvor haqidagi javob.'),
        en('en_u10_3_q4', 'Javobni tanlang:', '— What does your sister look like? — ______ .', 'She is tall with long dark hair.', ['She is kind and honest.', 'She likes music.', 'She is very talkative.'], 'Tashqi ko‘rinish haqidagi javob.'),
        en('en_u10_3_q5', 'To‘g‘ri shaklni tanlang:', 'My best friend is very ______ — she always makes me laugh.', 'funny', ['boring', 'shy', 'lazy'], 'Kuldiradigan — funny.'),
        en('en_u10_3_q6', 'To‘g‘ri shaklni tanlang:', 'He is a ______ person — he never changes his plans.', 'reliable', ['lazy', 'noisy', 'rude'], 'Ishonchli — reliable.'),
        en('en_u10_3_q7', 'To‘g‘ri gapni tanlang:', '«U futbolni yaxshi ko‘radi.»', 'He likes football.', ['He is like football.', 'He is liking football.', 'He like football.'], 'like (yaxshi ko‘rmoq) — fe’l; be like — «o‘xshamoq».'),
        en('en_u10_3_q8', 'Sifatni tanlang:', 'My neighbour is ______ — he says hello to everybody and smiles.', 'friendly', ['unfriendly', 'serious', 'quiet'], 'Do‘stona — friendly.')
      ]
    },
    {
      id: 'e10-4',
      title: 'Unit 10 Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 40,
      questions: [
        en('en_u10_4_q1', 'Sifatni tanlang:', 'The lesson was ______ , so everybody listened carefully.', 'fascinating', ['fascinated', 'fascinate', 'fascinates'], 'Narsa — fascinating.'),
        en('en_u10_4_q2', 'Sifatni tanlang:', 'I was ______ when I got my exam results.', 'disappointed', ['disappointing', 'disappoint', 'disappoints'], 'Odam hissiyoti — disappointed.'),
        en('en_u10_4_q3', 'Savolni tanlang:', '«Uning fe’l-atvori qanday?»', 'What is he like?', ['What does he like?', 'What does he look like?', 'How he is?'], 'What is he like? — fe’l-atvor.'),
        en('en_u10_4_q4', 'Sifatni tanlang:', 'She is very ______ — she can speak in front of 500 people.', 'confident', ['shy', 'lazy', 'bored'], 'O‘ziga ishongan — confident.'),
        en('en_u10_4_q5', 'Sifatni tanlang:', 'My brother is ______ — he never does his homework.', 'lazy', ['hard-working', 'honest', 'polite'], 'Dangasa — lazy.'),
        en('en_u10_4_q6', 'To‘g‘ri gapni tanlang:', '«Men bu holatdan xavotirdaman.»', 'I am worried about this situation.', ['I am worrying about this situation.', 'I am worried of this situation.', 'This situation is worried me.'], 'be worried about — xavotirda bo‘lmoq.'),
        en('en_u10_4_q7', 'Hisni tanlang:', 'He received a prize and he feels very ______ .', 'proud', ['bored', 'angry', 'shy'], 'Faxrlanadi — proud.'),
        en('en_u10_4_q8', 'Sifatni tanlang:', 'It was an ______ book — I read it in two days.', 'exciting', ['excited', 'excite', 'excites'], 'Kitob hayajonli — exciting.')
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
  unitLabel: 'I bo‘lim',
  emoji: '🌍',
  title: 'Organik olamning xilma-xilligi',
  titleUz: 'Tirik va jonsiz tabiat, organizmlar dunyosi',
  desc: '1–8-§: tiriklik belgilari, tuzilish darajalari, viruslar, prokariot va eukariotlar (Kitob 5–32-betlar)',
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'bio1-t',
      title: 'Tushuntirish: Tiriklik belgilari va tuzilish darajalari',
      subtitle: 'Nazariya • avval o‘qing',
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: 'Tirik va jonsiz tabiat',
          text: 'Organizm — mustaqil hayot kechiradigan mavjudot. Jonsiz jism (qoya, metall) tashqi muhit ta’sirida yemiriladi, tirik organizmda esa oqsil tiklanadi — bu tiriklikning asosiy omili.',
          bullets: [
            'Barcha tirik organizmlar hujayraviy tuzilishga ega',
            'Kit ham, chivin ham hujayralardan tuzilgan',
            'Hujayra — tiriklikning barcha xossalarini o‘zida mujassamlashtirgan eng kichik birlik'
          ]
        },
        {
          heading: 'Tirik organizmlarning asosiy xususiyatlari',
          text: '1-rasmda keltirilgan belgilarni yodda saqlang — testda aynan shular so‘raladi:',
          bullets: [
            'Moddalar va energiya almashinuvi (metabolizm)',
            'Oziqlanish, nafas olish, ajratish',
            'Qo‘zg‘aluvchanlik va harakatlanish',
            'Ko‘payish, o‘sish va rivojlanish',
            'Gomeostaz — ichki muhitni bir me’yorda ushlab turish'
          ]
        },
        {
          heading: 'Tiriklikning tuzilish darajalari',
          text: 'Biologik tizimlar quyi darajadan yuqori darajaga qarab ketadi:',
          bullets: [
            'Molekula → hujayra → to‘qima → organ',
            'Organizm → populyatsiya → biogeotsenoz (ekotizim) → biosfera',
            'To‘qima — kelib chiqishi, tuzilishi va vazifasi o‘xshash hujayralar yig‘indisi',
            'Populyatsiyada dastlabki evolutsion o‘zgarishlar boshlanadi'
          ]
        },
        {
          heading: 'Organizmlarning xilma-xilligi',
          text: 'Barcha tirik mavjudotlar ikki katta guruhga bo‘linadi:',
          bullets: [
            'Prokariotlar — yadrosi to‘liq shakllanmagan (bakteriyalar, ko‘k-yashil suv o‘tlari)',
            'Eukariotlar — haqiqiy yadroga ega (o‘simlik, zamburug‘, hayvon)',
            'Viruslar hujayrasiz shakl: faqat hujayra ichida yashaydi, DNK yoki RNK saqlaydi',
            'Zamburug‘ va hayvonlar geterotrof, o‘simliklar asosan avtotrof'
          ]
        }
      ]
    },
    {
      id: 'bio1-1',
      title: 'Tiriklik belgilari va darajalar',
      subtitle: '1-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio1_1_q1', 'Jonsiz jismdan farqli ravishda tirik organizmda qanday jarayon kechadi?', 'oqsilning tiklanishi', ['qoya yemirilishi', 'metall zanglashi', 'suv muzlashi'], 'Tiriklikning asosiy omili — oqsilning tiklanishi.'),
        bio('bio1_1_q2', 'Tiriklikning eng kichik birligi nima?', 'hujayra', ['molekula', 'to‘qima', 'organ'], 'Hujayra tiriklikning barcha xossalarini o‘zida mujassamlashtirgan eng kichik birlik.'),
        bio('bio1_1_q3', 'Kelib chiqishi, tuzilishi va vazifasi o‘xshash hujayralar yig‘indisi nima deb ataladi?', 'to‘qima', ['organ', 'organizm', 'populyatsiya'], 'To‘qima — o‘xshash hujayralar yig‘indisi.'),
        bio('bio1_1_q4', 'Tuzilish darajalari qaysi qatorda to‘g‘ri ketma-ketlikda?', 'molekula → hujayra → to‘qima → organ', ['hujayra → molekula → organ → to‘qima', 'organ → to‘qima → hujayra → molekula', 'to‘qima → molekula → hujayra → organ'], 'Darajalar quyi darajadan yuqoriga qarab: molekula, hujayra, to‘qima, organ.'),
        bio('bio1_1_q5', 'Biogeotsenozning asosiy vazifasi nima?', 'energiyani to‘plash va taqsimlash', ['xromosomalarni saqlash', 'oqsil sintezini boshqarish', 'hujayrani bo‘lish'], 'Biogeotsenoz ochiq, o‘zini o‘zi boshqaradigan sistema bo‘lib, energiya to‘plash va taqsimlaydi.'),
        bio('bio1_1_q6', 'Ichki muhitni bir me’yorda ushlab turish qanday ataladi?', 'gomeostaz', ['metamorfoz', 'osmos', 'diffuziya'], 'Gomeostaz — organizm ichki muhitining doimiyligi.'),
        bio('bio1_1_q7', 'Qaysi organizmlar geterotrof usulda oziqlanadi?', 'zamburug‘lar va hayvonlar', ['yashil o‘simliklar', 'ko‘k-yashil suv o‘tlari', 'barcha bakteriyalar'], 'Zamburug‘ va hayvonlar tayyor organik modda bilan oziqlanadi.'),
        bio('bio1_1_q8', 'O‘simliklarning harakati nima uchun deyarli sezilmaydi?', 'juda sekin bo‘lgani uchun', ['umuman harakatlanmagani uchun', 'faqat kechasi harakatlangani uchun', 'suvsiz harakatlanmagani uchun'], 'O‘simliklar harakatlanadi, lekin bu juda sekin kechadi.'),
        bio('bio1_1_q9', 'Tiriklikning eng zaruriy omili bo‘lib, sayyoramizda hayotning davom etishini ta’minlaydigan xususiyat qaysi?', 'ko‘payish', ['nafas olish', 'harakatlanish', 'ajratish'], 'Ko‘payish tiriklikning eng zaruriy omili hisoblanadi.'),
        bio('bio1_1_q10', 'Irsiyat tufayli nima ta’minlanadi?', 'tur turg‘unligi', ['tur xilma-xilligi', 'hujayralar sonining ortishi', 'oqsil sintezi tezlashishi'], 'Irsiyat tur turg‘unligini ta’minlaydi.'),
        bio('bio1_1_q11', 'O‘zgaruvchanlik natijasida nima ortadi?', 'tur xilma-xilligi', ['tur turg‘unligi', 'hujayra o‘lchami', 'suv miqdori'], 'O‘zgaruvchanlik natijasida tur xilma-xilligi ortadi.'),
        bio('bio1_1_q12', 'Moddalar almashinuvi asosini qaysi ikki jarayon tashkil etadi?', 'assimilyatsiya va dissimilyatsiya', ['mitoz va meyoz', 'irsiyat va o‘zgaruvchanlik', 'fotosintez va bug‘lanish'], 'Assimilyatsiya — sintez, dissimilyatsiya — parchalanish.')
      ]
    },
    {
      id: 'bio1-2',
      title: 'Viruslar, prokariot va eukariotlar',
      subtitle: '2-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio1_2_q1', 'Viruslar qayerda ko‘payadi?', 'faqat boshqa hujayra ichida', ['tuproqda', 'suvda', 'havoda'], 'Viruslar hujayra ichi parazitlari; hujayradan tashqarida ko‘paymaydi.'),
        bio('bio1_2_q2', 'Viruslar tarkibida nuklein kislotalardan qaysi biri bo‘ladi?', 'faqat DNK yoki faqat RNK', ['ham DNK, ham RNK birga', 'umuman bo‘lmaydi', 'faqat oqsil'], 'Viruslar DNK saqlovchi yoki RNK saqlovchi guruhlarga ajratiladi.'),
        bio('bio1_2_q3', 'Tamaki mozaikasi virusi tarkibida nima bor?', 'RNK va oqsil qobiq', ['DNK va xitin', 'faqat oqsil', 'yadro va mitoxondriya'], '3-rasmda: 1 — oqsil qobig‘i, 2 — RNK.'),
        bio('bio1_2_q4', 'Prokariot hujayrada qaysi organoid bo‘lmaydi?', 'yadro', ['ribosoma', 'sitoplazmatik membrana', 'hujayra qobig‘i'], 'Prokariotlarda shakllangan yadro bo‘lmaydi, DNK halqasimon.'),
        bio('bio1_2_q5', 'Bakteriya hujayra qobig‘i asosan qanday moddadan tashkil topgan?', 'murein', ['xitin', 'sellyuloza', 'pektin'], 'Prokariot hujayra qobig‘i murein moddasidan iborat.'),
        bio('bio1_2_q6', 'Bakteriofag hujayraga nimalarni kiritadi?', 'DNK (yoki RNK) ni, kapsid tashqarida qoladi', ['butun kapsidni', 'faqat oqsilni', 'xivchinini'], 'Bakteriofag genomini ichi kovak tayoqcha orqali itarib kiritadi.'),
        bio('bio1_2_q7', 'Ko‘k-yashil suv o‘tlari qaysi guruhga kiradi?', 'prokariotlar', ['eukariotlar', 'viruslar', 'zamburug‘lar'], 'Bakteriyalar va ko‘k-yashil suv o‘tlari — prokariotlar.'),
        bio('bio1_2_q8', 'Eukariot hujayrada bo‘linish qanday yo‘l bilan boradi?', 'mitoz yo‘li bilan', ['amitoz yo‘li bilan', 'bo‘linmaydi', 'kurtaklanib'], 'Eukariotlarda hujayra markazi va mitotik ip bo‘lib, bo‘linish mitoz bilan kechadi.'),
        bio('bio1_2_q9', 'Viruslarni o‘rganuvchi fan qanday ataladi?', 'virusologiya', ['mikologiya', 'sitologiya', 'genetika'], 'Virusologiya — viruslar haqidagi fan sohasi.'),
        bio('bio1_2_q10', 'Tamaki mozaikasi kasalligi qo‘zg‘atuvchisini birinchi bo‘lib kim aniqlagan?', 'D.I. Ivanovskiy', ['F. d’Erell', 'L. Paster', 'R. Kok'], '1892-yilda rus olimi D.I. Ivanovskiy tamaki mozaikasi virusini aniqladi.'),
        bio('bio1_2_q11', 'Bakteriyalarni zararlovchi virus qanday ataladi?', 'bakteriofag', ['bakterioid', 'kapsid', 'vibrion'], '1917-yilda F. d’Erell bakteriofagni kashf etdi.'),
        bio('bio1_2_q12', 'Qaysi kasallik viruslar tomonidan qo‘zg‘atiladi?', 'gripp', ['qandli diabet', 'raxit', 'zanglash'], 'Gripp, quturish, qizilcha — virusli kasalliklar.')
      ]
    },
    {
      id: 'bio1-3',
      title: 'I bo‘lim sinovi',
      subtitle: 'Yakuniy sinov • 15 savol',
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio1_3_q1', 'O‘simliklar dunyosi qanday guruhlarga bo‘linadi?', 'tuban va yuksak o‘simliklar', ['bir hujayrali va viruslar', 'prokariot va zamburug‘lar', 'avtotrof va viruslar'], 'O‘simliklar tuban (suv o‘tlari) va yuksak (poyabargli) o‘simliklarga bo‘linadi.'),
        bio('bio1_3_q2', 'Zamburug‘ hujayrasida xitinning ahamiyati nimada?', 'hujayra qobig‘i tarkibiga kiradi', ['fotosintezni amalga oshiradi', 'qonni oqartiradi', 'kislorod ajratadi'], 'Xitin zamburug‘ hujayrasi qobig‘i tarkibida uchraydi.'),
        bio('bio1_3_q3', 'Populyatsiya darajasida qanday o‘zgarishlar boshlanadi?', 'dastlabki evolutsion o‘zgarishlar', ['hujayra bo‘linishi', 'oqsil sintezi', 'fotosintez'], 'Populyatsiya — dastlabki evolutsion o‘zgarishlar kuzatiladigan daraja.'),
        bio('bio1_3_q4', 'Biosfera nima?', 'Yerdagi hayotning barcha ko‘rinishlarini qamrab olgan tizim', ['bitta hujayra', 'bitta organ', 'bitta to‘qima'], 'Biosfera — eng yuqori darajadagi tabiiy tizim.'),
        bio('bio1_3_q5', 'Ko‘k-yashil suv o‘tlari tuproqni nima bilan boyitadi?', 'azot bilan', ['temir bilan', 'kislorod bilan', 'fosfor bilan'], 'Ular atmosferadagi erkin azotni o‘zlashtirib, tuproqni azotga boyitadi.'),
        bio('bio1_3_q6', 'Organizm nima?', 'mustaqil hayot kechiradigan mavjudot', ['faqat ko‘p hujayrali tizim', 'hujayra organoidi', 'o‘simlik navi'], 'Organizm — mustaqil hayot kechiruvchi yaxlit tizim.'),
        bio('bio1_3_q7', 'O‘lat kasalligini tarqatuvchi organizmlar qaysilar?', 'sichqon va kalamushlardagi burgalar', ['chivinlar', 'kanalar', 'suv o‘tlari'], 'O‘lat bakteriyalari kemiruvchi burgalari orqali tarqaladi.'),
        bio('bio1_3_q8', 'Eukariotlarga qaysi organizmlar kiradi?', 'o‘simliklar, zamburug‘lar, hayvonlar', ['faqat bakteriyalar', 'viruslar va faglar', 'faqat ko‘k-yashil suv o‘tlari'], 'Eukariotlar — o‘simlik, zamburug‘ va hayvonlar.'),
        bio('bio1_3_q9', 'Zamburug‘lar qanday oziqlanadi?', 'tayyor organik moddalar hisobiga', ['fotosintez natijasida', 'faqat mineral tuzlar hisobiga', 'faqat suv hisobiga'], 'Zamburug‘lar geterotrof — tayyor organik modda bilan oziqlanadi.'),
        bio('bio1_3_q10', 'Lishaynik nimalardan tashkil topgan?', 'zamburug‘ va suv o‘tining simbiozidan', ['ikki zamburug‘dan', 'virus va bakteriyadan', 'mox va ildizdan'], 'Lishaynik — zamburug‘ va suv o‘ti (yoki ko‘k-yashil suv o‘ti) simbiozi.'),
        bio('bio1_3_q11', 'Tuproqdagi o‘simlik va hayvon qoldiqlarini chirituvchi bakteriyalar qanday ataladi?', 'chirituvchi (saprotrof) bakteriyalar', ['patogen bakteriyalar', 'tugunak bakteriyalar', 'sut kislotali bakteriyalar'], 'Chirituvchi bakteriyalar qoldiqlarni mineral moddalarga aylantiradi.'),
        bio('bio1_3_q12', 'Sut kislotali bakteriyalar qayerda keng foydalaniladi?', 'sut mahsulotlarini tayyorlashda', ['neftni qayta ishlashda', 'qog‘oz oqartirishda', 'metall eritishda'], 'Sut kislotali bakteriyalar qatiq, tvorog kabi mahsulotlarni tayyorlaydi.'),
        bio('bio1_3_q13', 'Tuban o‘simliklarga qaysi organizmlar kiradi?', 'suv o‘tlari', ['moxlar', 'qirqquloqlar', 'gulli o‘simliklar'], 'Tuban o‘simliklar — suv o‘tlari, yuksak o‘simliklar — poyabargli o‘simliklar.'),
        bio('bio1_3_q14', 'Viruslar hujayradan tashqarida qanday holatda bo‘ladi?', 'kristall (faolsiz) holatda', ['faol harakatda', 'bo‘linish holatida', 'kurtaklanish holatida'], 'Hujayradan tashqarida virus faol emas, kristall holatda saqlanadi.'),
        bio('bio1_3_q15', 'Kasallik qo‘zg‘atuvchi bakteriyalar qanday ataladi?', 'patogen bakteriyalar', ['saprotrof bakteriyalar', 'tugunak bakteriyalar', 'sut kislotali bakteriyalar'], 'Patogen bakteriyalar odam, hayvon va o‘simlikda kasallik qo‘zg‘atadi.')
      ]
    }
  ]
};

const bioUnit2 = {
  id: 'bio2',
  unitLabel: 'II bo‘lim',
  emoji: '🔬',
  title: 'Hujayra haqidagi ta’limot',
  titleUz: 'Sitologiya, hujayra tuzilishi va organoidlar',
  desc: '9–18-§: hujayra nazariyasi, prokariot va eukariot hujayra, organoidlar, yadro, o‘simlik hujayrasi (Kitob 33–52-betlar)',
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0c8ecb]',
  lessons: [
    {
      id: 'bio2-t',
      title: 'Tushuntirish: Hujayra va uning organoidlari',
      subtitle: 'Nazariya • avval o‘qing',
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: 'Hujayra nazariyasi',
          text: '1665-yilda ingliz olimi Robert Guk daraxt po‘stlog‘i kesmasida katakchalarni ko‘rdi va ularni «sellula» deb atadi. XIX asrda M. Shleyden va T. Shvann hujayra nazariyasini asosladilar.',
          bullets: [
            'Barcha tirik organizmlar hujayralardan tashkil topgan',
            'Yangi hujayralar faqat mavjud hujayralarning bo‘linishidan hosil bo‘ladi',
            'Organizmlarning hujayraviy tuzilishi ularning kelib chiqishi bir ekanini ko‘rsatadi'
          ]
        },
        {
          heading: 'Prokariot va eukariot hujayra',
          text: 'Hujayra tuzilishiga ko‘ra organizmlar ikki guruhga bo‘linadi:',
          bullets: [
            'Prokariot: yadro yo‘q, DNK halqasimon, mitoxondriya va plastida yo‘q, qobiq — murein',
            'Eukariot: haqiqiy yadro, xromosomalar, mitoxondriya va plastidalar bor',
            'Sitoplazmatik membrana tanlab o‘tkazadi — yarim o‘tkazuvchanlik',
            'Pinotsitoz — suyuqlik, fagotsitoz — qattiq zarrachalar yutilishi'
          ]
        },
        {
          heading: 'Asosiy organoidlar va vazifalari',
          text: 'Har bir organoidning vazifasini bilib oling — testda ko‘p so‘raladi:',
          bullets: [
            'Endoplazmatik to‘r — moddalarni tashish kanallari',
            'Ribosoma — oqsil sintezi',
            'Golji majmuasi — moddalarni to‘plash va tashish',
            'Lizosoma — hazm qiluvchi fermentlar, parchalash',
            'Mitoxondriya — ATF sintezi, kristalar, o‘z DNKsi bor',
            'Hujayra markazi (sentriola) — bo‘linishda iplarni hosil qiladi'
          ]
        },
        {
          heading: 'Yadro va o‘simlik hujayrasi',
          text: 'Yadro DNKni saqlaydi va moddalar almashinuvini idora qiladi. Yadroda xromatin (DNK + oqsil) va yadrocha bo‘ladi.',
          bullets: [
            'Diploid to‘plam — 2n (odamda 46 ta), gaploid — n (gametalarda 23 ta)',
            'Gomologik xromosomalar — shakl, o‘lcham va iplari bir xil juft xromosomalar',
            'O‘simlik hujayrasi: qalin qobiq, plastidalar, yaxshi rivojlangan vakuola',
            'Vakuola shirasi turgor holatini ta’minlaydi'
          ]
        }
      ]
    },
    {
      id: 'bio2-1',
      title: 'Hujayra nazariyasi va tuzilishi',
      subtitle: '1-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio2_1_q1', 'Hujayrani birinchi bo‘lib kim kuzatgan va uni «sellula» deb atagan?', 'Robert Guk', ['Anton van Levenguk', 'M. Shleyden', 'T. Shvann'], '1665-yilda R. Guk po‘kak to‘qimasi kesmasida katakchalarni ko‘rdi.'),
        bio('bio2_1_q2', 'Hujayra nazariyasini kimlar asoslagan?', 'M. Shleyden va T. Shvann', ['J. Uotson va F. Krik', 'G. Mendel va T. Morgan', 'N. Vavilov va I. Michurin'], 'XIX asrda Shleyden va Shvann hujayra nazariyasini asoslagan.'),
        bio('bio2_1_q3', 'Yangi hujayralar qanday hosil bo‘ladi?', 'mavjud hujayralarning bo‘linishi natijasida', ['suvdan o‘z-o‘zidan', 'oqsil yig‘ilishidan', 'viruslardan'], 'Hujayra nazariyasining ikkinchi qoidasi shu.'),
        bio('bio2_1_q4', 'Prokariot hujayrada irsiy axborot qayerda joylashgan?', 'halqasimon DNK nukleotidida', ['yadrocha ichida', 'mitoxondriyada', 'xloroplastda'], 'Prokariotlarda DNK halqasimon shaklda bo‘ladi.'),
        bio('bio2_1_q5', 'Mikroskopning ko‘rish kuchi chegarasi qanday aniqlanadi?', 'yorug‘lik to‘lqin uzunligining yarmiga teng', ['ob’yekt kattaligiga teng', 'ikki hujayra orasidagi masofaga teng', 'mikroskop og‘irligiga bog‘liq'], 'Nazariyaga ko‘ra chegara yorug‘lik to‘lqin uzunligining yarmi — 200–300 mµ.'),
        bio('bio2_1_q6', 'Sitoplazmatik membrananing tanlab o‘tkazish xususiyati nima deb ataladi?', 'yarim o‘tkazuvchanlik', ['fagotsitoz', 'gomeostaz', 'diffuziya'], 'Membrana ayrim moddalarni o‘tkazadi, ayrimlarini o‘tkazmaydi — yarim o‘tkazuvchanlik.'),
        bio('bio2_1_q7', 'Suyuq moddalarning hujayra ichiga yutilishi qanday ataladi?', 'pinotsitoz', ['fagotsitoz', 'translyatsiya', 'transkripsiya'], 'Pinotsitoz — suyuqlik, fagotsitoz — qattiq zarrachalar yutilishi.'),
        bio('bio2_1_q8', 'Eukariot hujayrasining o‘lchami va shakli nimaga bog‘liq?', 'bajaradigan vazifasiga', ['yadro soniga', 'qobiq rangiga', 'yoshiga'], 'Hujayralar vazifasiga qarab yumaloq, yulduzsimon, o‘simtasimon shakl oladi.'),
        bio('bio2_1_q9', 'Tirik hujayrani birinchi bo‘lib o‘z mikroskopida kuzatgan olim kim?', 'A. van Levenguk', ['R. Guk', 'M. Shleyden', 'R. Virxov'], 'Levenguk yasagan mikroskopda tirik hujayralarni ko‘rgan.'),
        bio('bio2_1_q10', 'Hujayra nazariyasini «har bir hujayra — hujayradan» qoidasi bilan kim to‘ldirgan?', 'R. Virxov', ['R. Guk', 'A. van Levenguk', 'G. Mendel'], 'R. Virxov hujayra nazariyasiga bu qoidani qo‘shgan.'),
        bio('bio2_1_q11', 'Fagotsitoz deb nimaga aytiladi?', 'qattiq zarrachalarning hujayra ichiga yutilishi', ['suyuqlikning yutilishi', 'hujayraning bo‘linishi', 'oqsil sintezi'], 'Fagotsitoz — qattiq zarrachalar, pinotsitoz — suyuqlik yutilishi.'),
        bio('bio2_1_q12', 'Sitoplazmatik membrana asosan nimalardan tuzilgan?', 'oqsillar va lipidlardan', ['uglevod va tuzdan', 'DNK va RNKdan', 'xitin va mureindan'], 'Membrana asosini oqsil va lipid molekulalari tashkil qiladi.')
      ]
    },
    {
      id: 'bio2-2',
      title: 'Organoidlar va yadro',
      subtitle: '2-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio2_2_q1', 'Oqsil sintezi qaysi organoidda kechadi?', 'ribosomada', ['mitoxondriyada', 'lizosomada', 'Golji majmuasida'], 'Ribosoma — oqsil sintez qiluvchi organoid.'),
        bio('bio2_2_q2', 'Mitoxondriyaning asosiy vazifasi nima?', 'ATF sintezi', ['oqsil sintezi', 'moddalarni tashish', 'hujayrani bo‘lish'], 'Mitoxondriya energiyaning universal manbai ATFni sintez qiladi.'),
        bio('bio2_2_q3', 'Mitoxondriya ichki membranasining burmalari nima deb ataladi?', 'kristalar', ['sisternalar', 'tillalar', 'granalar'], 'Ichki membrana burmalari — kristalar, ularda fermentlar ko‘p.'),
        bio('bio2_2_q4', 'Lizosomaning vazifasi nima?', 'moddalarni parchalash (hazm qilish)', ['oqsil sintez qilish', 'ATF sintez qilish', 'yadroni himoya qilish'], 'Lizosomada hazm qiluvchi fermentlar bo‘ladi.'),
        bio('bio2_2_q5', 'Yadro qanday ikkita asosiy vazifani bajaradi?', 'genetik axborotni saqlaydi va moddalar almashinuvini idora qiladi', ['oqsilni hazm qiladi va ajratadi', 'kislorod ajratadi va suvni parchalaydi', 'hujayrani bo‘ladi va oziqlantiradi'], 'Yadro DNKni saqlaydi, ko‘paytiradi va metabolizmni boshqaradi.'),
        bio('bio2_2_q6', 'Diploid to‘plam qanday belgilanadi?', '2n', ['n', '3n', '4n'], 'Diploid — 2n, gaploid — n.'),
        bio('bio2_2_q7', 'Odamning somatik hujayrasida nechta xromosoma bor?', '46', ['23', '48', '104'], 'Odamda diploid to‘plam 46 ta, gametalarda 23 ta.'),
        bio('bio2_2_q8', 'Xromatin nimalardan iborat?', 'DNK va oqsildan', ['RNK va lipidlardan', 'uglevod va tuzdan', 'suv va fermentdan'], 'Xromatin — DNK va oqsil birikmasi, xromosomaning yoyilgan qismi.'),
        bio('bio2_2_q9', 'Donador endoplazmatik to‘rda nima joylashgan?', 'ribosomalar', ['lizosomalar', 'kristalar', 'yadrochalar'], 'Donador EPS yuzasida ribosoma donachalari bo‘ladi.'),
        bio('bio2_2_q10', 'Hujayra markazi bo‘linish vaqtida nima hosil qiladi?', 'bo‘linish iplarini', ['yadro po‘stini', 'vakuola shirasini', 'oqsil qobig‘ini'], 'Sentriolalar bo‘linish ipini hosil qilib, xromosomalarni qutblarga tortadi.'),
        bio('bio2_2_q11', 'O‘simlik hujayrasida qaysi organoid yaxshi rivojlangan?', 'vakuola', ['sentriola', 'hujayra markazi', 'lizosoma'], 'O‘simlik hujayrasida katta vakuola va plastidalar yaxshi rivojlangan.'),
        bio('bio2_2_q12', 'Xloroplastda qanday pigment bo‘ladi?', 'xlorofill', ['gemoglobin', 'melanin', 'xitin'], 'Xlorofill yorug‘likni yutib, fotosintezni ta’minlaydi.')
      ]
    },
    {
      id: 'bio2-3',
      title: 'II bo‘lim sinovi',
      subtitle: 'Yakuniy sinov • 15 savol',
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio2_3_q1', 'O‘simlik hujayrasining hayvon hujayrasidan asosiy farqi nimada?', 'plastidalar va qalin qobiq bor', ['yadro umuman yo‘q', 'ribosoma yo‘q', 'membrana yo‘q'], 'O‘simlik hujayrasida plastidalar, qalin qobiq va katta vakuola bor.'),
        bio('bio2_3_q2', 'Xloroplastda qanday jarayon kechadi?', 'fotosintez', ['oqsil hazmi', 'ATF parchalanishi', 'DNK replikatsiyasi'], 'Plastidalarda yorug‘lik energiyasi hisobiga organik modda hosil bo‘ladi.'),
        bio('bio2_3_q3', 'Vakuola shirasi nima hosil qiladi?', 'osmotik bosim va turgor holat', ['genetik kod', 'oqsil qobiq', 'kristalar'], 'Vakuola shirasi osmotik bosim hosil qilib, hujayrani tarang (turgor) holatda tutadi.'),
        bio('bio2_3_q4', 'Gomologik xromosomalar deb qanday xromosomalarga aytiladi?', 'shakl, o‘lcham va iplari bir xil juft xromosomalar', ['turli shakldagi xromosomalar', 'faqat jinsiy xromosomalar', 'faqat bitta xromosoma'], 'Bir xil shakl, o‘lcham va ipli xromosomalar jufti — gomologik.'),
        bio('bio2_3_q5', 'Gametaning xromosoma to‘plami qanday bo‘ladi?', 'gaploid (n)', ['diploid (2n)', 'triploid (3n)', 'tetraploid (4n)'], 'Jinsiy hujayraga juftdan faqat bittasi o‘tadi — gaploid to‘plam.'),
        bio('bio2_3_q6', 'Simbioz gipotezasiga ko‘ra mitoxondriya qaysi hujayradan kelib chiqqan?', 'aerob prokariotdan', ['yadrodan', 'Golji majmuasidan', 'virusdan'], 'Mitoxondriya va xloroplast mustaqil kelib chiqqan prokariotlar deb taxmin qilinadi.'),
        bio('bio2_3_q7', 'Endoplazmatik to‘rning vazifasi nima?', 'moddalarni tashish', ['ATF sintezi', 'genetik axborotni saqlash', 'oqsilni hazm qilish'], 'EPS membranali kanallar bo‘lib, moddalarni tashiydi.'),
        bio('bio2_3_q8', 'Golji majmuasi nima qiladi?', 'moddalarni to‘playdi va tashiydi', ['hujayrani bo‘ladi', 'kislorod ajratadi', 'xromosomalarni saqlaydi'], 'EPSda hosil bo‘lgan moddalar Golji majmuasiga tashiladi va qayta ishlanadi.'),
        bio('bio2_3_q9', 'Lizosomalar qaysi organoiddan hosil bo‘ladi?', 'Golji majmuasidan', ['mitoxondriyadan', 'yadrodan', 'ribosomadan'], 'Lizosomalar Golji majmuasining bo‘rtib ajralishidan hosil bo‘ladi.'),
        bio('bio2_3_q10', 'Plastidalarning uch turi qaysilar?', 'xloroplast, xromoplast, leykoplast', ['ribosoma, lizosoma, vakuola', 'mitoxondriya, yadro, sentriola', 'EPS, Golji, yadrocha'], 'Plastidalar rangi va vazifasiga ko‘ra uch turga bo‘linadi.'),
        bio('bio2_3_q11', 'Yadro po‘sti necha qavat membranadan iborat?', '2 ta', ['1 ta', '3 ta', '4 ta'], 'Yadro po‘sti ikki qavat membrana; unda teshiklar bor.'),
        bio('bio2_3_q12', 'Yadrocha nima ishlab chiqaradi?', 'ribosoma RNK va ribosoma donachalarini', ['DNK nusxasini', 'ATF molekulalarini', 'hazm fermentlarini'], 'Yadrocha ribosoma RNK sintez qiladi.'),
        bio('bio2_3_q13', 'Mitoxondriya va xloroplastning o‘z DNKsi bo‘lishi nimani ko‘rsatadi?', 'ular mustaqil prokariotlardan kelib chiqqan', ['ular virusdan hosil bo‘lgan', 'ular yadroga bog‘liq emas', 'ular bo‘linmaydi'], 'Simbioz gipotezasiga ko‘ra ular avval mustaqil prokariot bo‘lgan.'),
        bio('bio2_3_q14', 'Hujayra organoidlari ichida eng kichigi qaysi?', 'ribosoma', ['mitoxondriya', 'yadro', 'lizosoma'], 'Ribosoma eng kichik, lekin juda ko‘p bo‘ladigan organoid.'),
        bio('bio2_3_q15', 'Eritilgan moddalar hujayrada qayerda to‘planadi va saqlanadi?', 'vakuolada', ['yadroda', 'ribosomada', 'mitoxondriyada'], 'Vakuola shirasi moddalarni to‘playdi va turgor holatini beradi.')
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
  unitLabel: 'III bo‘lim',
  emoji: '⚗️',
  title: 'Hayotiy jarayonlarning kimyoviy asoslari',
  titleUz: 'Hujayra tarkibi, oqsil, ATF va fotosintez',
  desc: '19–34-§: elementar tarkib, biomolekulalar, nuklein kislotalar, moddalar va energiya almashinuvi, fotosintez (Kitob 53–76-betlar)',
  color: 'purple',
  bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#a559d9]',
  lessons: [
    {
      id: 'bio3-t',
      title: 'Tushuntirish: Hujayraning kimyoviy tarkibi va almashinuv',
      subtitle: 'Nazariya • avval o‘qing',
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: 'Kimyoviy tarkib',
          text: 'Hujayra tarkibida 80 dan ortiq element uchraydi. Ularning 98% ini to‘rtta element tashkil qiladi:',
          bullets: [
            'Organogenlar: C, O, H, N',
            'Kam miqdorda: K, Na, Ca, Mg, Fe, Cl',
            'Suv — o‘simlik hujayrasida 90% dan ko‘p, ko‘p hujayrali organizmda o‘rtacha 80%',
            'Suv gidrolizda qatnashadi, katta issiqlik sig‘imiga ega'
          ]
        },
        {
          heading: 'Organik moddalar',
          text: 'Hujayraning 20–30% ini organik birikmalar (biomolekulalar) tashkil qiladi. Kichik molekulalar — monomerlar, ulardan hosil bo‘lgan katta molekulalar — polimerlar.',
          bullets: [
            'Oqsillar: aminokislotalardan (20 xil) tuzilgan, fermentlar oqsil tabiatiga ega',
            'Uglevodlar: Cn(H2O)m, asosiy energiya manbai — 1 g da 17,6 kJ',
            'Lipidlar: energiya zaxirasi, fosfolipidlar membrana tarkibida',
            'Nuklein kislotalar: DNK (A, T, G, C) va RNK (A, U, G, C)'
          ]
        },
        {
          heading: 'Plastik va energiya almashinuvi',
          text: 'Metabolizm ikki tomonga bo‘linadi:',
          bullets: [
            'Assimilatsiya (plastik almashinuv) — oddiy moddalardan murakkab modda sintezi',
            'Dissimilatsiya (energiya almashinuvi) — murakkab moddalar parchalanishi, energiya ajralishi',
            'Genetik kod — 20 aminokislotaning 4 nukleotid bilan ifodalanishi; har bir aminokislota 3 nukleotid (triplet) bilan kodlanadi',
            'ATF — energiyaning universal manbai'
          ]
        },
        {
          heading: 'Fotosintez va xemosintez',
          text: 'Fotosintez xloroplastlarda kechadi, quyosh energiyasi organik modda (glukoza) bog‘laridagi energiyaga aylanadi.',
          bullets: [
            'Atmosferaga chiqadigan kislorod manbai — suvning fotolizi',
            'Xlorofill pigmenti yorug‘likni yutadi',
            'Xemosintez — xlorofillsiz bakteriyalar kimyoviy reaksiyalar energiyasidan foydalanadi',
            'Avtotroflar: fototroflar (yorug‘lik) va xemotroflar (kimyoviy energiya)'
          ]
        }
      ]
    },
    {
      id: 'bio3-1',
      title: 'Elementlar, suv va biomolekulalar',
      subtitle: '1-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio3_1_q1', 'Hujayra massasining asosiy qismini qaysi elementlar tashkil qiladi?', 'C, O, H, N', ['Fe, Cu, Zn, I', 'Na, K, Cl, Ca', 'Al, Si, Pb, Hg'], 'Organogenlar — uglerod, kislorod, vodorod, azot.'),
        bio('bio3_1_q2', 'O‘simlik hujayrasida suv miqdori qancha?', '90% dan ko‘proq', ['10% atrofida', '50% atrofida', '30% atrofida'], 'O‘simlik hujayrasida suv 90% dan ko‘p, tish emalida 10% ga yaqin.'),
        bio('bio3_1_q3', 'Suv qaysi reaksiyada bevosita qatnashadi?', 'gidroliz', ['kondensatsiya', 'polimerlanish', 'translyatsiya'], 'Katalizatorlar ta’sirida suv gidroliz reaksiyalarini amalga oshiradi.'),
        bio('bio3_1_q4', 'Monomer nima?', 'kichik molekulali oddiy organik molekula', ['juda katta polimer', 'anorganik tuz', 'ferment'], 'Monomerlar qo‘shilib polimer (makromolekula) hosil qiladi.'),
        bio('bio3_1_q5', 'Hujayrada qaysi organik modda miqdor va ahamiyati bo‘yicha birinchi o‘rinda turadi?', 'oqsillar', ['uglevodlar', 'lipidlar', 'nuklein kislotalar'], 'Oqsillar hujayradagi organik moddalar ichida birinchi o‘rinda.'),
        bio('bio3_1_q6', 'Oqsilning monomeri nima?', 'aminokislota', ['nukleotid', 'glukoza', 'glitserin'], 'Oqsillar aminokislotalardan tuziladi, ular 20 xil bo‘ladi.'),
        bio('bio3_1_q7', 'Fermentlar qanday tabiatga ega?', 'oqsil', ['lipid', 'uglevod', 'mineral tuz'], 'Barcha biologik katalizatorlar asosan oqsil tabiatiga ega.'),
        bio('bio3_1_q8', '1 g uglevod parchalanganda qancha energiya ajraladi?', '17,6 kJ', ['2,8 kJ', '38,9 kJ', '100 kJ'], 'Kitobda: 1 g uglevod parchalanganda 17,6 kJ energiya ajraladi.'),
        bio('bio3_1_q9', 'Hujayra tarkibida necha xil kimyoviy element uchraydi?', '80 dan ortiq', ['20 ta', '40 ta', '120 ta'], 'Hujayrada 80 dan ortiq element uchraydi, 98% ini 4 ta organogen tashkil qiladi.'),
        bio('bio3_1_q10', 'Lipidlarning monomeri nima?', 'glitserin va yog‘ kislotalari', ['aminokislota', 'nukleotid', 'glukoza'], 'Lipidlar glitserin va yog‘ kislotalaridan hosil bo‘ladi.'),
        bio('bio3_1_q11', 'Uglevodlarning umumiy formulasi qanday?', 'Cn(H2O)m', ['CnH2n', 'CnNmOm', 'C2H5OH'], 'Uglevodlar Cn(H2O)m umumiy formula bilan ifodalanadi.'),
        bio('bio3_1_q12', 'Tish emalida suv miqdori qancha?', '10% ga yaqin', ['90% dan ko‘p', '50% atrofida', '30% atrofida'], 'Tish emalida suv 10% ga yaqin, o‘simlik hujayrasida 90% dan ko‘p.')
      ]
    },
    {
      id: 'bio3-2',
      title: 'Nuklein kislotalar va almashinuv',
      subtitle: '2-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio3_2_q1', 'DNKning tuzilishini kim kashf etgan?', 'J. Uotson va F. Krik', ['G. Mendel va T. Morgan', 'R. Guk va M. Shleyden', 'N. Vavilov va I. Michurin'], 'DNK qo‘sh spirali 1953-yilda Uotson va Krik tomonidan aniqlangan.'),
        bio('bio3_2_q2', 'RNK tarkibida DNKdan farqli qaysi azot asosi bor?', 'uratsil', ['timin', 'adenin', 'guanin'], 'RNKda timin o‘rniga uratsil (U) bo‘ladi.'),
        bio('bio3_2_q3', 'Genetik kod nechta nukleotiddan iborat?', '3 ta (triplet)', ['1 ta', '2 ta', '4 ta'], 'Har bir aminokislota 3 ta nukleotid — triplet bilan kodlanadi.'),
        bio('bio3_2_q4', 'Genetik kod nechta aminokislotani ifodalaydi?', '20 ta', ['4 ta', '64 ta', '8 ta'], '20 xil aminokislota 4 xil nukleotid yordamida kodlanadi.'),
        bio('bio3_2_q5', 'Oqsil biosintezi qaysi organoidda amalga oshiriladi?', 'ribosomada', ['mitoxondriyada', 'yadrochada', 'vakuolada'], 'Translyatsiya ribosomada kechadi.'),
        bio('bio3_2_q6', 'Assimilatsiya nima?', 'oddiy moddalardan murakkab moddalar sintezi', ['murakkab moddalarning parchalanishi', 'suvning fotolizi', 'hujayra bo‘linishi'], 'Assimilatsiya — plastik almashinuv, biosintez.'),
        bio('bio3_2_q7', 'Energiyaning universal manbai nima?', 'ATF', ['DNK', 'glukoza', 'kraxmal'], 'ATF mitoxondriyada sintezlanadi va energiya beradi.'),
        bio('bio3_2_q8', 'Bir molekula glukozadagi potensial energiya qancha?', '2800 kJ', ['17,6 kJ', '600 kJ', '38 kJ'], '180 g glukozadagi bog‘lar energiyasi 2800 kJ ga teng.'),
        bio('bio3_2_q9', 'DNKda timin qaysi azot asosi bilan juftlashadi?', 'adenin', ['guanin', 'sitozin', 'uratsil'], 'Komplementarlik qoidasi: A—T, G—C.'),
        bio('bio3_2_q10', 'Transkripsiya deb nimaga aytiladi?', 'yadrodagi DNKdan RNK nusxasining sintezlanishi', ['RNKdan oqsil sintezlanishi', 'DNKning ikki barobar ko‘payishi', 'ATF sintezlanishi'], 'Transkripsiyada DNK matritsasidan axborot RNK sintezlanadi.'),
        bio('bio3_2_q11', '1 g lipid parchalanganda qancha energiya ajraladi?', '38,9 kJ', ['17,6 kJ', '2,8 kJ', '2800 kJ'], 'Lipidlar energiyasi uglevodlardan ikki barobar ko‘p — 38,9 kJ/g.'),
        bio('bio3_2_q12', 'Nuklein kislotalarning monomeri nima?', 'nukleotid', ['aminokislota', 'glukoza', 'glitserin'], 'DNK va RNK nukleotidlardan tuzilgan polimerlardir.')
      ]
    },
    {
      id: 'bio3-3',
      title: 'III bo‘lim sinovi',
      subtitle: 'Yakuniy sinov • 15 savol',
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio3_3_q1', 'Fotosintez qayerda kechadi?', 'xloroplastlarda', ['mitoxondriyada', 'ribosomada', 'yadroda'], 'Fotosintez xloroplastlarda, xlorofill ishtirokida kechadi.'),
        bio('bio3_3_q2', 'Fotosintezda atmosferaga chiqadigan kislorod manbai nima?', 'suv', ['karbonat angidrid', 'glukoza', 'ATF'], 'Suvning fotolizi natijasida molekular kislorod hosil bo‘ladi.'),
        bio('bio3_3_q3', 'Xemosintez qanday organizmlarda uchraydi?', 'xlorofillsiz bakteriyalarda', ['yashil o‘simliklarda', 'hayvonlarda', 'zamburug‘larda'], 'Xemosintez — xlorofill pigmenti bo‘lmagan ayrim bakteriyalarda.'),
        bio('bio3_3_q4', 'Energiya almashinuvi necha bosqichga bo‘linadi?', '3 ta', ['2 ta', '4 ta', '5 ta'], 'Tayyorgarlik, kislorodsiz (to‘liqsiz) va kislorodli bosqich.'),
        bio('bio3_3_q5', 'Achish jarayoni qaysi bosqichga kiradi?', 'kislorodsiz (to‘liqsiz) parchalanish', ['tayyorgarlik bosqichi', 'kislorodli bosqich', 'fotosintez'], 'Ikkinchi bosqich — to‘liqsiz yoki kislorodsiz parchalanish (achish).'),
        bio('bio3_3_q6', 'Fototroflar qanday energiya manbaidan foydalanadi?', 'quyosh energiyasidan', ['kimyoviy reaksiyalar energiyasidan', 'ATFdan', 'issiqlikdan'], 'Fototroflar — quyosh, xemotroflar — kimyoviy reaksiya energiyasi.'),
        bio('bio3_3_q7', 'Tolasimon oqsillarga misol keltiring.', 'jun, soch, mushak va ipak oqsillari', ['gemoglobin va fermentlar', 'kraxmal va glikogen', 'DNK va RNK'], 'Tolasimon oqsillar — jun, soch, mushak, ipak qurti ipagi.'),
        bio('bio3_3_q8', 'Fosfolipidlar qayerda muhim?', 'hujayra membranalari tarkibida', ['xromosoma tarkibida', 'hujayra shirasida', 'yadrochada'], 'Fosfolipidlar membranalar hosil bo‘lishida qatnashadi.'),
        bio('bio3_3_q9', 'Xlorofill qaysi organoidda joylashgan?', 'xloroplastda', ['mitoxondriyada', 'ribosomada', 'vakuolada'], 'Xlorofill xloroplast granalarida bo‘ladi.'),
        bio('bio3_3_q10', 'Energiya almashinuvining tayyorgarlik bosqichida nima bo‘ladi?', 'murakkab moddalar oddiy moddalarga parchalanadi', ['glyukoza to‘liq oksidlanadi', 'ATF sintezlanadi', 'oqsil sintezlanadi'], 'Tayyorgarlik bosqichida ozuqa moddalari oddiy moddalarga parchalanadi.'),
        bio('bio3_3_q11', 'Kislorodsiz (to‘liqsiz) parchalanishda glyukozadan nima hosil bo‘ladi?', 'sut kislotasi yoki spirt', ['karbonat angidrid va suv', 'aminokislotalar', 'nukleotidlar'], 'Achishda glyukoza sut kislotasi yoki spirtga parchalanadi.'),
        bio('bio3_3_q12', 'Oqsilning birlamchi tuzilishi nima?', 'aminokislotalarning ketma-ketligi', ['spiral shakli', 'globula shakli', 'bir necha oqsil birikmasi'], 'Birlamchi tuzilish — aminokislotalar tartibi.'),
        bio('bio3_3_q13', 'Denaturatsiya nima?', 'oqsilning tabiiy tuzilishini yo‘qotishi', ['oqsil sintezi', 'ferment faollashuvi', 'hujayra bo‘linishi'], 'Qizdirish yoki kislota ta’sirida oqsil tuzilishi buziladi.'),
        bio('bio3_3_q14', 'Fermentlar reaksiya tezligini qanday o‘zgartiradi?', 'bir necha marta tezlashtiradi', ['o‘zgartirmaydi', 'sekinlashtiradi', 'to‘xtatadi'], 'Fermentlar biologik katalizator, reaksiyani tezlashtiradi.'),
        bio('bio3_3_q15', 'ATF qanday bog‘lar hisobiga energiya beradi?', 'fosfat bog‘lari hisobiga', ['vodorod bog‘lari hisobiga', 'peptid bog‘lari hisobiga', 'ion bog‘lari hisobiga'], 'ATFda fosfat bog‘lar uzilganda energiya ajraladi.')
      ]
    }
  ]
};

const bioUnit4 = {
  id: 'bio4',
  unitLabel: 'IV bo‘lim',
  emoji: '🧬',
  title: 'Ko‘payish va individual rivojlanish',
  titleUz: 'Mitoz, meyoz, urug‘lanish va ontogenez',
  desc: '35–42-§: hujayra sikli, mitoz, ko‘payish xillari, jinsiy hujayralar, meyoz, embrional va postembrional rivojlanish (Kitob 77–102-betlar)',
  color: 'yellow',
  bannerBg: 'bg-gradient-to-r from-[#ffc800] to-[#e6a800]',
  lessons: [
    {
      id: 'bio4-t',
      title: 'Tushuntirish: Mitoz, meyoz va rivojlanish',
      subtitle: 'Nazariya • avval o‘qing',
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: 'Hujayra sikli va mitoz',
          text: 'Hujayra sikli interfaza va bo‘linishdan iborat. Interfaza bosqichlari: G1 (oqsill va RNK sintezi), S (DNK reduplikatsiyasi), G2.',
          bullets: [
            'Mitoz bosqichlari: profaza → metafaza → anafaza → telofaza',
            'Metafazada xromosomalar ekvator tekisligida bir tekis joylashadi',
            'Anafazada xromatidlar qutblarga tomon harakatlanadi',
            'Mitoz natijasida 2 ta bir xil (diploid) hujayra hosil bo‘ladi'
          ]
        },
        {
          heading: 'Ko‘payish xillari',
          text: 'Jinssiz ko‘payishda bitta yoki bir nechta somatik hujayradan yangi organizm rivojlanadi, genotip bir xil bo‘ladi.',
          bullets: [
            'Bo‘linish: amyoba, evglena, infuzoriya',
            'Kurtaklanish: achitqi zamburug‘i, gidra',
            'Bo‘laklarga bo‘linish: oq planariya',
            'Vegetativ ko‘payish: qulupnay (ormaluvchi poya), kartoshka (tugunak), piyoz (piyozbosh)'
          ]
        },
        {
          heading: 'Jinsiy ko‘payish va meyoz',
          text: 'Meyoz — kamayish bo‘linishi: bitta diploid hujayradan 4 ta gaploid hujayra hosil bo‘ladi, ikkita bo‘linishdan iborat.',
          bullets: [
            'Meyozning I bo‘linishida gomologik xromosomalar juftlashadi (konyugatsiya)',
            'Krossingover — gomologik xromosomalar qismlarining almashinuvi',
            'Urug‘lanishda diploid to‘plam qayta tiklanadi, zigota hosil bo‘ladi',
            'Gulli o‘simliklarda qo‘sh urug‘lanish (S.G. Navashin kashf etgan)'
          ]
        },
        {
          heading: 'Ontogenez',
          text: 'Ontogenez — organizmning individual rivojlanishi. Embrional davr: maydalanish → blastula → gastrula → organogenez.',
          bullets: [
            'Murtak varaqlari: ektoderma, entoderma, mezoderma',
            'Postembrional rivojlanish: to‘g‘ri yoki noto‘g‘ri (metamorfoz)',
            'Metamorfoz — baqa, kapalak, assidiya',
            'Biogenetik qonun: ontogenez filogenezning qisqa takrori'
          ]
        }
      ]
    },
    {
      id: 'bio4-1',
      title: 'Mitoz va ko‘payish xillari',
      subtitle: '1-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio4_1_q1', 'Mitoz bosqichlari qaysi qatorda to‘g‘ri?', 'profaza → metafaza → anafaza → telofaza', ['anafaza → profaza → telofaza → metafaza', 'metafaza → telofaza → profaza → anafaza', 'telofaza → anafaza → metafaza → profaza'], 'Mitoz shu to‘rt bosqichda kechadi.'),
        bio('bio4_1_q2', 'DNK reduplikatsiyasi interfazaning qaysi bosqichida bo‘ladi?', 'S bosqichida', ['G1 bosqichida', 'G2 bosqichida', 'telofazada'], 'G1 — oqsil sintezi, S — DNK sintezi (reduplikatsiya).'),
        bio('bio4_1_q3', 'Mitoz natijasida nechta hujayra hosil bo‘ladi?', '2 ta bir xil hujayra', ['4 ta gaploid hujayra', '1 ta hujayra', '8 ta hujayra'], 'Mitoz — diploid to‘plamni saqlagan holda 2 ta hujayra beradi.'),
        bio('bio4_1_q4', 'Achitqi zamburug‘i qanday ko‘payadi?', 'kurtaklanib', ['bo‘linib', 'vegetativ', 'urug‘lanib'], 'Achitqi kurtaklanib ko‘payadi.'),
        bio('bio4_1_q5', 'Kartoshka qaysi organ bilan vegetativ ko‘payadi?', 'tugunak bilan', ['piyozbosh bilan', 'ildizpoya bilan', 'urug‘ bilan'], 'Kartoshka tugunaklari orqali ko‘payadi.'),
        bio('bio4_1_q6', 'Jinssiz ko‘payishda genotip qanday bo‘ladi?', 'bir xil (ona organizmga o‘xshash)', ['har doim har xil', 'gaploid', 'mutatsiyaga uchragan'], 'Jinssiz ko‘payishda avlod genotipi bir xil bo‘ladi.'),
        bio('bio4_1_q7', 'Amyoba qanday ko‘payadi?', 'teng ikkiga bo‘linish bilan', ['kurtaklanib', 'urug‘lanib', 'vegetativ'], 'Bir hujayrali sodda hayvonlar teng ikkiga bo‘linadi.'),
        bio('bio4_1_q8', 'Mitozning biologik ahamiyati nimada?', 'tanadagi hujayralar sonini tiklab, bir xil irsiyatni saqlaydi', ['gaploid hujayralar hosil qiladi', 'genlarni qayta taqsimlaydi', 'mutatsiya keltiradi'], 'Mitoz o‘sish, tiklanish va irsiyat doimiyligini ta’minlaydi.'),
        bio('bio4_1_q9', 'Interfazaning G2 bosqichida nima sodir bo‘ladi?', 'hujayra bo‘linishga tayyorlanadi', ['DNK ikki barobar ko‘payadi', 'xromosomalar qutblarga ketadi', 'yadro bo‘linadi'], 'G2 — bo‘linishga tayyorgarlik bosqichi.'),
        bio('bio4_1_q10', 'Gidra qanday ko‘payadi?', 'kurtaklanib', ['bo‘linib', 'urug‘lanib', 'vegetativ'], 'Gidra tanasida kurtak hosil bo‘lib, u yangi organizmga aylanadi.'),
        bio('bio4_1_q11', 'Qulupnay qaysi organ bilan vegetativ ko‘payadi?', 'ormaluvchi poya bilan', ['tugunak bilan', 'piyozbosh bilan', 'ildizpoya bilan'], 'Qulupnay ormaluvchi poyalar (vujalar) orqali ko‘payadi.'),
        bio('bio4_1_q12', 'Oq planariya qanday ko‘payadi?', 'bo‘laklarga bo‘linib', ['kurtaklanib', 'urug‘lanib', 'piyozbosh bilan'], 'Planariya tanasi bo‘laklarga bo‘linib, har bo‘lakdan yangi organizm chiqadi.')
      ]
    },
    {
      id: 'bio4-2',
      title: 'Meyoz, urug‘lanish va ontogenez',
      subtitle: '2-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio4_2_q1', 'Meyoz natijasida nechta hujayra hosil bo‘ladi?', '4 ta gaploid hujayra', ['2 ta diploid hujayra', '1 ta zigota', '8 ta diploid hujayra'], 'Meyoz — 2 bo‘linish, natijada 4 ta gaploid hujayra.'),
        bio('bio4_2_q2', 'Meyoz nechta bo‘linishdan iborat?', '2 ta', ['1 ta', '3 ta', '4 ta'], 'Meyoz I va meyoz II bo‘linishlaridan iborat.'),
        bio('bio4_2_q3', 'Odamning jinsiy hujayrasida nechta xromosoma bo‘ladi?', '23 ta', ['46 ta', '92 ta', '48 ta'], 'Diploid 46, gaploid gametada 23 ta.'),
        bio('bio4_2_q4', 'Urug‘lanish natijasida nima hosil bo‘ladi?', 'zigota', ['blastula', 'gastrula', 'gameta'], 'Spermatozoid va tuxum hujayra qo‘shilib zigota hosil qiladi.'),
        bio('bio4_2_q5', 'Murtak varaqlari qaysilar?', 'ektoderma, entoderma, mezoderma', ['blastula, gastrula, zigota', 'profaza, metafaza, anafaza', 'spermatozoid, tuxum, zigota'], 'Gastrulyatsiyada uchta murtak varaqasi hosil bo‘ladi.'),
        bio('bio4_2_q6', 'Baqada rivojlanish qanday kechadi?', 'noto‘g‘ri (metamorfoz bilan)', ['to‘g‘ri, o‘zgarishsiz', 'jinssiz', 'partenogenez bilan'], 'Baqa itbaliq bosqichidan metamorfoz orqali o‘tadi.'),
        bio('bio4_2_q7', 'Gulli o‘simliklardagi qo‘sh urug‘lanishni kim kashf etgan?', 'S.G. Navashin', ['G. Mendel', 'T. Morgan', 'N. Vavajlov'], 'Qo‘sh urug‘lanishni S.G. Navashin kashf etgan.'),
        bio('bio4_2_q8', 'Biogenetik qonunning mazmuni nima?', 'ontogenez filogenezning qisqa takroridir', ['ontogenez filogenezga bog‘liq emas', 'har bir organizm bir xil rivojlanadi', 'meyoz mitozni takrorlaydi'], 'Organizm rivojlanishida ajdodlar tarixi qisqa takrorlanadi.'),
        bio('bio4_2_q9', 'Meyoz I da gomologik xromosomalarning juftlashuvi nima deb ataladi?', 'konyugatsiya', ['krossingover', 'reduplikatsiya', 'transkripsiya'], 'Konyugatsiyada gomologik xromosomalar juftlashadi.'),
        bio('bio4_2_q10', 'Meyozda xromosoma to‘plami qanday o‘zgaradi?', 'diploiddan gaploidga kamayadi', ['gaploiddan diploidga ortadi', 'o‘zgarmaydi', 'ikki barobar ortadi'], 'Meyoz — kamayish bo‘linishi: 2n dan n hosil bo‘ladi.'),
        bio('bio4_2_q11', 'Urug‘lanishdan keyin zigotada birinchi jarayon nima boshlanadi?', 'maydalanish', ['gastrulyatsiya', 'organogenez', 'metamorfoz'], 'Zigota maydalanib blastula hosil qiladi.'),
        bio('bio4_2_q12', 'Gastrula bosqichida nechta murtak varaqasi hosil bo‘ladi?', '3 ta', ['1 ta', '2 ta', '4 ta'], 'Ektoderma, entoderma va mezoderma — uch murtak varaqasi.')
      ]
    },
    {
      id: 'bio4-3',
      title: 'IV bo‘lim sinovi',
      subtitle: 'Yakuniy sinov • 15 savol',
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio4_3_q1', 'Metafazada xromosomalar qanday joylashadi?', 'ekvator tekisligida bir tekis', ['qutblarda to‘planadi', 'yadrochada', 'sitoplazmada sochilgan'], 'Metafazada xromosomalar ekvatorda bir xil masofada turadi.'),
        bio('bio4_3_q2', 'Krossingover nima?', 'gomologik xromosomalar qismlarining almashinuvi', ['DNK reduplikatsiyasi', 'hujayra bo‘linishi', 'oqsil sintezi'], 'Konyugatsiyada xromosomalar qism almashadi — krossingover.'),
        bio('bio4_3_q3', 'Mezoz I anafazasida nima ajraladi?', 'gomologik xromosomalar', ['xromatidlar', 'yadrocha', 'sentriola'], 'Anafaza I da gomologik xromosomalar qutblarga ketadi, xromatidlar ajralmaydi.'),
        bio('bio4_3_q4', 'Tuxum hujayraning spermatozoiddan asosiy farqi nimada?', 'kattaligi va oziq moddaga boyligi', ['harakatchanligi', 'xivchinining borligi', 'xromosoma soni'], 'Tuxum hujayra katta va oziq moddaga boy, harakatsiz.'),
        bio('bio4_3_q5', 'Maydalanish natijasida qanday tuzilma hosil bo‘ladi?', 'blastula', ['gastrula', 'zigota', 'organizm'], 'Zigota maydalanib blastulani hosil qiladi.'),
        bio('bio4_3_q6', 'Metamorfozning biologik ahamiyati nimada?', 'lichinka va voyaga yetgan individ turli sharoitda yashab, raqobat kamayadi', ['rivojlanish tezlashadi', 'xromosoma soni ortadi', 'genotip o‘zgaradi'], 'Lichinka va kattalar har xil muhitda yashaydi — oziq uchun raqobat kamayadi.'),
        bio('bio4_3_q7', 'Hujayra siklining G1 bosqichida nima bo‘ladi?', 'oqsil va RNK tez sintezlanadi', ['DNK ikki barobar ko‘payadi', 'xromosomalar qutblarga ketadi', 'hujayra bo‘linadi'], 'G1 — DNK sinteziga tayyorgarlik, oqsil va RNK sintezi.'),
        bio('bio4_3_q8', 'Partogenez nima?', 'urug‘lanmasdan ko‘payish', ['ikkiga bo‘linish', 'kurtaklanish', 'vegetativ ko‘payish'], 'Eukariotlar ba’zan urug‘lanmasdan ham ko‘payadi — partenogenez.'),
        bio('bio4_3_q9', 'Hujayra siklidagi interfaza qaysi bosqichlarni o‘z ichiga oladi?', 'G1, S va G2', ['profaza, metafaza, anafaza', 'meyoz I va meyoz II', 'blastula va gastrula'], 'Interfaza uch bosqichdan iborat: G1, S, G2.'),
        bio('bio4_3_q10', 'Telofazada nima sodir bo‘ladi?', 'yadro po‘sti tiklanib, ikkita yadro hosil bo‘ladi', ['xromosomalar ekvatorga joylashadi', 'DNK ikki barobar ko‘payadi', 'hujayra kurtaklanadi'], 'Telofazada xromosomalar yechiladi, yadro po‘sti tiklanadi.'),
        bio('bio4_3_q11', 'Meyozning biologik ahamiyati nimada?', 'gaploid jinsiy hujayralar hosil qilib, irsiy xilma-xillik yaratadi', ['hujayralar sonini ikki barobar oshiradi', 'irsiyatni o‘zgartirmaydi', 'oqsil sintezini tezlashtiradi'], 'Meyoz xromosoma sonini saqlaydi va kombinativ xilma-xillik beradi.'),
        bio('bio4_3_q12', 'Spermatozoidda qanday jinsiy xromosoma bo‘ladi?', 'X yoki Y', ['faqat X', 'faqat Y', 'XX'], 'Spermatozoid X yoki Y olib keladi, tuxum hujayrada faqat X bor.'),
        bio('bio4_3_q13', 'Ontogenez nima?', 'organizmning individual rivojlanishi', ['turni tarixiy rivojlanishi', 'hujayra bo‘linishi', 'xromosoma o‘zgarishi'], 'Ontogenez — urug‘lanishdan to hayot oxirigacha rivojlanish.'),
        bio('bio4_3_q14', 'Embrional rivojlanish bosqichlarining to‘g‘ri ketma-ketligi qaysi?', 'maydalanish → blastula → gastrula → organogenez', ['blastula → maydalanish → organogenez → gastrula', 'gastrula → blastula → maydalanish → organogenez', 'organogenez → gastrula → blastula → maydalanish'], 'Embrional davr shu tartibda kechadi.'),
        bio('bio4_3_q15', 'Hujayra siklida S bosqichining vazifasi nima?', 'DNK reduplikatsiyasi', ['oqsil sintezi tugashi', 'yadro bo‘linishi', 'hujayra o‘sishining to‘xtashi'], 'S bosqichida DNK ikki barobar ko‘payadi.')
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
  unitLabel: 'V bo‘lim',
  emoji: '⚛️',
  title: 'Genetika asoslari',
  titleUz: 'Mendel qonunlari, irsiyat va o‘zgaruvchanlik',
  desc: '43–59-§: irsiyat, Mendel qonunlari, meyozning sitologik asoslari, jins genetikasi, mutatsiyalar, odam genetikasi (Kitob 103–140-betlar)',
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'bio5-t',
      title: 'Tushuntirish: Mendel qonunlari va irsiyat',
      subtitle: 'Nazariya • avval o‘qing',
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: 'Asosiy tushunchalar',
          text: 'Genetika irsiyat va o‘zgaruvchanlikni o‘rganadi. Irsiyat — belgi va xususiyatlarni avlodlarga o‘tkazish xossasi.',
          bullets: [
            'Gen — belgi uchun javob beruvchi irsiy omil',
            'Genotip — organizmning barcha genlari, fenotip — ko‘rinadigan belgilar',
            'Dominant belgi — F1 da namoyon bo‘ladi (katta harf A)',
            'Retsessiv belgi — F1 da yashiringan (kichik harf a)',
            'Gomozigota — AA yoki aa, geterozigota — Aa'
          ]
        },
        {
          heading: 'Mendel qonunlari',
          text: 'G. Mendel xushbo‘y no‘xat o‘simligida 7 juft belgini kuzatgan va gibridologik usuldan foydalangan.',
          bullets: [
            'I qonun — birinchi bo‘g‘in duragaylarining bir xilligi (dominantlik)',
            'II qonun — ajralish qonuni: F2 da 3:1 nisbatda ajralish',
            'III qonun — belgilarning mustaqil taqsimlanishi: diduragayda 9:3:3:1',
            'Chala dominantlik — oraliq (pushti) irsiylanish',
            'Tahliliy chatishtirish — geterozigotani retsessiv gomozigota bilan chatishtirish (1:1)'
          ]
        },
        {
          heading: 'Xromosoma va jins genetikasi',
          text: 'Genlar xromosomalarda joylashgan. Bir xromosomadagi genlar birikkan holda irsiylanadi (T. Morgan).',
          bullets: [
            'Odam: 46 xromosoma — 44 autosoma + 2 jinsiy xromosoma',
            'Ayol — XX (gomogametali), erkak — XY (geterogametali)',
            'Jinsni otadan kelgan X yoki Y spermatozoid belgilaydi',
            'Jinsga birikkan kasalliklar: gemofiliya, daltonizm (X xromosomada)'
          ]
        },
        {
          heading: 'O‘zgaruvchanlik',
          text: 'O‘zgaruvchanlik irsiy (genotipik) va irsiy bo‘lmagan (fenotipik) bo‘ladi.',
          bullets: [
            'Mutatsiya — irsiy materialning o‘zgarishi, ko‘pincha retsessiv',
            'Generativ mutatsiya — jinsiy hujayralarda, naslga o‘tadi',
            'Somatik mutatsiya — tana hujayralarida, naslga o‘tmaydi',
            'Modifikatsion o‘zgaruvchanlik — muhit ta’sirida, naslga o‘tmaydi',
            'Reaksiya normasi — belgining muhit ta’sirida o‘zgarish chegarasi'
          ]
        }
      ]
    },
    {
      id: 'bio5-1',
      title: 'Irsiyat tushunchalari va Mendel I–II',
      subtitle: '1-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio5_1_q1', 'Genetika nimani o‘rganadi?', 'irsiyat va o‘zgaruvchanlikni', ['hujayra tuzilishini', 'fotosintezni', 'seleksiyani'], 'Genetika — irsiyat va o‘zgaruvchanlik haqidagi fan.'),
        bio('bio5_1_q2', 'F1 da namoyon bo‘ladigan belgi qanday ataladi?', 'dominant belgi', ['retsessiv belgi', 'gomozigota', 'modifikatsiya'], 'Dominant belgi birinchi bo‘g‘inda namoyon bo‘ladi.'),
        bio('bio5_1_q3', 'Geterozigota organizm qanday yoziladi?', 'Aa', ['AA', 'aa', 'AABB'], 'Geterozigotada har xil allellar: Aa.'),
        bio('bio5_1_q4', 'Mendel qaysi o‘simlikda tajriba o‘tkazgan?', 'xushbo‘y no‘xat', ['g‘o‘za', 'bug‘doy', 'makkajo‘xori'], 'Mendel xushbo‘y no‘xatning 7 juft belgisini o‘rgangan.'),
        bio('bio5_1_q5', 'Mendelning birinchi qonuni nima deyiladi?', 'birinchi bo‘g‘in duragaylarining bir xilligi qonuni', ['ajralish qonuni', 'mustaqil taqsimlanish qonuni', 'gametalar sofligi qonuni'], 'F1 duragaylari bir xil — dominantlik qonuni.'),
        bio('bio5_1_q6', 'Geterozigotalarni chatishtirishda F2 da qanday nisbat olinadi?', '3 : 1', ['9 : 3 : 3 : 1', '1 : 1', '1 : 2 : 1 fenotip bo‘yicha'], 'Fenotip bo‘yicha 3:1, genotip bo‘yicha 1:2:1.'),
        bio('bio5_1_q7', 'Chala dominantlikda F1 da qanday belgi namoyon bo‘ladi?', 'oraliq (pushti) belgi', ['faqat dominant belgi', 'faqat retsessiv belgi', 'belgi umuman chiqmaydi'], 'Chala dominantlikda oraliq irsiylanish kuzatiladi.'),
        bio('bio5_1_q8', 'Gametalar sofligi gipotezasining mazmuni nima?', 'duragayda irsiy omillar aralashmaydi, gametaga bittasi o‘tadi', ['genlar doim qo‘shilib ketadi', 'gametada faqat dominant gen bo‘ladi', 'gametalar diploid bo‘ladi'], 'Har bir gametaga juftdan faqat bitta allel o‘tadi.'),
        bio('bio5_1_q9', '«Genetika» atamasini fanga kim kiritgan?', 'V. Betson', ['G. Mendel', 'T. Morgan', 'N.I. Vavilov'], '1906-yilda angliyalik olim V. Betson kiritgan.'),
        bio('bio5_1_q10', 'Mendel qonunlarini 1900-yilda qayta kashf etgan olimlar kimlar?', 'G. de-Friz, E. Chermak, K. Korrens', ['R. Guk, M. Shleyden, T. Shvann', 'J. Uotson va F. Krik', 'Morgan va Navashin'], '1900-yil genetika fani asos solingan yil hisoblanadi.'),
        bio('bio5_1_q11', 'Qanday chatishtirishda F2 da fenotip bo‘yicha 3:1 ajralish olinadi?', 'geterozigotalarni o‘zaro chatishtirishda (Aa × Aa)', ['gomozigotani gomozigota bilan chatishtirishda', 'geterozigotani retsessiv bilan chatishtirishda', 'mahalliy navlarni ekishda'], 'Aa × Aa natijasida F2 fenotipi 3:1, genotipi 1:2:1 bo‘ladi.'),
        bio('bio5_1_q12', 'Allel genlar deb nimaga aytiladi?', 'bir belgini belgilovchi juft genlarga', ['turli belgilarni belgilovchi genlarga', 'xromosomalar juftiga', 'gametalar yig‘indisiga'], 'No‘xat doni rangi genlari juft genlar — allel genlar.')
      ]
    },
    {
      id: 'bio5-2',
      title: 'Diduragay chatishtirish va o‘zgaruvchanlik',
      subtitle: '2-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio5_2_q1', 'Diduragay chatishtirishda F2 da qanday nisbat kuzatiladi?', '9 : 3 : 3 : 1', ['3 : 1', '1 : 1', '1 : 2 : 1'], 'Ikki juft belgi bo‘yicha ajralish 9:3:3:1.'),
        bio('bio5_2_q2', 'Tahliliy chatishtirish nimani aniqlaydi?', 'geterozigota organizmning genotipini', ['dominantlik darajasini', 'mutatsiya sonini', 'xromosoma sonini'], 'Geterozigotani retsessiv gomozigota bilan chatishtirib genotip aniqlanadi.'),
        bio('bio5_2_q3', 'Bir xromosomadagi genlar qanday irsiylanadi?', 'birikkan holda', ['mustaqil', 'faqat dominant holda', 'faqat retsessiv holda'], 'Bir xromosomadagi genlar birikkan holda o‘tadi (Morgan).'),
        bio('bio5_2_q4', 'Odamda jinsiy xromosomalar qanday?', 'ayolda XX, erkakda XY', ['ayolda XY, erkakda XX', 'ikkalasida ham XX', 'ikkalasida ham XY'], 'Ayol gomogametali (XX), erkak geterogametali (XY).'),
        bio('bio5_2_q5', 'Bolaning jinsini nima belgilaydi?', 'otadan kelgan X yoki Y spermatozoid', ['onadan kelgan tuxum hujayra', 'xromosoma soni', 'muhit harorati'], 'Tuxum hujayrada faqat X bo‘ladi, jinsni spermatozoid belgilaydi.'),
        bio('bio5_2_q6', 'Mutatsiya deb nimaga aytiladi?', 'irsiy materialning o‘zgarishiga', ['muhit ta’siridagi o‘zgarishga', 'hujayra bo‘linishiga', 'oqsil sinteziga'], 'Mutatsiya — DNK (gen, xromosoma) darajasidagi o‘zgarish.'),
        bio('bio5_2_q7', 'Modifikatsion o‘zgaruvchanlik naslga o‘tadimi?', 'yo‘q, o‘tmaydi', ['ha, doim o‘tadi', 'faqat o‘simliklarda o‘tadi', 'faqat hayvonlarda o‘tadi'], 'Modifikatsiya muhit ta’sirida bo‘lib, irsiylanmaydi.'),
        bio('bio5_2_q8', 'Reaksiya normasi nima?', 'belgining muhit ta’sirida o‘zgarish chegarasi', ['mutatsiya chastotasi', 'xromosoma uzunligi', 'genlar soni'], 'Reaksiya normasi — organizmning moslashuv chegarasi.'),
        bio('bio5_2_q9', 'Diduragay chatishtirishda F2 nechta fenotipik guruhga ajraladi?', '4 ta', ['2 ta', '3 ta', '8 ta'], 'Fenotip bo‘yicha 9:3:3:1 — to‘rt guruh.'),
        bio('bio5_2_q10', 'Genlarning birikkan holda irsiylanishini kim aniqlagan?', 'T. Morgan', ['G. Mendel', 'N.I. Vavilov', 'S.G. Navashin'], 'T. Morgan va uning shogirdlari aniqlagan.'),
        bio('bio5_2_q11', 'Ayol organizmi qanday jinsiy hujayralar hosil qiladi?', 'faqat X xromosomali', ['X va Y xromosomali', 'faqat Y xromosomali', 'XX va XY xromosomali'], 'Ayolda XX bo‘lgani uchun tuxum hujayra faqat X olib yuradi.'),
        bio('bio5_2_q12', 'Irsiy o‘zgaruvchanlikning ikki turi qaysilar?', 'mutatsion va kombinativ', ['modifikatsion va fenotipik', 'somatik va modifikatsion', 'faqat mutatsion'], 'Irsiy o‘zgaruvchanlik mutatsion va kombinativ bo‘ladi.')
      ]
    },
    {
      id: 'bio5-3',
      title: 'V bo‘lim sinovi',
      subtitle: 'Yakuniy sinov • 15 savol',
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio5_3_q1', 'Fenotip nima?', 'organizmning ko‘rinadigan belgilari yig‘indisi', ['barcha genlar yig‘indisi', 'xromosomalar soni', 'mutatsiyalar soni'], 'Fenotip — tashqi va ichki ko‘rinadigan belgilar.'),
        bio('bio5_3_q2', 'Gemofiliya qanday irsiylanadi?', 'X xromosomaga birikkan holda', ['Y xromosomaga birikkan holda', 'avtosoma orqali', 'faqat onadan qizlarga'], 'Gemofiliya va daltonizm X xromosomaga birikkan retsessiv belgilar.'),
        bio('bio5_3_q3', 'Daun sindromi qanday kasallik?', 'xromosoma sonining o‘zgarishi bilan bog‘liq', ['faqat oziqlanish bilan bog‘liq', 'virusli kasallik', 'immunitet kasalligi'], 'Daun, Klaynfelter, Shershevskiy-Terner — xromosoma kasalliklari.'),
        bio('bio5_3_q4', 'Irsiy kasalliklarni o‘rganishda qaysi usul shajaralarni tahlil qiladi?', 'geneologik usul', ['biokimyoviy usul', 'sitologik usul', 'statistik usul'], 'Geneologik usul nasl-shajara bo‘yicha irsiyatni o‘rganadi.'),
        bio('bio5_3_q5', 'Qandli diabetda qaysi gormon yetishmaydi?', 'insulin', ['adrenalin', 'tiroksin', 'testosteron'], 'Me’da osti bezi insulin kam ajratsa, qondagi qand miqdori ortadi.'),
        bio('bio5_3_q6', 'Generativ mutatsiya qayerda yuz beradi?', 'jinsiy hujayralarda', ['teri hujayralarida', 'mushak hujayralarida', 'qon hujayralarida'], 'Jinsiy hujayradagi mutatsiya naslga o‘tadi.'),
        bio('bio5_3_q7', 'Pleyotropiya nima?', 'bitta genning bir nechta belgiga ta’siri', ['bir belgining bir nechta gen bilan aniqlanishi', 'genlarning almashinuvi', 'xromosoma sonining ortishi'], 'Pleyotropiya — bitta gen ko‘p belgilarga ta’sir qiladi.'),
        bio('bio5_3_q8', 'Allel bo‘lmagan genlarning bir belgiga o‘xshash ta’siri nima deb ataladi?', 'polimeriya', ['komplementarlik', 'krossingover', 'dominantlik'], 'Polimer ta’sirda bir nechta gen bir belgini kuchaytirib ta’sir qiladi.'),
        bio('bio5_3_q9', 'Genotip nima?', 'organizmning barcha genlari yig‘indisi', ['tashqi belgilar yig‘indisi', 'xromosomalar soni', 'bir belgining o‘zgarishi'], 'Genotip — irsiy omillar (genlar) yig‘indisi.'),
        bio('bio5_3_q10', 'Kombinativ o‘zgaruvchanlik nima hisobiga yuzaga keladi?', 'genlarning qayta birikishi (krossingover, mustaqil taqsimlanish) hisobiga', ['muhit ta’sirida', 'suv miqdori o‘zgarishi hisobiga', 'oziqlanish hisobiga'], 'Kombinativ o‘zgaruvchanlikda yangi gen birikmalari hosil bo‘ladi.'),
        bio('bio5_3_q11', 'Daltonizm qanday irsiylanadi?', 'X xromosomaga birikkan retsessiv belgi sifatida', ['Y xromosomaga birikkan holda', 'faqat onadan qizlarga', 'avtosoma orqali dominant'], 'Daltonizm va gemofiliya X xromosomaga birikkan retsessiv belgilar.'),
        bio('bio5_3_q12', 'Klaynfelter sindromida xromosoma to‘plami qanday bo‘ladi?', 'XXY', ['XO', 'XXX', 'XYY'], 'Klaynfelter — XXY, Shershevskiy-Terner — XO.'),
        bio('bio5_3_q13', 'Biokimyoviy usul nimani aniqlashga yordam beradi?', 'moddalar almashinuvidagi buzilishlarni', ['xromosoma tuzilishini', 'nasl-shajarani', 'mutatsiya sonini'], 'Biokimyoviy usul ferment va metabolizm buzilishlarini topadi.'),
        bio('bio5_3_q14', 'Sitologik usul nimani o‘rganadi?', 'xromosomalar sonini va tuzilishini', ['belgilarning rivojlanishini', 'qon guruhlarini', 'oqsil tarkibini'], 'Sitologik usulda xromosomalar mikroskopda tekshiriladi.'),
        bio('bio5_3_q15', 'Egizaklar usuli qanday savolga javob beradi?', 'genotip va muhitning belgiga ta’sirini aniqlaydi', ['xromosoma sonini aniqlaydi', 'nav yaratishga yordam beradi', 'mutatsiya keltiradi'], 'Bir xil egizaklarni taqqoslab, muhit ta’siri o‘rganiladi.')
      ]
    }
  ]
};

const bioUnit6 = {
  id: 'bio6',
  unitLabel: 'VI bo‘lim',
  emoji: '🌾',
  title: 'Seleksiya asoslari',
  titleUz: 'Nav va zotlar, seleksiya usullari',
  desc: '60–64-§: kelib chiqish markazlari, sun’iy tanlash, duragaylash, poliploidiya, o‘zbekistonlik seleksionerlar (Kitob 141–148-betlar)',
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0c8ecb]',
  lessons: [
    {
      id: 'bio6-t',
      title: 'Tushuntirish: Seleksiya va nav yaratish',
      subtitle: 'Nazariya • avval o‘qing',
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: 'Seleksiya nima',
          text: 'Seleksiya — odam tomonidan foydali belgilarga ega yangi nav, zot va shtamm yaratish fani va amaliyoti.',
          bullets: [
            'Nav — odam yaratgan o‘simliklar populatsiyasi',
            'Zot — odam yaratgan hayvonlar populatsiyasi',
            'Shtamm — mikroorganizmlarning sun’iy populatsiyasi',
            'Har bir nav va zot o‘z reaksiya normasiga ega'
          ]
        },
        {
          heading: 'Kelib chiqish markazlari',
          text: 'N.I. Vavilov madaniy o‘simliklarning kelib chiqish markazlarini aniqladi.',
          bullets: [
            'Dastlab 7 ta, hozir 12 tagacha markaz aniqlangan',
            'Abissiniya (Efiopiya) — arpa, banan, kofe',
            'Markaziy Amerika — makkajo‘xori, loviya, qalampir, kakao',
            'Janubiy Amerika — kartoshka, ananas, tamaki'
          ]
        },
        {
          heading: 'Seleksiya usullari',
          text: 'Asosiy usullar — sun’iy tanlash va duragaylash:',
          bullets: [
            'Sun’iy tanlash: ommaviy va individual',
            'Duragaylash: yaqin (bir tur ichida) va uzoq (turlararo)',
            'Geterozis — birinchi avlod duragayining kuchli rivojlanishi',
            'Poliploidiya — xromosoma sonini sun’iy ko‘paytirish (hosildorlik ortadi)',
            'Mutagenez — sun’iy mutatsiyalar hosil qilish'
          ]
        },
        {
          heading: 'O‘zbekiston seleksiyasi',
          text: 'Mamlakatimizda g‘o‘za, bug‘doy va meva navlari yaratilgan.',
          bullets: [
            'Bug‘doyning «Ulug‘bek-600» va «Sanzor» navlari',
            'Akademik J.A. Musayev — g‘o‘za genetik kolleksiyasi',
            'Xalq seleksioneri Rizamat ota',
            'Mikroorganizmlar seleksiyasi — dori, oqsil, metallarni ajratishda ishlatiladi'
          ]
        }
      ]
    },
    {
      id: 'bio6-1',
      title: 'Nav, zot va kelib chiqish markazlari',
      subtitle: '1-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio6_1_q1', 'Seleksiya nimani o‘rganadi va yaratadi?', 'yangi nav, zot va shtammlar yaratishni', ['hujayra tuzilishini', 'genetik kodni', 'fotosintezni'], 'Seleksiya — foydali belgili nav, zot, shtamm yaratish.'),
        bio('bio6_1_q2', 'Nav nima?', 'odam yaratgan o‘simliklar populatsiyasi', ['yovvoyi o‘simlik turi', 'hayvonlar guruhi', 'mikroorganizm turi'], 'Nav — madaniy o‘simliklarning sun’iy populatsiyasi.'),
        bio('bio6_1_q3', 'Madaniy o‘simliklarning kelib chiqish markazlarini kim aniqlagan?', 'N.I. Vavilov', ['G. Mendel', 'T. Morgan', 'I. Michurin'], 'Vavilov 7 ta markazni aniqlagan, hozir 12 ta.'),
        bio('bio6_1_q4', 'Kartoshka qaysi markazdan kelib chiqqan?', 'Janubiy Amerika', ['Abissiniya', 'Markaziy Amerika', 'O‘rta yer dengizi'], 'Janubiy Amerika — kartoshka, ananas, tamaki vatani.'),
        bio('bio6_1_q5', 'Makkajo‘xori qaysi markazga mansub?', 'Markaziy Amerika', ['Abissiniya', 'Janubiy Amerika', 'Hindiston'], 'Markaziy Amerika — makkajo‘xori, loviya, qalampir, kakao.'),
        bio('bio6_1_q6', 'Zot va nav nimasi bilan tavsiflanadi?', 'o‘z reaksiya normasiga ega bo‘ladi', ['yovvoyi tabiatda yashaydi', 'irsiyatsiz bo‘ladi', 'faqat bir yil yashaydi'], 'Har bir zot va nav o‘z reaksiya normasiga ega.'),
        bio('bio6_1_q7', 'Mikroorganizmlarning sun’iy populatsiyasi nima deb ataladi?', 'shtamm', ['nav', 'zot', 'populyatsiya'], 'Shtamm — mikroorganizmlarning sun’iy populatsiyasi.'),
        bio('bio6_1_q8', 'Tovuqning oq leggorn zoti nimasi bilan mashhur?', 'ko‘p tuxum berishi', ['go‘shtining ko‘pligi', 'katta o‘lchami', 'yovvoyiligi'], 'Oq leggorn — tuxumdor zot.'),
        bio('bio6_1_q9', 'Madaniy o‘simliklarning kelib chiqish markazlari hozir nechta?', '12 ta', ['7 ta', '5 ta', '20 ta'], 'Vavilov dastlab 7 ta, keyin 12 tagacha markazni aniqladi.'),
        bio('bio6_1_q10', 'Loviya qaysi markazga mansub?', 'Markaziy Amerika', ['Abissiniya', 'Janubiy Amerika', 'Hindiston'], 'Markaziy Amerika — makkajo‘xori, loviya, qalampir, kakao.'),
        bio('bio6_1_q11', 'Xalq seleksioneri sifatida tanilgan inson kim?', 'Rizamat ota', ['J.A. Musayev', 'N.I. Vavilov', 'S.G. Navashin'], 'Rizamat ota xalq seleksioneri sifatida mashhur.'),
        bio('bio6_1_q12', 'Zot nima?', 'odam yaratgan hayvonlar populatsiyasi', ['yovvoyi hayvonlar guruhi', 'o‘simlik navi', 'mikroorganizm shtammi'], 'Zot — sun’iy yaratilgan hayvonlar populatsiyasi.')
      ]
    },
    {
      id: 'bio6-2',
      title: 'Seleksiya usullari',
      subtitle: '2-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio6_2_q1', 'Seleksiyaning asosiy usullari qaysilar?', 'sun’iy tanlash va duragaylash', ['fotosintez va nafas olish', 'mitoz va meyoz', 'diffuziya va osmos'], 'Seleksiya tanlash va duragaylashga asoslanadi.'),
        bio('bio6_2_q2', 'Geterozis nima?', 'birinchi avlod duragayining kuchli rivojlanishi', ['irsiy kasallik', 'mutatsiya turi', 'xromosoma sonining kamayishi'], 'Geterozis — duragay quvvati (gibrid kuchi).'),
        bio('bio6_2_q3', 'Poliploidiya nima?', 'xromosomalar sonining sun’iy ko‘payishi', ['xromosomalar sonining kamayishi', 'genlarning birikishi', 'mutatsiya yo‘qolishi'], 'Poliploid o‘simliklar yirik va hosildor bo‘ladi.'),
        bio('bio6_2_q4', 'Qaysi o‘simliklarning poliploid navlari keng tarqalgan?', 'beda, qand lavlagi, javdar', ['g‘o‘za va sholi', 'kartoshka va makkajo‘xori', 'olma va nok'], 'Beda, qand lavlagi, javdar, grechixa, moyli o‘simliklar.'),
        bio('bio6_2_q5', 'Uzoq duragaylash nima?', 'turlararo yoki avlodlararo chatishtirish', ['bir turning ichida chatishtirish', 'faqat o‘z-o‘zi bilan chatishtirish', 'sun’iy mutatsiya'], 'Uzoq duragaylash — har xil turlarni chatishtirish.'),
        bio('bio6_2_q6', 'Sun’iy mutatsiyalar seleksiyada nima uchun ishlatiladi?', 'genetik xilma-xillikni oshirish uchun', ['irsiyatni yo‘q qilish uchun', 'hujayrani bo‘lish uchun', 'navni quritish uchun'], 'Mutagenez seleksionerga yangi material beradi.'),
        bio('bio6_2_q7', 'Mikroorganizmlar seleksiyasi qaysi sohada qo‘llanadi?', 'dori, oqsil olish va rudalarni boyitishda', ['faqat oziq-ovqatda', 'faqat qurilishda', 'faqat to‘qimachilikda'], 'Mikroorganizmlar tibbiyot, metallurgiya va ozuqa ishlab chiqarishda ishlatiladi.'),
        bio('bio6_2_q8', 'Individual tanlash nimaga asoslanadi?', 'alohida organizmlarni belgisiga qarab tanlashga', ['butun populatsiyani tanlashga', 'chatishtirmaslikka', 'mutatsiya kutishga'], 'Individual tanlashda har bir organizm alohida baholanadi.'),
        bio('bio6_2_q9', 'Ommaviy tanlash nimaga asoslanadi?', 'butun populatsiyani belgisiga qarab tanlashga', ['faqat bitta organizmni tanlashga', 'duragaylashga', 'poliploidiya hosil qilishga'], 'Ommaviy tanlashda bir xil belgili ko‘p individlar ajratiladi.'),
        bio('bio6_2_q10', 'Yaqin duragaylash nima?', 'bir tur ichidagi formalarni chatishtirish', ['har xil turlarni chatishtirish', 'sun’iy mutatsiya hosil qilish', 'faqat o‘z-o‘zi bilan chatishtirish'], 'Yaqin duragaylash bir tur ichida olib boriladi.'),
        bio('bio6_2_q11', 'Geterozis qaysi avlodda kuchli namoyon bo‘ladi?', 'birinchi (F1) avlodda', ['ikkinchi (F2) avlodda', 'faqat keyingi avlodlarda', 'nomalum'], 'Geterozis F1 da kuchli bo‘lib, keyingi avlodda susayadi.'),
        bio('bio6_2_q12', 'Mutagenez nima?', 'sun’iy mutatsiyalar hosil qilish', ['tabiiy tanlanish', 'duragaylash', 'vegetativ ko‘paytirish'], 'Mutagenez rentgen, ultrabinafsha va kimyoviy moddalar bilan olib boriladi.')
      ]
    },
    {
      id: 'bio6-3',
      title: 'VI bo‘lim sinovi',
      subtitle: 'Yakuniy sinov • 15 savol',
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio6_3_q1', '«Ulug‘bek-600» va «Sanzor» nima?', 'O‘zbekistonda yaratilgan serhosil bug‘doy navlari', ['g‘o‘za navlari', 'mikroorganizm shtammlari', 'hayvon zotlari'], 'Bu navlar mamlakatimiz sharoitiga moslab yaratilgan.'),
        bio('bio6_3_q2', 'G‘o‘za genetik kolleksiyasini yaratishda kim katta hissa qo‘shgan?', 'akademik J.A. Musayev', ['S.G. Navashin', 'N.I. Vavilov', 'R. Guk'], 'J.A. Musayev va uning shogirdlari g‘o‘za seleksiyasida ishlagan.'),
        bio('bio6_3_q3', 'Toza liniya (nav) qanday organizmlar populatsiyasi?', 'odam tomonidan sun’iy yaratilgan', ['tabiiy tanlanish natijasida hosil bo‘lgan', 'faqat yovvoyi', 'viruslardan hosil bo‘lgan'], 'Nav — sun’iy yaratilgan, barqaror xossalarga ega populatsiya.'),
        bio('bio6_3_q4', 'Abissiniya (Efiopiya) markazi qaysi o‘simliklarning vatani?', 'arpa, banan, kofe', ['kartoshka, ananas', 'makkajo‘xori, loviya', 'g‘o‘za, bug‘doy'], 'Abissiniya markazi — arpa, banan, kofe daraxti.'),
        bio('bio6_3_q5', 'Seleksiyada tanlash nimaga qaratilgan?', 'foydali xo‘jalik belgilarini mustahkamlashga', ['belgilarni yo‘qotishga', 'irsiyatni buzishga', 'xromosoma sonini kamaytirishga'], 'Tanlash foydali belgilarni saqlab, keraksizlarini chiqarib tashlaydi.'),
        bio('bio6_3_q6', 'Poliploidiya natijasida o‘simliklarda nima kuzatiladi?', 'yiriklik va yuqori hosildorlik', ['maydalanish', 'mutatsiyaning yo‘qolishi', 'xromosoma yo‘qolishi'], 'Poliploid o‘simliklar organik moddani faol sintez qiladi.'),
        bio('bio6_3_q7', 'O‘simliklarning yangi navlari bilan tanishtirish qanday tadbir orqali o‘tkaziladi?', 'ekskursiya', ['imtihon', 'laboratoriya', 'diktant'], '64-§ — ekskursiya, yangi navlarni o‘rganish.'),
        bio('bio6_3_q8', 'Mikroorganizmlar yordamida rudalardan nima ajratib olinadi?', 'metallar', ['suv', 'shakar', 'kraxmal'], 'Mikroorganizmlar metallurgiyada metallarni ajratib olishda qo‘llanadi.'),
        bio('bio6_3_q9', 'Seleksiyaning nazariy asoslarini kim yaratgan?', 'N.I. Vavilov', ['G. Mendel', 'R. Guk', 'S.G. Navashin'], 'N.I. Vavilov kelib chiqish markazlari ta’limotini yaratgan.'),
        bio('bio6_3_q10', 'Nav va zot o‘rtasidagi asosiy farq nimada?', 'nav — o‘simlik, zot — hayvon populatsiyasi', ['nav — yovvoyi, zot — madaniy', 'ikkisi bir xil', 'zot faqat mikroorganizmlarda bo‘ladi'], 'Nav o‘simliklarga, zot hayvonlarga, shtamm mikroorganizmlarga taalluqli.'),
        bio('bio6_3_q11', 'Sun’iy tanlashning ikki turi qaysilar?', 'ommaviy va individual', ['yaqin va uzoq', 'mutatsion va kombinativ', 'tabiiy va sun’iy'], 'Tanlash ommaviy yoki individual bo‘ladi.'),
        bio('bio6_3_q12', 'Duragaylashning ikki turi qaysilar?', 'yaqin va uzoq', ['ommaviy va individual', 'quruq va ho‘l', 'sun’iy va tabiiy'], 'Duragaylash bir tur ichida yoki turlararo bo‘ladi.'),
        bio('bio6_3_q13', 'Mikroorganizmlar seleksiyasida nima yaratiladi?', 'shtamm', ['nav', 'zot', 'duragay'], 'Mikroorganizmlarda yangi shtamm yaratiladi.'),
        bio('bio6_3_q14', '«Sanzor» nomi qaysi ekinga tegishli?', 'bug‘doy', ['g‘o‘za', 'sholi', 'makkajo‘xori'], '«Sanzor» va «Ulug‘bek-600» — bug‘doy navlari.'),
        bio('bio6_3_q15', 'Kartoshka, ananas va tamaki qaysi markazdan kelib chiqqan?', 'Janubiy Amerika', ['Abissiniya', 'Markaziy Amerika', 'O‘rta yer dengizi'], 'Janubiy Amerika markazi — kartoshka, ananas, tamaki.')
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
    title: 'Set 1: Asosiy SAT so‘zlari',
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
    title: 'Set 2: Fikr va jamiyat so‘zlari',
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
    title: 'Set 3: Fikr va til so‘zlari',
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
    title: 'Set 4: Harakat va fe’l so‘zlari',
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
      questionUz: `«${item.definition}» ma’nosini bildiruvchi so‘zni tanlang:`,
      mathPlain: true,
      math: null,
      options: makeVocabOptions(item.word, wordDistractors),
      explanation: `«${item.word}» — ${item.definition}. Antonim: ${item.antonym}.`
    });

    questions.push({
      id: `${set.id}_word_${idx + 1}`,
      type: EXERCISE_TYPES.SAT_MC,
      lessonId: `${set.id}-2`,
      question: `What does «${item.word}» mean?`,
      questionUz: `«${item.word}» so‘zi nimani anglatadi?`,
      mathPlain: true,
      math: null,
      options: makeVocabOptions(item.definition, defDistractors),
      explanation: `«${item.word}» — ${item.definition}. Antonim: ${item.antonym}.`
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
    (w) => `${w.word} — ${w.definition} (antonim: ${w.antonym})`
  );
  return [
    {
      heading: 'Bu bob nima haqida?',
      text: `Bu — Sattashkent Vocabook kitobining ${set.book} to‘plamidan ${set.pages}-betlar. Bobda ${set.words.length} ta SAT so‘zi bor. Har bir so‘z uchun izoh (definition) va qarama-qarshi ma’no (antonym) beriladi.`
    },
    {
      heading: 'Qanday o‘rganamiz?',
      text: 'Avval so‘zlar ro‘yxatini o‘qing. Keyin «So‘z testi» darsida izohga mos so‘zni tanlaysiz. Javob variantlari ingliz tilida qoladi. Oxirida «Lug‘at mashqi» darsida so‘z va izohni juftlaysiz.'
    },
    {
      heading: 'Tilni almashtirish',
      text: 'Agar darajangiz past bo‘lsa, o‘ng yuqori burchakdagi EN / UZ tugmasini bosing. Savol o‘zbekcha bo‘ladi, javoblar esa ingliz tilida qoladi. Testdan keyin til yana inglizchaga qaytadi.'
    },
    {
      heading: `Bob ${index + 1} so‘zlari (${set.words.length} ta)`,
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
    desc: `${set.book} • ${set.pages}-betlar • ${set.words.length} ta so‘z`,
    color: theme.color,
    bannerBg: theme.bannerBg,
    lessons: [
      {
        id: `${set.id}-1`,
        title: `Bob ${index + 1}: So‘zlar ro‘yxati`,
        subtitle: '1-bosqich • Nazariya',
        kind: 'theory',
        xp: 10,
        alwaysUnlocked: index === 0,
        sections: vocabTheorySections(set, index)
      },
      {
        id: `${set.id}-2`,
        title: `Bob ${index + 1}: So‘z testi`,
        subtitle: '2-bosqich • Test • 10 savol',
        kind: 'vocab',
        sessionSize: 10,
        xp: 30,
        forgiving: true,
        words: set.words,
        questions
      },
      {
        id: `${set.id}-3`,
        title: `Bob ${index + 1}: Lug‘at mashqi`,
        subtitle: '3-bosqich • Juftlash • 5 savol',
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
    desc: 'SAT MathBook • Expressions (9–13-betlar)',
    color: 'green',
    bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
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
    subtitle: subtitle || `${questions.length} savol`,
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
  { q: 'Factorise completely: 6x² + 9x.', o: ['3x(2x + 3)', '3(2x² + 9x)', '6x(x + 9)', 'x(6x + 9x)'], a: 0 },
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
  { q: 'Factorise 3x + 3y + ax + ay by grouping.', o: ['(a + x)(3 + y)', '(a + 3)(x + y)', '(a + 3)(x - y)', '(a - 3)(x + y)'], a: 1 },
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
    title: isGeometry ? '9-sinf. Geometriya testi' : '9-sinf. Algebra testi',
    subtitle: '50 savol • faqat ' + (isGeometry ? 'geometriya' : 'algebra'),
    kind: 'chest',
    isTest: true,
    forgiving: true,
    sessionSize: questions.length,
    xp: 100,
    questions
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
  note: 'Tayyor 50 savol. Har savolda bitta to‘g‘ri javob (A–D).'
};

// Algebra va geometriya — alohida sahifa va alohida test.
const WEEKLY_TEST_SECTIONS = [
  {
    section: 'algebra',
    title: 'Algebra testi',
    subtitle: '50 savol • faqat algebra'
  },
  {
    section: 'geometry',
    title: 'Geometriya testi',
    subtitle: '50 savol • faqat geometriya'
  }
];

const QUARTER_TEST_INFO = {
  title: 'Chorak test',
  subtitle: 'Unit 1–6 • 50 ta aralash savol',
  note: 'Chorak imtihoniga tayyorgarlik. Har urinishda savollar yangilanadi.'
};

const OPTIONAL_TEST_SETS = [
  { id: 'alg-1', title: 'Qo‘shimcha to‘plam A1', section: 'algebra', count: 50 },
  { id: 'alg-2', title: 'Qo‘shimcha to‘plam A2', section: 'algebra', count: 50 },
  { id: 'alg-3', title: 'Qo‘shimcha to‘plam A3', section: 'algebra', count: 50 },
  { id: 'geo-1', title: 'Qo‘shimcha to‘plam G1', section: 'geometry', count: 50 },
  { id: 'geo-2', title: 'Qo‘shimcha to‘plam G2', section: 'geometry', count: 50 },
  { id: 'geo-3', title: 'Qo‘shimcha to‘plam G3', section: 'geometry', count: 50 }
];

const PREP_TEST_SETS = [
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
    subtitle: `${set.count} savol • majburiy emas`,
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
    subtitle: `${set.count} savol • tayyorgarlik`,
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
    subtitle: `${count} savol • xato mavzusi bo‘yicha`,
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

// Chorak test: Unit 1–6 kitob misollaridan 50 ta aralash savol.
function buildQuarterTestLesson(units = [], seed = Date.now(), count = 50) {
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
    title: 'Chorak test',
    subtitle: `${picked.length} savol • Unit 1–6 aralash`,
    kind: 'chest',
    isTest: true,
    forgiving: true,
    sessionSize: picked.length,
    xp: 100,
    questions: picked
  };
}

// Chorak test hovuzida nechta savol bor (Unit 1–6).
function countQuarterTestPool(units = []) {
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
  titleUz: "Algebraik Ifodalarni Almashtirish",
  desc: "Qavslarni ochish, o‘xshash hadlarni ixchamlash, GCF va SAT testlari (Kitob 8–11 betlar)",
  color: "green",
  bannerBg: "bg-gradient-to-r from-[#2563eb] to-[#1e40af]",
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
  bannerBg: "bg-gradient-to-r from-[#2563eb] to-[#1e40af]",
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
    badge: 'SAT Math Asoslari',
    title: 'Linear Equations and Inequalities: SAT Math Foundations',
    titleUz: 'Chiziqli tenglamalar, tengsizliklar va algebraik o‘zgaruvchilar',
    durationLabel: 'Video Darslik #1',
    youtubeId: 'S_ChsDFgtaw',
    youtubeUrl: 'https://www.youtube.com/watch?v=S_ChsDFgtaw',
    embedUrl: 'https://www.youtube.com/embed/S_ChsDFgtaw?rel=0',
    description:
      'SAT Math / Algebra asoslari — chiziqli tenglamalarni yechish, chiziqli tengsizliklarda manfiy songa bo‘lganda ishora o‘zgarishi, algebraik o‘zgaruvchini ajratish va yechimlar sonini aniqlash (Linear Equations & Inequalities).',
    keyNotes: [
      {
        title: 'Chiziqli tenglama (ax + b = c)',
        tex: '3(2x - 4) = 18 \\implies 6x - 12 = 18 \\implies x = 5',
        note: 'Avval qavslarni oching, o‘xshash hadlarni yig‘ing va noma’lumni bir tomonga ajrating.'
      },
      {
        title: 'Tengsizlikda manfiy son qoidasi',
        tex: '-3x \\le 12 \\implies x \\ge -4',
        note: 'Manfiy songa ko‘paytirganda yoki bo‘lganda tengsizlik belgisi teskarisiga aylanadi!'
      },
      {
        title: 'O‘zgaruvchini ajratish (Isolating)',
        tex: 'P = 2l + 2w \\implies w = \\frac{P - 2l}{2}',
        note: 'SAT’da ko‘p uchraydi: formuladan bitta harfni boshqalari orqali ifodalang.'
      },
      {
        title: 'Yechimlar soni (0, 1 yoki cheksiz)',
        tex: 'ax + b = ax + c \\;(b \\ne c) \\implies \\text{Yechim yo‘q}',
        note: 'Ikki tomonda x koeffitsiyentlari teng, lekin ozod hadlar har xil bo‘lsa yechim bo‘lmaydi.'
      }
    ],
    lesson: {
      id: 'vid-linear-1',
      title: 'Darslik Testi: Chiziqli tenglama va tengsizliklar',
      subtitle: 'Video darslik testi',
      kind: 'lesson',
      sessionSize: 7,
      xp: 25,
      gemsEarned: 15,
      questions: [
        mc(
          'vid_lin_q1',
          'Chiziqli tenglamadan x ning qiymatini toping:',
          '3(2x - 4) + 5 = 4x + 11',
          'x = 9',
          ['x = 7', 'x = 6', 'x = 11'],
          'Qavsni ochamiz: 6x - 12 + 5 = 4x + 11 => 6x - 7 = 4x + 11 => 2x = 18 => x = 9.'
        ),
        mc(
          'vid_lin_q2',
          'Agar 4x - 7 = 13 bo‘lsa, 8x - 3 ifodaning qiymati nechaga teng?',
          '4x - 7 = 13 \\implies 8x - 3 = ?',
          '37',
          ['33', '40', '27'],
          '4x = 20 bo‘lgani uchun 8x = 2·(4x) = 40. Shunda 8x - 3 = 40 - 3 = 37.'
        ),
        mc(
          'vid_lin_q3',
          'Tengsizlikni yeching (ishora qoidasiga e’tibor bering!):',
          '-4x + 9 \\le 25',
          'x \\ge -4',
          ['x \\le -4', 'x \\ge 4', 'x \\le -8'],
          '-4x <= 16. Ikkala tomonni -4 ga bo‘lganda belgi <= dan >= ga o‘zgaradi: x >= -4.'
        ),
        mc(
          'vid_lin_q4',
          'Kasrli chiziqli tenglamani yeching:',
          '\\frac{2x - 1}{3} = \\frac{x + 5}{2}',
          'x = 17',
          ['x = 13', 'x = 11', 'x = 19'],
          'Krest-ko‘paytma: 2(2x - 1) = 3(x + 5) => 4x - 2 = 3x + 15 => x = 17.'
        ),
        mc(
          'vid_lin_q5',
          'Trapetsiya yuzasi formulasidan b_1 o‘zgaruvchisini ajratib yozing:',
          'A = \\frac{1}{2}(b_1 + b_2)h',
          'b_1 = \\frac{2A}{h} - b_2',
          ['b_1 = \\frac{A}{2h} - b_2', 'b_1 = \\frac{2A - b_2}{h}', 'b_1 = 2Ah - b_2'],
          'Avval 2 ga ko‘paytiramiz: 2A = (b_1 + b_2)h. So‘ng h ga bo‘lamiz: 2A/h = b_1 + b_2, demak b_1 = 2A/h - b_2.'
        ),
        mc(
          'vid_lin_q6',
          'Quyidagi tenglama yechimga ega bo‘lmasligi (no solution) uchun k nechaga teng bo‘lishi kerak?',
          '5x + 8 = kx + 3',
          'k = 5',
          ['k = 3', 'k = -5', 'k = 0'],
          'Yechim bo‘lmasligi uchun x oldidagi koeffitsiyentlar teng (k = 5), ozod hadlar har xil (8 != 3) bo‘lishi kerak.'
        ),
        mc(
          'vid_lin_q7',
          'Tenglama cheksiz ko‘p yechimga ega bo‘lsa, a + b yig‘indisini toping:',
          'a(x + 2) + 3 = 6x + b',
          '21',
          ['15', '18', '9'],
          'ax + (2a + 3) = 6x + b. Cheksiz ko‘p yechim uchun a = 6 va b = 2(6) + 3 = 15. Demak a + b = 6 + 15 = 21.'
        ),
        mc(
          'vid_lin_q8',
          'Taksi chiqish narxi $4 va har kilometr uchun $2.5 oladi. $29 byudjet bilan ko‘pi bilan necha km (x) yurish mumkin?',
          '2.5x + 4 \\le 29',
          'x \\le 10',
          ['x \\le 12', 'x \\le 9', 'x \\ge 10'],
          '2.5x <= 25 => x <= 10 km.'
        ),
        fb(
          'vid_lin_q9',
          'Tezlik formulasidan vaqt (t) ni ajratib yozishni yakunlang:',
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
    titleUz: 'Desmos grafik kalkulyatori yordamida har qanday tenglamani yechish',
    durationLabel: 'Desmos Tutorial #1',
    youtubeId: 'TFmt1VwZte8',
    youtubeUrl: 'https://www.youtube.com/watch?v=TFmt1VwZte8',
    embedUrl: 'https://www.youtube.com/embed/TFmt1VwZte8?rel=0',
    desmosCalculatorUrl: 'https://www.desmos.com/testing/cb-digital-sat/graphing',
    description:
      'Digital SAT Math imtihonida Desmos grafik kalkulyatori yordamida har qanday tenglamani (x ni) grafiklar kesishish nuqtalari orqali tez va xatosiz yechish usuli haqida.',
    keyNotes: [
      {
        title: '1-Oltin qoida: Ikki qatorli kesishish usuli',
        tex: 'f(x) = g(x) \\implies \\begin{cases} y = f(x) \\\\ y = g(x) \\end{cases}',
        note: 'Tenglamaning chap tomonini y = ..., o‘ng tomonini y = ... qilib yozing. Kesishgan nuqtaning x-koordinatasi = javob!'
      },
      {
        title: '2-Oltin qoida: Har qanday harfni x ga almashtiring',
        tex: '3t + 5 = 17 \\longrightarrow y = 3x + 5, \\; y = 17',
        note: 'Agar tenglamada t, p, k yoki n bo‘lsa, Desmos slayd-bar so‘ramasligi uchun harfni x deb kiriting.'
      },
      {
        title: '3-Oltin qoida: Murakkab tenglamalar ham bir soniyada',
        tex: '\\frac{x + 2}{x - 1} = 4 \\implies x_{\\text{kesishish}} = 2',
        note: 'Kvadrat, ildizli, modul va kasrli tenglamalarni qo‘lda yechib vaqt yo‘qotmasdan Desmos’da kesishish nuqtasini bosing.'
      }
    ],
    lesson: {
      id: 'desmos-1',
      title: 'Desmos Testi: Grafik Kesishish Orqali Yechish',
      subtitle: 'Desmos amaliyot testi',
      kind: 'lesson',
      sessionSize: 7,
      xp: 25,
      gemsEarned: 15,
      questions: [
        mc(
          'desmos_q1',
          'Desmos’da 5x - 3 = 2x + 9 tenglamani kesishish nuqtasi orqali yechish uchun qaysi ikkita tenglamani kiritish kerak?',
          '5x - 3 = 2x + 9',
          'y = 5x - 3 \\text{ va } y = 2x + 9',
          ['y = 5x - 3 \\text{ va } x = 2y + 9', 'y = 7x + 6 \\text{ va } y = 0', 'x = 5 - 3 \\text{ va } x = 2 + 9'],
          'Chap tomon uchun y = 5x - 3, o‘ng tomon uchun y = 2x + 9 chiziladi; kesishish nuqtasidagi x qiymat javob bo‘ladi.'
        ),
        mc(
          'desmos_q2',
          'Desmos’da y = 3x - 4 va y = x + 6 grafiklari (5, 11) nuqtada kesishdi. 3x - 4 = x + 6 tenglamaning yechimi nechaga teng?',
          '\\text{Kesishish nuqtasi: } (5,\\; 11)',
          'x = 5',
          ['x = 11', 'x = 16', 'x = 6'],
          'Kesishish nuqtasi (x, y) = (5, 11) da birinchi son (x = 5) tenglama yechimi, ikkinchi son (y = 11) esa ikkala tomonning qiymati!'
        ),
        mc(
          'desmos_q3',
          'SAT testida 2(4p - 1) = 3p + 8 tenglama berilgan. Desmos grafikni xatosiz chizishi uchun nima deb kiritasiz?',
          '2(4p - 1) = 3p + 8',
          'y = 2(4x - 1) \\text{ va } y = 3x + 8',
          ['y = 2(4p - 1) \\text{ va } p = 8', 'p = 2(4x - 1)', 'y = 8p - 2'],
          'Desmos grafik chizish uchun asosiy o‘zgaruvchi sifatida x ni tushunadi; p o‘rniga x yozish kerak.'
        ),
        mc(
          'desmos_q4',
          'x^2 - 4x = 5 tenglama uchun Desmos’da y = x^2 - 4x va y = 5 chizilganda (-1, 5) va (5, 5) kesishish nuqtalari chiqdi. Tenglamaning musbat yechimi (x > 0) nechaga teng?',
          'x^2 - 4x = 5, \\quad x > 0',
          '5',
          ['-1', '0', '4'],
          'Ikkita kesishish nuqtasidan x-koordinatasi musbat bo‘lgani x = 5.'
        ),
        mcPlain(
          'desmos_q5',
          'Desmos’da tenglama ikki tomonining grafiklari (masalan, y = 3x + 7 va y = 3x - 2) parallel bo‘lib, umuman kesishmasa, bu nimani bildiradi?',
          'y = 3x + 7 \\quad \\text{va} \\quad y = 3x - 2',
          'Tenglamaning yechimi yo‘q (0 ta yechim)',
          [
            'Cheksiz ko‘p yechim bor',
            'Yechim x = 0 ga teng',
            'Desmos noto‘g‘ri hisobladi'
          ],
          'Grafiklarning kesishish nuqtasi bo‘lmasa, haqiqiy sonlarda yechim ham bo‘lmaydi.'
        ),
        mc(
          'desmos_q6',
          'Desmos kesishish usuli bilan \\frac{12}{x - 1} = 3 tenglamaning yechimini toping (y = \\frac{12}{x-1} va y = 3 kesishishi):',
          '\\frac{12}{x - 1} = 3',
          'x = 5',
          ['x = 3', 'x = 4', 'x = 1'],
          '12 / (x - 1) = 3 => x - 1 = 4 => x = 5. Grafiklar (5, 3) nuqtada kesishadi.'
        ),
        mcPlain(
          'desmos_q7',
          'Desmos’da y = |2x - 6| va y = 4 grafiklari chizilganda nechta nuqtada kesishadi va x yechimlarining yig‘indisi necha?',
          '|2x - 6| = 4',
          '2 ta nuqtada (x = 1 va x = 5), yig‘indi = 6',
          [
            '1 ta nuqtada (x = 5), yig‘indi = 5',
            '2 ta nuqtada (x = -1 va x = 5), yig‘indi = 4',
            'Kesishmaydi (0 ta yechim)'
          ],
          '2x - 6 = 4 => x = 5 va 2x - 6 = -4 => x = 1. Ikkita nuqtada kesishadi, 1 + 5 = 6.'
        ),
        mcPlain(
          'desmos_q8',
          '\\sqrt{x + 7} = x - 5 tenglamasi uchun Desmos’da y = \\sqrt{x+7} va y = x - 5 chizilsa, nechta kesishish nuqtasi ko‘rinadi (begona ildiz avtomatik chiqib ketadimi)?',
          '\\sqrt{x + 7} = x - 5',
          'Ha, faqat 1 ta kesishish nuqtasi (x = 9)',
          [
            '2 ta kesishish nuqtasi (x = 2 va x = 9)',
            'Kesishish nuqtasi yo‘q',
            '3 ta kesishish nuqtasi'
          ],
          'Desmos kvadratga ko‘tarishdagi xatodan (x = 2 begona ildizdan) qochadi — haqiqiy grafik faqat (9, 4) nuqtada kesishadi!'
        ),
        fb(
          'desmos_q9',
          'y = f(x) va y = g(x) grafiklari (a, b) nuqtada kesishsa, f(x) = g(x) tenglamaning yechimi:',
          'x = ',
          'a',
          '',
          ['a', 'b', 'a + b', '0'],
          'Kesishish nuqtasi (a, b) ning birinchi koordinatasi (x = a) tenglamaning yechimidir!'
        )
      ]
    }
  }
];

const ALL_VIDEO_QUIZ_UNITS = [
  {
    id: 'video_darslik',
    title: 'Video Darsliklar',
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
            📘 Nazariya • testdan oldin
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
            <p className="text-sm font-black text-[#0b7fb3]">📝 Tayyormisiz? Keyingi qadam — test.</p>
            <p className="text-xs font-bold text-gray-600 mt-1 leading-relaxed">
              Xato javob bersangiz ham dars to‘xtamaydi: to‘g‘ri javob ko‘rsatiladi va siz davom etasiz.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border-t-2 border-[#e5e5e5] p-4 shrink-0">
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-2">
          <Button3D variant="green" size="lg" className="flex-1" onClick={handleAck}>
            ✅ Tushundim — testga o‘tish
          </Button3D>
          <Button3D variant="white" size="lg" onClick={onClose}>
            ← Xaritaga qaytish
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
  { icon: '🗺️', title: '45 dars va xarita', text: 'Har dars 7 savol, tushuntirish va nazariya bilan.' },
  { icon: '🏫', title: 'Maktab rejimi', text: 'Kunlik baho, GPA va fan reytingi bir joyda.' },
  { icon: '📅', title: 'Chorak test', text: 'Unit 1–6 misollaridan 50 savollik aralash sinov.' }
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
      setErrorMsg("To‘g‘ri Gmail/email manzilini kiriting.");
      return;
    }

    if (mode === 'register') {
      if (name.trim().length < 2) {
        setErrorMsg("Ism kamida 2 ta harfdan iborat bo‘lishi kerak.");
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
    } else if (!password) {
      setErrorMsg("Parolni kiriting.");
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
            `Ro‘yxatdan o‘tish muvaffaqiyatli! ${res.email} pochtangizdagi tasdiqlash havolasini bosing yoki quyida «Mehmon sifatida kirish»ni tanlang.`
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
      setErrorMsg(err?.message || "Tizimga kirishda xatolik yuz berdi.");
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
                O‘yin kabi o‘qish
              </p>
            </div>
          </div>

          <h2 className="text-4xl font-black leading-tight text-gray-900">
            Matematikani <span className="text-[#1cb0f6]">kundalik</span> odatga aylantiring.
          </h2>
          <p className="mt-3 text-sm font-bold text-gray-500 max-w-md">
            Darslar, testlar, chorak imtihon va maktab baholari — bitta ilovada. Har to‘g‘ri javob uchun XP va olmos oling.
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
            <p className="text-xs font-bold text-gray-400 mt-1">Matematika • Testlar • Maktab baholari</p>
          </div>

          <div className="hidden lg:block mb-5">
            <h3 className="text-xl font-black text-gray-900">Xush kelibsiz!</h3>
            <p className="text-xs font-bold text-gray-400 mt-1">Davom etish uchun kiring yoki akkaunt yarating.</p>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black border mb-5 ${
              isCloud
                ? 'bg-blue-50 text-blue-700 border-blue-200'
                : 'bg-amber-50 text-amber-700 border-amber-200'
            }`}
          >
            <span>{isCloud ? '☁️' : '📴'}</span>
            <span>{isCloud ? 'Bulutli baza ulangan' : 'Bulut yo‘q — mehmon rejimi ishlaydi'}</span>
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
              Kirish
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => switchMode('register')}
              className={`py-2.5 rounded-xl font-black text-sm transition disabled:opacity-60 ${
                mode === 'register' ? 'bg-white text-[#2563eb] shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Ro‘yxatdan o‘tish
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
                    Ismingiz
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masalan: Shohjahon"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black uppercase text-gray-500 mb-1.5 tracking-wider">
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
              <label className="block text-[11px] font-black uppercase text-gray-500 mb-1.5 tracking-wider">
                Gmail manzil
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
                <label className="text-[11px] font-black uppercase text-gray-500 tracking-wider">Parol</label>
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="text-[11px] font-black text-[#1cb0f6] hover:underline"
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
                className={inputClass}
              />
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-[11px] font-black uppercase text-gray-500 mb-1.5 tracking-wider">
                  Parolni qayta kiriting
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Parolni takrorlang"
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
                  ? 'Yuklanmoqda...'
                  : mode === 'register'
                  ? 'Akkaunt yaratish'
                  : 'Tizimga kirish'}
              </Button3D>
            </div>
          </form>

          {/* Mehmon rejimi: akkaunt shart emas */}
          <div className="mt-5 pt-5 border-t-2 border-dashed border-gray-200">
            <Button3D variant="white" size="lg" onClick={handleGuest} className="w-full" disabled={submitting}>
              🚀 Mehmon sifatida kirish
            </Button3D>
            <p className="text-[11px] font-bold text-gray-400 text-center mt-2.5 leading-relaxed">
              Parol kerak emas. Natijalar shu brauzerda saqlanadi.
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
          {question.mathPlain ? "To‘g‘ri javobni tanlang" : "SAT Multiple Choice"}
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
          Formulani To‘ldiring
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
          {question.promptEn || question.question || "Atamalarni o‘zbekcha tarjimasi bilan juftlang:"}
        </h3>
        {question.promptEn && question.promptEn !== question.question && (
          <p className="text-sm font-bold text-gray-400 mt-1">{question.question}</p>
        )}
      </div>

      {mismatchHint && (
        <div className="p-3.5 rounded-2xl bg-[#fff0f0] border-2 border-[#ffb8b8] text-sm font-bold text-[#cc2929] flex items-start gap-2.5">
          <span className="text-lg leading-none">💡</span>
          <div>
            <p className="font-black">Mos kelmadi — Review ro‘yxatiga qo‘shildi!</p>
            <p className="text-xs text-gray-700 mt-0.5">
              To‘g‘ri tarjima: <span className="font-black text-gray-900">{mismatchHint.en}</span> ={" "}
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
          {en ? 'Explanation and correct solution' : 'Misol Tushuntirishi va To‘g‘ri Yechim'}
        </h4>
      </div>

      {isMC && (
        <div className="space-y-2 text-sm">
          {question.math && (
            <div className="p-2.5 bg-white rounded-xl border border-amber-200 flex items-center gap-2 flex-wrap">
              <span className="text-xs font-black text-gray-500 uppercase">{en ? 'Given:' : 'Berilgan:'}</span>
              <SafeMath tex={question.math} className="text-blue-700 font-extrabold" />
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {pickedOpt && (
              <div className="p-2.5 bg-[#fff0f0] border border-[#ffb8b8] rounded-xl">
                <span className="block text-[11px] font-black uppercase text-[#cc2929]">{en ? 'Your answer:' : 'Sizning javobingiz:'}</span>
                <div className="font-bold text-[#cc2929] mt-0.5">
                  {pickedOpt.isPlainText ? pickedOpt.text : <SafeMath tex={pickedOpt.text} />}
                </div>
              </div>
            )}
            {correctOpt && (
              <div className="p-2.5 bg-[#eff6ff] border border-[#93c5fd] rounded-xl">
                <span className="block text-[11px] font-black uppercase text-[#1d4ed8]">{en ? 'Correct answer:' : 'To‘g‘ri javob:'}</span>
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
              {en ? 'You picked:' : 'Siz tanladingiz:'} <SafeMath tex={selectedOption} />
            </p>
          )}
          <div className="p-3 bg-[#eff6ff] border border-[#93c5fd] rounded-xl flex flex-col items-center">
            <span className="text-[11px] font-black uppercase text-[#1d4ed8] self-start mb-1">
              {en ? 'Complete formula:' : 'To‘liq to‘g‘ri formula:'}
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
            {en ? 'Step-by-step explanation:' : 'Qadam-baqadam izoh:'}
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
        triggerKick("Boshqa tabga yoki boshqa ilovaga o‘tdingiz");
      }
    };

    const onWindowBlur = () => {
      if (blurTimer) clearTimeout(blurTimer);
      blurTimer = setTimeout(() => {
        if (!document.hasFocus() || document.visibilityState === 'hidden') {
          triggerKick("Imtihon oynasidan chiqib ketdingiz");
        }
      }, 150);
    };

    const onPageHide = () => {
      triggerKick("Sahifadan chiqib ketdingiz");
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
          Qat’iy Nazorat • Anti-Cheat Faol
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-800 mb-2">
          {lesson.title}
        </h2>
        <p className="text-sm font-bold text-gray-500 max-w-md mb-5">
          Haftalik 5 soatlik imtihon qoidalari bilan tanishing — boshlangandan so‘ng saytdan chiqish taqiqlanadi:
        </p>

        <div className="w-full max-w-md bg-red-50 border-2 border-red-200 rounded-2xl p-4 text-left space-y-2.5 mb-6 text-xs sm:text-sm font-bold text-gray-700">
          <p className="flex items-start gap-2">
            <span className="shrink-0">🚫</span>
            <span>Boshqa tabga o‘tsangiz, brauzerni minimallashtirsangiz yoki ChatGPT / Telegram / Kalkulyator kabi ilovaga chiqsangiz — <strong>testdan darhol chiqarilasiz!</strong></span>
          </p>
          <p className="flex items-start gap-2">
            <span className="shrink-0">🔒</span>
            <span>Chiqarib yuborilgan taqdirda ushbu haftalik 5 soatlik urinishingiz yopiladi va qayta kira olmaysiz.</span>
          </p>
          <p className="flex items-start gap-2">
            <span className="shrink-0">📝</span>
            <span>Jami {initialTotal} ta qiyin savol. Tayyor bo‘lsangiz boshlang!</span>
          </p>
        </div>

        <div className="w-full max-w-sm space-y-3">
          <Button3D variant="green" size="lg" onClick={() => setAntiCheatArmed(true)}>
            🛡️ Tushundim — Imtihonni Boshlash
          </Button3D>
          <Button3D variant="outline" size="lg" onClick={onClose}>
            ← Orqaga qaytish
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
          Anti-Cheating • Test To‘xtatildi
        </span>
        <h2 className="text-3xl font-black text-[#cc2929] mb-2">
          Imtihondan Chiqarildingiz!
        </h2>
        <p className="text-gray-600 font-bold max-w-md mb-5">
          Sabab: <span className="text-gray-900 font-black">{kickedOut.reason}</span>. Imtihon vaqtida saytdan chiqish taqiqlanganligi sababli bu haftalik urinishingiz bekor qilindi.
        </p>

        <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl px-6 py-4 mb-6 flex items-center gap-6">
          <div>
            <span className="block text-[10px] font-black uppercase text-gray-400">Ishlangan</span>
            <span className="text-2xl font-black text-gray-700">{kickedOut.answeredCount} / {initialTotal}</span>
          </div>
          <div className="h-8 w-0.5 bg-gray-200" />
          <div>
            <span className="block text-[10px] font-black uppercase text-gray-400">Olingan XP</span>
            <span className="text-2xl font-black text-[#ff4b4b]">0 XP</span>
          </div>
        </div>

        <div className="w-full max-w-sm">
          <Button3D variant="red" size="lg" onClick={onClose}>
            🗺️ Asosiy sahifaga qaytish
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
              ❤️ Jonlarni bepul tiklash (5 ❤️)
            </Button3D>
          )}
          <Button3D variant="outline" size="lg" onClick={onClose}>
            🗺️ Darsdan chiqish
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
          {isJumpFail ? "10/10 Sakrash Sharti Bajarilmadi" : "Yakuniy Sinovdan O‘tilmadi"}
        </span>
        <h2 className="text-3xl font-black text-gray-800 mb-2">
          {isJumpFail ? "Xato ketdi — sakrash to‘xtatildi!" : "Biroz kamlik qildi!"}
        </h2>
        <p className="text-gray-600 font-bold max-w-md mb-6">
          {isJumpFail
            ? `Sakrash imtihonida keyingi bo‘limni ochish uchun 10 ta savolning barchasini (10/10 — 0 xato) to‘g‘ri yechish shart. Siz ${examFailed.correct} ta to‘g‘ri javobdan keyin xato qildingiz.`
            : `Keyingi bo‘limni ochish uchun kamida ${examFailed.required}/${examFailed.total} to‘g‘ri javob kerak. Sizning natijangiz: ${examFailed.correct}/${examFailed.total}. Avvalgi darslarni takrorlab yana urinib ko‘ring!`}
        </p>

        <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl px-6 py-4 mb-6 flex items-center gap-6">
          <div>
            <span className="block text-[10px] font-black uppercase text-gray-400">Sizning natija</span>
            <span className="text-2xl font-black text-[#ff4b4b]">
              {examFailed.correct} / {examFailed.total}
            </span>
          </div>
          <div className="h-8 w-0.5 bg-gray-200" />
          <div>
            <span className="block text-[10px] font-black uppercase text-gray-400">Talab qilinadi</span>
            <span className="text-2xl font-black text-[#2563eb]">
              {examFailed.required} / {examFailed.total}
            </span>
          </div>
        </div>

        <div className="w-full max-w-sm space-y-3">
          {onPlayAnotherRound && (
            <Button3D variant="blue" size="lg" onClick={onPlayAnotherRound}>
              🔄 Yangi 10 savol bilan qayta urinish
            </Button3D>
          )}
          <Button3D variant="outline" size="lg" onClick={onClose}>
            🗺️ Darslarga qaytish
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
            ? "Tabriklaymiz! Yangi Bo‘lim Ochildi!"
            : isReviewMode
            ? "Review Yakunlandi!"
            : enTest
            ? "Test finished!"
            : "Dars Yakunlandi!"}
        </h2>
        <p className="text-gray-500 font-bold mb-2">
          {unlockedNewWorld
            ? "Siz sinovdan muvaffaqiyatli o‘tdingiz! Endi «Chuqur Algebra & SAT Pro» bo‘limi siz uchun to‘liq ochiq."
            : isReviewMode
            ? `Ajoyib! Siz ${initialTotal} ta xato savolni qayta ishlab tozaladingiz.`
            : enTest
            ? `You answered ${initialTotal} questions in «${lesson.title}».`
            : `Siz ${lesson.title} darsidagi ${initialTotal} ta mashqni bajardingiz!`}
        </p>
        {poolSize > initialTotal && (
          <p className="text-xs font-extrabold text-[#1cb0f6] bg-blue-50 px-3 py-1 rounded-full mb-5">
            Mavzu hovuzida {poolSize} ta savol bor — keyingisida yangilari tushadi!
          </p>
        )}

        {/* Stats Summary */}
        <div className="grid grid-cols-3 gap-3 mb-5 w-full max-w-md">
          <div className="bg-amber-50 border-2 border-amber-200 p-3.5 rounded-2xl">
            <span className="text-[11px] uppercase font-black text-amber-500">XP</span>
            <p className="text-xl sm:text-2xl font-black text-amber-600">+{lesson.xp}</p>
          </div>
          <div className="bg-sky-50 border-2 border-sky-200 p-3.5 rounded-2xl">
            <span className="text-[11px] uppercase font-black text-[#1cb0f6]">{enTest ? 'Gems' : 'Olmos'}</span>
            <p className="text-xl sm:text-2xl font-black text-[#1cb0f6]">+{gemsEarned} 💎</p>
          </div>
          <div className="bg-blue-50 border-2 border-blue-200 p-3.5 rounded-2xl">
            <span className="text-[11px] uppercase font-black text-blue-500">{enTest ? 'Accuracy' : 'Aniqlik'}</span>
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
                🏁 Haftalik Liga Poygasi
              </span>
              <span className="text-xs font-black px-2 py-0.5 rounded-full bg-white border border-gray-200 text-gray-700">
                #{raceOutcome.newRank}-o‘rin
              </span>
            </div>

            {raceOutcome.overtaken && raceOutcome.overtaken.length > 0 ? (
              <p className="text-sm font-black text-[#1d4ed8]">
                🚀 Qoyil! Siz {raceOutcome.overtaken.slice(0, 2).map(u => `${u.avatar} ${u.name}`).join(', ')}
                {raceOutcome.overtaken.length > 2 ? ` va yana ${raceOutcome.overtaken.length - 2} kishi` : ''}dan o‘zib ketib,{' '}
                {raceOutcome.newRank}-o‘ringa ko‘tarildingiz!
              </p>
            ) : raceOutcome.newRank === 1 ? (
              <p className="text-sm font-black text-[#1d4ed8]">
                👑 Siz 1-o‘rindasiz!
                {raceOutcome.secondPlace
                  ? ` ${raceOutcome.secondPlace.avatar} ${raceOutcome.secondPlace.name} dan +${raceOutcome.secondPlace.xpLead} XP oldindasiz!`
                  : ''}
              </p>
            ) : (
              <p className="text-sm font-black text-[#0369a1]">
                📊 Siz hozir {raceOutcome.newRank}-o‘rindasiz — poygada faol oldinga intilyapsiz!
              </p>
            )}

            {raceOutcome.nextTarget && (
              <p className="text-xs font-bold text-gray-600">
                🎯 Keyingi o‘rin ({raceOutcome.nextTarget.rank}-o‘rin — {raceOutcome.nextTarget.avatar}{' '}
                {raceOutcome.nextTarget.name}) uchun yana{' '}
                <span className="font-black text-[#1cb0f6]">{raceOutcome.nextTarget.xpNeeded} XP</span> kerak!
              </p>
            )}

            {onOpenLeaderboard && (
              <button
                type="button"
                onClick={onOpenLeaderboard}
                className="text-xs font-black text-[#1cb0f6] hover:underline pt-0.5 inline-block"
              >
                🏆 Umumiy reytingni ko‘rish →
              </button>
            )}
          </div>
        )}

        <div className="w-full max-w-sm space-y-3">
          {unlockedNewWorld && onOpenWorld2 && (
            <Button3D variant="green" size="lg" onClick={onOpenWorld2}>
              🔥 «Chuqur Algebra & SAT Pro» ga O‘tish
            </Button3D>
          )}
          {!unlockedNewWorld && onPlayAnotherRound && (
            <Button3D variant="blue" size="lg" onClick={onPlayAnotherRound}>
              🔄 Yana {initialTotal} ta yangi savol
            </Button3D>
          )}
          <Button3D variant={unlockedNewWorld ? "outline" : "green"} size="lg" onClick={onClose}>
            {enTest ? 'Continue' : 'Davom Etish'}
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
            } else if (confirm(enTest ? "Leave the test? Your current result will not be saved." : "Darsdan chiqmoqchimisiz? Joriy natijalar saqlanmaydi.")) {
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
              <h3 className="text-lg font-black text-gray-800">Imtihondan chiqmoqchimisiz?</h3>
              <p className="text-xs font-bold text-gray-500">
                Diqqat! Imtihon boshlangandan keyin tark etsangiz, bu haftalik urinishingiz bekor qilinadi va qayta kira olmaysiz!
              </p>
              <div className="flex gap-2">
                <Button3D variant="outline" size="sm" onClick={() => setShowInDomExitConfirm(false)} className="flex-1">
                  Davom etish
                </Button3D>
                <Button3D
                  variant="red"
                  size="sm"
                  onClick={() => {
                    onAntiCheatKick?.(lesson.id, {
                      reason: "Imtihondan muddatidan oldin chiqib ketdingiz",
                      answeredCount: statsRef.current.total,
                      correctCount: statsRef.current.correct
                    });
                    onClose();
                  }}
                  className="flex-1"
                >
                  Ha, chiqish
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
            title="Sayt/oynadan chiqsangiz imtihon bekor qilinadi"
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
            {isJumpStrict ? '⚡ 10/10 Shart' : '🏆 Sinov: ≥8/10'}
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
                    {enTest ? 'Correct!' : 'Ajoyib! To‘g‘ri javob!'}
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
                      ? "Xato ketdi! Sakrash testi uchun 10/10 shart."
                      : isExamMode
                      ? "Xato javob! Keyingi imtihon savoliga o‘tamiz."
                      : enTest
                      ? "Wrong answer. The question comes back at the end."
                      : "Xato javob! Dars oxirida qayta chiqadi."}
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
              {enTest ? 'Check' : 'Tekshirish'}
            </Button3D>
          ) : (
            <Button3D
              variant={answerStatus === "correct" ? "green" : "red"}
              size="md"
              onClick={handleContinue}
              className="ml-auto shrink-0"
            >
              {isJumpStrict && answerStatus === "wrong"
                ? (enTest ? "See result" : "Natijani ko‘rish")
                : (enTest ? "Continue" : "Davom Etish")}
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
              {isDesmos ? '📈 Digital SAT Desmos Bo‘limi' : '🎬 Matematika Video Darsliklar'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black">
              {isDesmos ? 'Desmos Grafik Kalkulyatori' : 'SAT Math Video Darsliklar'}
            </h2>
            <p className="text-xs sm:text-sm font-bold text-white/90 max-w-2xl">
              {isDesmos
                ? 'Digital SAT Math imtihonida Desmos yordamida tenglamalarni grafik kesishish nuqtalari orqali soniyalarda yechishni o‘rganing va test bilan mustahkamlang.'
                : 'Har bir mavzuning video darsligini tomosha qiling, asosiy qoidalarni ko‘rib chiqing va darhol mavzuga oid SAT testini yechib XP & olmos yig‘ing.'}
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
                      ✅ Test topshirilgan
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
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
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
                <span>YouTube’da to‘liq ekranda ochish</span>
              </a>

              {item.desmosCalculatorUrl && (
                <a
                  href={item.desmosCalculatorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-[#ddf4ff] text-[#1899d6] border border-[#84d8ff] text-xs font-black hover:bg-[#cbeeff] transition flex items-center gap-1.5"
                >
                  <span>🧮</span>
                  <span>Rasmiy Digital SAT Desmos Kalkulyatorini Ochish</span>
                </a>
              )}
            </div>

            {/* Key Notes / Cheat-Sheet */}
            {Array.isArray(item.keyNotes) && item.keyNotes.length > 0 && (
              <div className="p-5 sm:p-6 space-y-3 border-b border-gray-100">
                <h4 className="text-xs font-black uppercase tracking-wider text-gray-400">
                  📌 Videodagi Asosiy Qoidalar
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
                    ? '🎯 Endi video bo‘yicha testni yeching!'
                    : '1-qadam: Videoni ko‘rib bo‘lgach, pastdagi tugmani belgilang'}
                </p>
                <p className="text-xs font-bold text-gray-500">
                  {item.lesson.sessionSize} ta amaliy SAT savol • +{item.lesson.xp} XP • +{item.lesson.gemsEarned} 💎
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
                    <span>{isWatched ? 'Video ko‘rildi' : 'Videoni ko‘rib bo‘ldim'}</span>
                  </button>
                )}

                <Button3D
                  variant={isDesmos ? 'blue' : 'green'}
                  size="md"
                  disabled={!isWatched}
                  onClick={() => onStartQuiz(item.lesson)}
                >
                  {isDone
                    ? '🔁 Testni qayta yechish'
                    : isWatched
                    ? '📝 Testni boshlash'
                    : '🔒 Avval videoni ko‘ring'}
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
    { key: 'ALL', label: `Barchasi (${TROPHIES_CATALOG.length})` },
    { key: 'mis', label: 'Mis' },
    { key: 'bronza', label: 'Bronza' },
    { key: 'kumush', label: 'Kumush' },
    { key: 'oltin', label: 'Oltin' },
    { key: 'yoqut', label: 'Yoqut' },
    { key: 'zumrad', label: 'Zumrad' },
    { key: 'olmos_afsona', label: 'Olmos & Afsona' }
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
      setAvatarMsg(`✨ Avatar ${av} ga o‘zgartirildi!`);
    } catch (err) {
      setAvatarMsg(err?.message || 'Avatarni o‘zgartirib bo‘lmadi.');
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
                <h2 className="text-2xl sm:text-3xl font-black text-gray-800">Kuboklar Yo‘li</h2>
                {currentTrophy && <TrophyBadgePill gems={gems} />}
              </div>
              <p className="text-xs sm:text-sm font-bold text-gray-600 mt-1">
                {currentTrophy
                  ? `Sizning joriy unvoningiz: ${currentTrophy.name} (${unlockedCount} / ${TROPHIES_CATALOG.length} pog‘ona)`
                  : `Hozircha 0 / ${TROPHIES_CATALOG.length} pog‘ona — 60 💎 ga yetishingiz bilan Oddiy Mis kubogi avtomatik beriladi!`}
              </p>
              <p className="text-[11px] font-bold text-gray-400 mt-0.5">
                Olmoslaringiz sarflanmaydi: har bir belgilangan miqdorga yetganingizda kubogingiz avtomatik 1 pog‘ona ko‘tariladi!
              </p>
            </div>
          </div>

          <div className="bg-white border-2 border-[#7dd3fc] rounded-2xl px-4 py-2.5 flex items-center gap-2.5 shadow-sm">
            <span className="text-2xl">💎</span>
            <div>
              <span className="block text-[10px] font-black uppercase text-gray-400 tracking-wider">Yig‘ilgan Olmos</span>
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
                  Keyingi pog‘ona ({nextTrophy.rankIndex}/25): {nextTrophy.name} — {nextTrophy.requiredGems.toLocaleString()} 💎
                </p>
                <p className="text-[11px] font-bold text-amber-700">
                  Yana {(nextTrophy.requiredGems - gems).toLocaleString()} 💎 yig‘sangiz avtomatik ko‘tarilasiz!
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
            👑 Qoyil! Siz barcha {TROPHIES_CATALOG.length} ta oliy kubok pog‘onasining eng cho‘qqisiga chiqdingiz!
          </div>
        )}
      </div>

      {/* Free Avatar Switcher */}
      <div className="bg-white rounded-3xl border-2 border-gray-200 p-4 sm:p-5 space-y-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-500">
            🎭 Profil Avataringiz (Bepul almashtiring)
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
                    {trophy.rankIndex}-pog‘ona • {tier.label}
                  </span>
                  {isCurrent ? (
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-[#2563eb] text-white">
                      👑 Joriy daraja
                    </span>
                  ) : isUnlocked ? (
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-blue-600 text-white">
                      ✓ Ochilgan
                    </span>
                  ) : (
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                      🔒 Qulfda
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
                    💎 {trophy.requiredGems.toLocaleString()} olmosda ochiladi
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
            Tabriklaymiz, Chempion!
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-800">
            Musobaqa Sovrini Keldi!
          </h2>
          <p className="text-xs sm:text-sm font-bold text-gray-500 mt-1">
            Quyidagi mukofotlar hisobingizga muvaffaqiyatli qo‘shildi:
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
                      {isMonthly ? '👑 Oylik Musobaqa' : '⚡ Haftalik Liga'} • {r.rank}-o‘rin
                    </p>
                    <p className="text-[11px] font-bold text-gray-500">
                      Davr: {r.periodKey} • {r.scoreXp || 0} XP bilan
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
          Jami qo‘shildi:{' '}
          {totalGems > 0 && <span className="text-[#1cb0f6]">+{totalGems} 💎 Olmos</span>}
          {totalGems > 0 && totalHearts > 0 && ' va '}
          {totalHearts > 0 && <span className="text-[#ff4b4b]">+{totalHearts} ❤️ Yurakcha</span>}
          {' — Olmoslaringiz kubok darajangizni avtomatik ko‘taradi!'}
        </div>

        <Button3D variant="green" size="lg" disabled={claiming} onClick={handleClose}>
          {claiming ? 'Tasdiqlanmoqda...' : '🎉 Ajoyib! Qabul qildim'}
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
      alert('Bu fan uchun darslik hali qo‘shilmagan. Tez orada qo‘shiladi.');
      return;
    }
    if (!link.hasLessons) {
      alert('Bu fan uchun darslik tez orada qo‘shiladi. Hozir testini yechishingiz mumkin.');
      return;
    }
    onStartLesson(link.topicId);
  };

  const openTest = (subjectId) => {
    const link = getSubjectLink(subjectName(subjectId));
    if (!link) {
      alert('Bu fan uchun test hali qo‘shilmagan. Tez orada qo‘shiladi.');
      return;
    }
    onOpenTopic(link.topicId, 'tests');
  };

  return (
    <div className="space-y-6 pb-16">
      <header className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-800">🏫 Maktab rejimi</h1>
        <p className="text-xs sm:text-sm font-bold text-gray-500">
          Har kuni bahongizni kiriting. GPA va qaysi fan sust yoki kuchli ekanini sayt o‘zi hisoblaydi.
        </p>
      </header>

      {/* GPA kartalari */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-4">
          <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">Bu oy GPA</p>
          <p className={`text-3xl font-black ${gpaTone(monthGpa)}`}>{gpaText(monthGpa)}</p>
          <p className="text-[11px] font-bold text-gray-400">{monthGpa ? '5.00 shkalada' : 'Hali baho yo‘q'}</p>
        </div>
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-4">
          <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">Chorak GPA</p>
          <p className={`text-3xl font-black ${gpaTone(quarterGpa)}`}>{gpaText(quarterGpa)}</p>
          <p className="text-[11px] font-bold text-gray-400">{quarterGpa ? '5.00 shkalada' : 'Hali baho yo‘q'}</p>
        </div>
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-4">
          <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">Baho kiritildi</p>
          <p className="text-3xl font-black text-gray-800">{data.grades.length}</p>
          <p className="text-[11px] font-bold text-gray-400">jami baho</p>
        </div>
      </section>

      {/* Bugungi baholar */}
      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <h2 className="text-sm font-black text-gray-800">📅 Baho kiritish</h2>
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
          <span className="text-[11px] font-black uppercase tracking-wider text-gray-400">Baho:</span>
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
              {gradeDate} kuni kiritilgan baholar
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
          <h2 className="text-sm font-black text-gray-800">📊 Fan reytingi (chorak)</h2>
          {weakest && (
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-red-100 text-[#cc2929] border border-red-300">
              ⚠️ Sust: {weakest.name}
            </span>
          )}
          {strongest && weakest && strongest.id !== weakest.id && (
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-blue-100 text-[#1d4ed8] border border-blue-300">
              💪 Kuchli: {strongest.name}
            </span>
          )}
        </div>

        {stats.length === 0 ? (
          <p className="text-xs font-bold text-gray-400">Hali baho yo‘q. Yuqorida birinchi bahoni kiriting.</p>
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
        <h2 className="text-sm font-black text-gray-800">📚 Uy ishlari</h2>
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
            placeholder="Vazifa: masalan 2-bob, 15-mashq"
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
          <p className="text-xs font-bold text-gray-400">Hali vazifa yo‘q.</p>
        )}

        <div className="space-y-2">
          {pendingHomework.map((h) => (
            <div key={h.id} className="border-2 border-gray-200 rounded-xl p-3 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-black text-gray-800">{h.title}</p>
                  <p className="text-[11px] font-bold text-gray-400">
                    {subjectName(h.subjectId)} • muddat: {h.due}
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
                  📖 O‘rganish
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
                  ✅ Bajarildi
                </button>
              </div>
            </div>
          ))}
        </div>

        {doneHomework.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-[11px] font-black uppercase tracking-wider text-gray-400">Bajarilgan</p>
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
                  Qaytarish
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Fanlar boshqaruvi */}
      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <h2 className="text-sm font-black text-gray-800">🧩 Fanlar</h2>
        <p className="text-[11px] font-bold text-gray-400">
          Fan qo‘shish va o‘chirish. O‘chirilgan fanning eski baholari saqlanadi.
        </p>
        <div className="flex gap-2">
          <input
            type="text"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submitSubject();
            }}
            placeholder="Yangi fan nomi"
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
                title="Fan o‘chirish"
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
        <h1 className="text-2xl sm:text-3xl font-black text-gray-800">⚙️ Sozlamalar</h1>
        <p className="text-xs sm:text-sm font-bold text-gray-500">Til, ko‘rinish, ovoz va akkaunt shu yerda.</p>
      </header>

      <section className="bg-white border-2 border-gray-200 rounded-2xl px-4 py-1">
        <SettingRow title="Savol tili" note="Test va darsdagi topshiriq tili (EN / UZ)">
          <div className="flex gap-1.5">
            <Choice active={vocabLang !== 'uz'} onClick={() => onChangeVocabLang('en')}>
              🇬🇧 EN
            </Choice>
            <Choice active={vocabLang === 'uz'} onClick={() => onChangeVocabLang('uz')}>
              🇺🇿 UZ
            </Choice>
          </div>
        </SettingRow>

        <SettingRow title="Test oynasi tili" note="Test savollari va tugmalari tili">
          <div className="flex gap-1.5">
            <Choice active={testLang === 'en'} onClick={() => onChangeTestLang('en')}>
              ENG
            </Choice>
            <Choice active={testLang === 'uz'} onClick={() => onChangeTestLang('uz')}>
              UZB
            </Choice>
          </div>
        </SettingRow>

        <SettingRow title="Ko‘rinish" note="Yorug‘ yoki tungi rejim">
          <div className="flex gap-1.5">
            <Choice active={theme !== 'dark'} onClick={() => onChangeTheme('light')}>
              ☀️ Yorug‘
            </Choice>
            <Choice active={theme === 'dark'} onClick={() => onChangeTheme('dark')}>
              🌙 Tungi
            </Choice>
          </div>
        </SettingRow>

        <SettingRow title="Ovoz" note="To‘g‘ri va xato javob tovushlari">
          <Choice active={!!soundOn} onClick={onToggleSound}>
            {soundOn ? '🔊 Yoniq' : '🔇 O‘chiq'}
          </Choice>
        </SettingRow>
      </section>

      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <h2 className="text-sm font-black text-gray-800">🏫 Maktab rejimi</h2>
        <p className="text-[11px] font-bold text-gray-400">
          Kunlik baholar, GPA, fan reytingi va uy ishlari shu rejimda.
        </p>
        <button
          type="button"
          onClick={onOpenSchool}
          className="px-4 py-2.5 rounded-xl font-black text-[11px] uppercase tracking-wider text-white bg-[#2563eb] shadow-[0_4px_0_#1d4ed8] active:translate-y-1 active:shadow-none"
        >
          🏫 Maktab rejimini ochish
        </button>
      </section>

      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <h2 className="text-sm font-black text-gray-800">👤 Akkaunt</h2>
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
          🚪 Akkauntdan chiqish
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
  const realTopics = (subject.topics || []).filter(t => t.available || t.name !== 'Tez orada');
  const comingSoonNote = realTopics.length === 0 ? ((subject.topics || [])[0] || {}).subtitle || 'Tez orada' : null;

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
            <span className="block text-[10px] font-black uppercase tracking-widest text-gray-400">Fan</span>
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
            <span className="block text-[10px] font-black uppercase tracking-widest text-gray-400">Mavzu</span>
            <span className="block text-[13px] font-black text-gray-800 truncate">
              {topic ? topic.name : 'Tanlang'}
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
                    {t.available ? t.subtitle : 'Tez orada'}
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
                  : '🔒 Yopiq'}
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
                  ? `🟢 OCHIQ • ${activeWeeklyWindow.closesInText}`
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
              <span>Keyingi SAT va maktab fanlari (Registon, Fizika, Kimyo, English...) muntazam qo‘shilib boradi</span>
            </span>
            <span className="shrink-0 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-gray-200 text-gray-500">
              Tez kunda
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
                Keyingi Daraja • {WORLD2_INFO.title}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-800">
                «{WORLD2_INFO.title}» Bo‘limini Ochish Uchun Sinovdan O‘ting!
              </h2>
              <p className="text-xs sm:text-sm font-bold text-gray-600 mt-1">
                Bu bo‘limda sizni chuqurlashtirilgan 5 ta Unit (30 dars, 300 ta test) kutmoqda. Uni ochishning 2 ta yo‘li bor:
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
                  1-yo‘l • Bosqichma-bosqich
                </span>
                <h3 className="font-black text-lg text-gray-800 mt-1">
                  45 ta dars + Yakuniy Sinov
                </h3>
                <p className="text-xs font-bold text-gray-500 mt-1">
                  «{WORLD1_INFO.title}» dagi barcha 45 ta darsni tugatib, yakuniy imtihondan kamida 8/10 oling (o‘ta olmasangiz qayta topshirish mumkin).
                </p>
                <div className="mt-3">
                  <div className="flex justify-between text-[11px] font-black text-gray-500 mb-1">
                    <span>{WORLD1_INFO.title} jarayoni</span>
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
                  🏆 Yakuniy Sinovni Topshirish (8/10)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectWorld(1)}
                  className="w-full py-3 px-4 rounded-2xl bg-blue-50 hover:bg-blue-100 text-[#1d4ed8] border-2 border-[#93c5fd] font-black text-xs sm:text-sm transition"
                >
                  🗺️ {WORLD1_INFO.title} ga qaytish ({world1Stats.remainingCount} dars qoldi)
                </button>
              )}
            </div>

            {/* Path B: Strict 10/10 Jump Ahead Test */}
            <div className="bg-white rounded-2xl border-2 border-purple-300 p-5 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[11px] font-black uppercase text-purple-700 tracking-wider">
                  2-yo‘l • Tezkor Sakrash
                </span>
                <h3 className="font-black text-lg text-gray-800 mt-1">
                  ⚡ 10/10 Test Bilan Sakrash
                </h3>
                <p className="text-xs font-bold text-gray-500 mt-1">
                  Agar «{WORLD1_INFO.title}» mavzularini allaqachon yaxshi bilsangiz, 7 ta Unitdan aralash 10 ta savol yeching.{' '}
                  <span className="text-purple-700 font-black">Qat’iy shart: 10/10 (0 ta xato)!</span>
                </p>
              </div>

              {onStartJumpExam && (
                <button
                  type="button"
                  onClick={onStartJumpExam}
                  className="w-full py-3 px-4 rounded-2xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_0_#5b21b6] active:translate-y-1 active:shadow-none transition"
                >
                  ⚡ Hozir 10/10 Sakrash Testi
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
          <p className="font-black text-lg text-gray-800">{WORLD2_INFO.title} (300 ta masala) yuklanmoqda...</p>
          <p className="text-xs font-bold text-gray-400">
            Alohida fayl faqat siz kirganingizda yuklanadi — bu sayt tezligini saqlab qoladi!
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
            🔄 Qayta yuklash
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
                1 Haftalik Sikl • 5 Soatlik Katta Imtihon
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-800">
                Haftalik 30 Savollik Imtihon Hali Ochilmadi!
              </h2>
              <p className="text-xs sm:text-sm font-bold text-gray-600 mt-1">
                Haftalik reyting sikli yakuniga yetganda imtihon atigi <strong>5 soatga</strong> ochiladi — barcha o‘quvchilar bir vaqtda kuch sinashadi.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border-2 border-[#bfdbfe] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-400 block">
                Imtihon ochilishiga qoldi:
              </span>
              <span className="text-2xl sm:text-3xl font-black text-[#2563eb]">
                ⏳ {activeWeeklyWindow.opensInText}
              </span>
            </div>
            <div className="text-left sm:text-right">
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-400 block">
                Ochilish vaqti (Toshkent UTC+5)
              </span>
              <span className="text-xs sm:text-sm font-black text-gray-800">
                🗓️ {activeWeeklyWindow.windowLabel}
              </span>
            </div>
          </div>

          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 space-y-1.5">
            <h3 className="text-sm font-black text-[#cc2929] flex items-center gap-2">
              <span>🛡️</span>
              <span>Qat’iy Anti-Cheating Qoidasi (Esda tuting!)</span>
            </h3>
            <p className="text-xs font-bold text-gray-700 leading-relaxed">
              Imtihon ochilgach testni boshlaganingizdan keyin <strong>sayt ichidan chiqib ketsangiz</strong> (boshqa tab ochish, Google/ChatGPT ga o‘tish, Telegram yoki boshqa ilovani ochish), tizim sizni <strong>darhol testdan chiqarib yuboradi</strong> va bu haftalik imkoniyatingiz bekor qilinadi!
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onSelectWorld(1)}
              className="px-6 py-3 rounded-2xl bg-[#2563eb] hover:bg-[#3b82f6] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_0_#1d4ed8] active:translate-y-1 active:shadow-none transition"
            >
              🌱 Ungacha Algebra Asoslarida Tayyorlanish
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
          <p className="font-black text-lg text-gray-800">{PRO30_INFO.title} yuklanmoqda...</p>
          <p className="text-xs font-bold text-gray-400">
            30 ta qiyin SAT/Kitob masalasi tayyorlanmoqda!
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
            🔄 Qayta yuklash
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
                    ? `IMTIHON OCHIQ! Yopilishiga: ${activeWeeklyWindow.closesInText} qoldi`
                    : `${isWorld2View ? WORLD2_INFO.title : courseLabel}: ${doneCount} / ${totalNodes} bosqich tugallandi`}
                </p>
                <p className="text-[11px] font-bold text-gray-500">
                  {isPro30View
                    ? '🛡️ Anti-Cheat faol: sayt/oynadan chiqsangiz testdan darhol chiqarilasiz!'
                    : 'Darslar bosqichma-bosqich ochiladi • Har tugmada mavzudan random savollar tushadi'}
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
                          {unitCompletedCount} / {unit.lessons.length} bosqich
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
                            {isKickedThisWeek
                              ? "Chetlatilgan"
                              : isDoneThisWeek
                              ? "Topshirildi"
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
                            : `${lesson.subtitle} • ${sessionCount} / ${lesson.questions?.length || 0} savol`}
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
                    ? `«${WORLD2_INFO.title}» Bo‘limi Ochiq!`
                    : `Keyingi Daraja → ${WORLD2_INFO.title}`}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-gray-500 max-w-lg mx-auto mt-1">
                  {world2Unlocked
                    ? `Siz «${WORLD2_INFO.title}» bo‘limini ochgansiz — kublar, kvadratlar ayirmasi va kasrlar bo‘yicha 300 ta testga o‘ting!`
                    : world1Stats.allLessonsDone
                    ? `Barcha 45 ta dars tugadi! Endi Yakuniy Sinovdan kamida 8/10 olib «${WORLD2_INFO.title}» bo‘limini oching!`
                    : `Barcha 45 ta darsni tugating (yana ${world1Stats.remainingCount} ta qoldi) yoki mavzularni bilsangiz 10/10 Sakrash Testi bilan keyingi bo‘limga o‘ting!`}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {world2Unlocked ? (
                  <button
                    type="button"
                    onClick={() => onSelectWorld(2)}
                    className="px-6 py-3 rounded-2xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-black text-sm uppercase tracking-wider shadow-[0_4px_0_#5b21b6] active:translate-y-1 active:shadow-none transition"
                  >
                    🔥 «{WORLD2_INFO.title}» ga O‘tish
                  </button>
                ) : (
                  <>
                    {world1Stats.allLessonsDone && onStartGateExam && (
                      <button
                        type="button"
                        onClick={onStartGateExam}
                        className="px-5 py-3 rounded-2xl bg-[#2563eb] hover:bg-[#3b82f6] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_0_#1d4ed8] active:translate-y-1 active:shadow-none transition"
                      >
                        🏆 Yakuniy Sinov (8/10)
                      </button>
                    )}
                    {onStartJumpExam && (
                      <button
                        type="button"
                        onClick={onStartJumpExam}
                        className="px-5 py-3 rounded-2xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_0_#5b21b6] active:translate-y-1 active:shadow-none transition"
                      >
                        ⚡ 10/10 Test Bilan Sakrash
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
function GlossaryView({ units = [], onStartQuiz, heading = "Matematik Lug‘at" }) {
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
            Kitobdagi {units.length} ta bo‘lim bo‘yicha {glossaryItems.length} ta termin
          </p>
        </div>
        <span className="text-4xl">📖</span>
      </div>

      {onStartQuiz && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-[#ddf4ff] to-[#eff6ff] border-2 border-[#84d8ff] flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
          <div>
            <h3 className="font-black text-lg text-gray-800">Lug‘at testi</h3>
            <p className="text-xs sm:text-sm font-bold text-gray-500 mt-0.5">
              {selectedUnits.length === 0
                ? `Barcha mavzulardan (${selectedItems.length} ta so‘z)`
                : `Tanlangan: ${selectedUnits.join(', ')} (${selectedItems.length} ta so‘z)`}
              {' • '}10 ta savol • har bir to‘g‘ri javob uchun +2 XP
            </p>
            <p className="text-[11px] font-bold text-gray-400 mt-1">
              Avval pastdagi mavzuni tanlang, keyin test faqat shu mavzudan tuziladi.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onStartQuiz(selectedUnits)}
            disabled={selectedItems.length < 4}
            className="shrink-0 px-5 py-3 rounded-2xl bg-[#2563eb] hover:bg-[#3b82f6] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_0_#1d4ed8] active:translate-y-1 active:shadow-none transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            📝 Testni boshlash
          </button>
        </div>
      )}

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
        <h2 className="text-3xl font-black text-gray-800">Sinfdoshlar va Musobaqa</h2>
        <p className="text-gray-500 font-semibold text-sm">
          Haqiqiy sinfdoshlar va jonli sun’iy raqiblar bilan poyga — dars ishlab o‘zib keting va kubogingizni ko‘taring!
        </p>

        <div className="flex items-center justify-center gap-2 pt-1 flex-wrap">
          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="px-4 py-1.5 rounded-xl bg-white border-2 border-gray-200 hover:bg-gray-50 text-xs font-black text-[#1cb0f6] shadow-sm transition disabled:opacity-50"
            >
              {loading ? "Yangilanmoqda..." : "🔄 Reytingni yangilash"}
            </button>
          )}
          {onOpenTrophies && (
            <button
              type="button"
              onClick={onOpenTrophies}
              className="px-4 py-1.5 rounded-xl bg-amber-50 border-2 border-amber-300 hover:bg-amber-100 text-xs font-black text-amber-700 shadow-sm transition"
            >
              🏅 Kuboklar Yo‘li (25 daraja)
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
              ⚙️ Raqiblar: {rivalsEnabled ? `${activePace.label}` : 'O‘chirilgan'}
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
                <span>Sun’iy Raqiblar Poygasi Sozlamalari</span>
              </h3>
              <p className="text-xs font-bold text-gray-500 mt-0.5">
                Raqiblar xuddi siz kabi 5 ta ❤️ yurak limiti bilan kun davomida bosqichma-bosqich ishlaydi (haqiqiy bazaga yozilmaydi).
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
              {rivalsEnabled ? '✓ Yoqilgan' : '✕ O‘chirilgan'}
            </button>
          </div>

          {rivalsEnabled && (
            <div className="space-y-2 pt-1 border-t border-gray-100">
              <p className="text-[11px] font-black uppercase tracking-wider text-gray-400">
                Raqiblar tezligi / qiyinlik darajasi:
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
          ⚡ Haftalik Liga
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
          👑 Oylik Musobaqa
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
          🏅 Barcha Vaqt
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
                {leagueTab === 'monthly' ? '👑 Oylik Katta Musobaqa Sovrinlari' : '⚡ Haftalik Liga Sovrinlari'}
              </h3>
              <p className="text-xs font-bold text-gray-500">
                {leagueTab === 'monthly'
                  ? 'Har oyning 1-sanasida Top-5 g‘oliblar avtomatik taqdirlanadi!'
                  : 'Har dushanba 00:00 da Top-5 g‘oliblarga sovrin tushadi!'}
              </p>
            </div>
            <span className="px-3 py-1 rounded-xl bg-white border border-gray-200 text-xs font-black text-gray-700 shadow-xs">
              ⏳ Tugashiga: {leagueTab === 'monthly' ? countdowns.monthlyRemaining : countdowns.weeklyRemaining}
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
                  {p.rank}-o‘rin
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
                  Siz hozir {raceInsight.myRank}-o‘rindasiz{' '}
                  <span className="text-xs font-extrabold text-gray-400">
                    ({raceInsight.totalCount} ishtirokchi ichida)
                  </span>
                </p>
                {raceInsight.aboveEntry ? (
                  <p className="text-xs sm:text-sm font-bold text-[#0369a1]">
                    🎯 Keyingi o‘ringa ({raceInsight.aboveRank}-o‘rin —{' '}
                    <span className="font-black">{raceInsight.aboveEntry.avatar} {raceInsight.aboveEntry.name}</span>) chiqish uchun yana{' '}
                    <span className="font-black text-[#1cb0f6]">{raceInsight.xpToOvertake} XP</span> kerak (~{Math.max(1, Math.ceil(raceInsight.xpToOvertake / 15))} ta dars)!
                  </p>
                ) : raceInsight.belowEntry ? (
                  <p className="text-xs sm:text-sm font-bold text-[#1d4ed8]">
                    🔥 Peshqadamlik sizda! Eng yaqin raqib{' '}
                    <span className="font-black">{raceInsight.belowEntry.avatar} {raceInsight.belowEntry.name}</span> dan{' '}
                    <span className="font-black">+{raceInsight.xpLeadOverBelow} XP</span> oldindasiz!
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
                🔥 Qiyin tempga o‘tish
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
                <span>Siz: {raceInsight.myXp} XP</span>
                <span>{raceInsight.aboveEntry.name}: {raceInsight.aboveXp} XP</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Rankings Table */}
      {loading && sortedEntries.length === 0 ? (
        <div className="bg-white rounded-3xl border-2 border-gray-100 p-8 text-center text-gray-400 font-bold">
          Sinfdoshlar ro‘yxati yuklanmoqda...
        </div>
      ) : sortedEntries.length === 0 ? (
        <div className="bg-white rounded-3xl border-2 border-gray-100 p-8 text-center text-gray-400 font-bold">
          Hozircha reytingda o‘quvchilar yo‘q. Dars ishlab birinchi o‘rinni egallang!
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
                        Siz
                      </span>
                    )}
                    {user.isRival && (
                      <span
                        className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                          user.isActiveNow
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                        title={user.title || "Sun'iy raqib"}
                      >
                        {user.isActiveNow ? '🟢 Darsda' : '🤖 Raqib'}
                      </span>
                    )}
                    {user.activeTrophy && <TrophyBadgePill trophyId={user.activeTrophy} gems={user.gems} compact />}
                  </div>
                  <p className="text-xs font-bold text-gray-400 mt-0.5">
                    {user.streak || 1} kunlik streak 🔥 • {user.completedCount || 0} dars •{' '}
                    {user.isRival ? (
                      <>
                        ❤️ {user.heartsLeft ?? 5}/5
                        {user.todayXp > 0
                          ? ` • Bugun +${user.todayXp} XP`
                          : user.heartsLeft === 0
                          ? ' • Bugun yuragi tugadi'
                          : user.restedToday
                          ? ' • Bugun dam oldi'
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
            🏅 O‘tgan Musobaqalar G‘oliblari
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
                      {w.period_type === 'monthly' ? '👑 Oylik' : '⚡ Haftalik'} ({w.period_key}) • {w.score_xp} XP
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
                  Qizil Signal • Yechilmagan Xatolar
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#cc2929]">
                  Review: {count} ta xato kutmoqda!
                </h2>
                <p className="text-sm font-bold text-[#991b1b] mt-1">
                  {count >= 10
                    ? "⛔ 10+ xato yig‘ilib qoldi! Yangi darslarga o‘tishdan oldin Review testini yechib xatolarni kamaytiring."
                    : "Lug‘at yoki misollardan qilingan har bir xato shu yerda turadi. Barcha xatolar (0 tagacha) to‘g‘ri yechilmaguncha qizil signal o‘chmaydi!"}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/90 rounded-2xl p-3 border-2 border-[#ffb8b8] flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs font-black text-[#b91c1c]">
              🎯 Navbatdagi Review mashqi: {reviewGoalTarget} ta savol (xato qilsangiz yana qayta tushadi)
            </div>
            <button
              type="button"
              onClick={onStartReview}
              className="px-5 py-3 rounded-2xl bg-[#ff4b4b] hover:bg-[#ff6161] text-white font-black text-sm uppercase tracking-wider shadow-[0_4px_0_#cc2929] active:translate-y-1 active:shadow-none transition"
            >
              🚨 Review Testni Boshlash ({reviewGoalTarget})
            </button>
          </div>
        </div>
      ) : (
        <div className="p-8 rounded-3xl bg-[#eff6ff] border-2 border-[#93c5fd] text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#2563eb] text-white text-3xl flex items-center justify-center shadow-[0_4px_0_#1d4ed8]">
            ✓
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1d4ed8]">
            Review Toza! (0 ta xato)
          </h2>
          <p className="text-sm font-bold text-gray-600 max-w-md mx-auto">
            Sizda hozircha yechilmagan xato savollar yo‘q. Darslarda yoki lug‘at mashqlarida xato qilsangiz, ular avtomatik shu yerga tushadi.
          </p>
          {onGoToLearn && (
            <button
              type="button"
              onClick={onGoToLearn}
              className="px-6 py-3 rounded-2xl bg-[#2563eb] hover:bg-[#3b82f6] text-white font-black text-sm uppercase tracking-wider shadow-[0_4px_0_#1d4ed8] active:translate-y-1 active:shadow-none transition"
            >
              🗺️ O‘quv Xaritasiga Qaytish
            </button>
          )}
        </div>
      )}

      {/* List of Unresolved Mistakes with Expandable Explanations */}
      {hasMistakes && (
        <div className="space-y-3">
          <h3 className="text-sm font-black uppercase tracking-wider text-gray-500 px-1">
            Xato qilingan mavzular va savollar ({count})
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
                        {isGlossary ? "📖 Lug‘at" : "📐 Misol"}
                      </span>
                      {item.lessonId && (
                        <span className="text-[11px] font-extrabold text-gray-400">
                          Dars: {item.lessonId}
                        </span>
                      )}
                      <span className="text-[11px] font-black text-[#ff4b4b]">
                        • {item.count || 1} marta xato
                      </span>
                    </div>
                    <p className="font-extrabold text-gray-800 text-sm sm:text-base">
                      {item.question || qObj?.question || "Takrorlash savoli"}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : item.questionId)}
                    className="shrink-0 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs font-black text-[#b37400] transition"
                  >
                    {isOpen ? "Yopish" : "💡 Tushuntirish"}
                  </button>
                </div>

                {isOpen && (
                  <div className="p-3.5 rounded-xl bg-[#fff8e6] border border-[#ffd43b] text-xs sm:text-sm space-y-1.5">
                    {item.missedPair ? (
                      <p className="font-bold text-gray-800">
                        To‘g‘ri tarjima: <span className="font-black">{item.missedPair.en}</span> —{" "}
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
                            To‘g‘ri javob:{" "}
                            <SafeMath tex={(qObj.options.find(o => o.correct) || {}).text || ""} />
                          </p>
                        )}
                        {qObj.formulaSlotCorrect && (
                          <p className="font-bold text-[#1d4ed8]">
                            To‘g‘ri formula:{" "}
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
                        Review testni boshlab ushbu savolni qayta ishlang.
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

function TestStartCard({ title, subtitle, note, badge, badgeTone = 'sky', onStart, disabled = false, startLabel = 'Boshlash', tone = 'green' }) {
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
              {set.subtitle || `${set.count} savol`}
            </p>
          </div>
          <TestStartButton onClick={set.onStart} disabled={disabled} tone={tone}>
            ▶️ Boshlash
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
              {item.count} marta xato • {item.section === 'geometry' ? 'Geometriya' : 'Algebra'} • 25 ta yangi misol
            </p>
          </div>
          <TestStartButton tone="blue" onClick={item.onStart}>
            🔁 25 ta mashq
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
    ? 'Hali topshirmadingiz. Birinchi urinishni qiling.'
    : result.accuracy >= 90
    ? 'Ajoyib! Imtihonga tayyorsiz.'
    : result.accuracy >= 70
    ? 'Yaxshi. Yana bir marta urinib, 90% dan oshiring.'
    : 'Xatolarni Review bo‘limida qayta ishlang va yana sinab ko‘ring.';

  return (
    <div className="space-y-5 pb-16">
      <header className="space-y-1.5">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-[#dbeafe] text-[#1d4ed8] border-2 border-[#93c5fd] px-2.5 py-1 rounded-full">
          🏆 Chorak imtihoni
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900">📅 Chorak test</h1>
        <p className="text-xs sm:text-sm font-bold text-gray-500">
          Chorak imtihoniga qattiq tayyorgarlik. Savollar Unit 1–6 kitob misollaridan olinadi.
        </p>
      </header>

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2563eb] via-[#1d4ed8] to-[#1e40af] text-white p-5 sm:p-8 space-y-5 shadow-[0_16px_40px_-20px_rgba(37,99,235,0.8)]">
        <div className="pointer-events-none absolute -right-16 -top-16 w-56 h-56 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -left-10 -bottom-20 w-48 h-48 rounded-full bg-[#1cb0f6]/20" />
        <div className="relative space-y-4">
          <div className="flex flex-wrap gap-2">
            {[`${TOTAL} savol`, 'Unit 1–6', 'Aralash', 'Xatolar tahlili'].map((chip) => (
              <span
                key={chip}
                className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 border border-white/25 text-white"
              >
                {chip}
              </span>
            ))}
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-3xl font-black leading-tight">Testga tayyormisiz?</h2>
            <p className="text-sm sm:text-base font-bold text-blue-100 max-w-xl">
              50 ta misol ketma-ket keladi. Xato javob ham tushuntiriladi, test to‘xtamaydi.
            </p>
          </div>
          <button
            type="button"
            onClick={onStart}
            disabled={!ready}
            className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white hover:bg-[#eff6ff] text-[#1d4ed8] font-black text-base sm:text-lg uppercase tracking-wider shadow-[0_6px_0_#93c5fd] active:translate-y-1 active:shadow-none transition disabled:bg-white/40 disabled:text-white/70 disabled:shadow-none disabled:cursor-not-allowed"
          >
            🚀 Testni boshlaymizmi?
          </button>
          <p className="text-[11px] font-bold text-blue-200">
            Hozir bazada {poolCount} ta misol bor. Har urinishda 50 tasi tasodifiy tanlanadi.
          </p>
        </div>
      </section>

      <section className="bg-white border-2 border-[#dbeafe] rounded-3xl p-5 space-y-2 shadow-sm">
        <h2 className="text-xs font-black uppercase tracking-wider text-gray-500">📊 Oxirgi natijangiz</h2>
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
        <h2 className="text-xs font-black uppercase tracking-wider text-gray-500">📚 Qanday tayyorlanamiz</h2>
        <ol className="space-y-2 text-xs sm:text-sm font-bold text-gray-600 list-decimal pl-5">
          <li>O‘quv xaritasida Unit 1–6 mavzularini birma-bir takrorlang.</li>
          <li>Chorak testni yeching: 50 ta aralash misol.</li>
          <li>Xato qilgan savollaringizni Review bo‘limida qayta ishlang.</li>
          <li>Natija 90% dan oshguncha yana urinib ko‘ring.</li>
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
  const topicName = tests.topicName || 'Bu mavzu';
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
      <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 mr-1">Test tili</span>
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
          {code === 'uz' ? '🇺🇿 UZB' : '🇬🇧 ENG'}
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
          badge={item.result ? `${item.result.correct}/${item.result.total}` : 'YANGI VARIANT'}
          badgeTone="green"
          onStart={item.onStart}
          startLabel="🚀 Boshlash (50 savol)"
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
      badge="YANGI"
      badgeTone="green"
      onStart={quarter.onOpen}
      disabled={!quarter.onOpen}
      startLabel="▶️ Ochish"
    />
  );

  const completedCard = completed && (
    <TestStartCard
      title={`🎓 ${completed.title}`}
      subtitle={completed.subtitle}
      note={completed.note}
      badge={completed.count > 0 ? `${completed.count} savol` : 'BO‘SH'}
      onStart={completed.onStart}
      disabled={!completed.count || !completed.onStart}
      startLabel={completed.count ? `▶️ Boshlash (${Math.min(50, completed.count)} savol)` : '🔒 Avval dars tugating'}
      tone="blue"
    />
  );

  // Ingliz tili sahifasi: faqat ingliz tili testlari.
  if (!isPage && tests.kind === 'english') {
    return (
      <div className="rounded-3xl border-2 border-[#84d8ff] bg-gradient-to-br from-[#eef9ff] via-white to-[#eff6ff] p-5 sm:p-6 space-y-4 shadow-sm">
        <div>
          <span className="inline-block text-[10px] font-black uppercase tracking-widest bg-[#1cb0f6] text-white px-2.5 py-0.5 rounded-full mb-2">
            🇬🇧 Ingliz tili
          </span>
          <h2 className="text-lg sm:text-2xl font-black text-gray-800">Ingliz tili testlari</h2>
          <p className="text-[11px] sm:text-sm font-bold text-gray-500 mt-1">
            Har bo‘lim uchun alohida test. Test oynasi va savollar ingliz tilida.
          </p>
          {testLangSwitch}
        </div>

        {(tests.unitTests || []).length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-500 px-1">
              Bo‘lim testlari — har biri 10 savol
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
              📝 Testlar
            </span>
            <h2 className="text-lg sm:text-2xl font-black text-gray-800">Haftalik test va qo‘shimcha mashqlar</h2>
            <p className="text-[11px] sm:text-sm font-bold text-gray-500 mt-1">
              Majburiy emas. Har kirda yangi savollar. Xato qilsangiz — o‘sha mavzu bo‘yicha mashq.
            </p>
            {testLangSwitch}
          </div>
          {onOpenPrep && (
            <TestStartButton tone="blue" onClick={onOpenPrep}>
              📝 Testga tayyorgarlik (500)
            </TestStartButton>
          )}
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-500 px-1">
            📐 Algebra testlari
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{weeklyCards('algebra')}</div>
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-500 px-1">
            📏 Geometriya testlari
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{weeklyCards('geometry')}</div>
          {completedCard}
        </div>

        {practice.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-500 px-1">
              ⚠️ Xato qilgan mavzularingiz — 25 tadan mashq
            </h3>
            <PracticeList items={practice} />
          </div>
        )}

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-500">
              📐 Qo‘shimcha algebra to‘plamlari (3 × 50)
            </h3>
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
              MAJBURIY EMAS
            </span>
          </div>
          <TestSetGrid sets={algebraSets} />
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-500">
              📏 Qo‘shimcha geometriya to‘plamlari (3 × 50)
            </h3>
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
              MAJBURIY EMAS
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
          <h1 className="text-2xl sm:text-3xl font-black text-gray-800">📝 Testlar</h1>
          {testLangSwitch}
        </header>
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-5 space-y-2">
          <span className="inline-block text-[10px] font-black uppercase tracking-widest bg-amber-100 text-amber-700 border border-amber-300 px-2.5 py-0.5 rounded-full">
            ⏳ Tez orada
          </span>
          <h2 className="text-lg sm:text-xl font-black text-gray-800">{topicName} testi</h2>
          <p className="text-[11px] sm:text-sm font-bold text-gray-500">
            Bu mavzu uchun test hali qo‘shilmagan. Kitob qo‘shilganda test ham shu sahifada chiqadi.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-16">
      <header className="space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-2xl sm:text-3xl font-black text-gray-800">📝 Testlar</h1>
          {testLangSwitch}
        </div>
        <p className="text-xs sm:text-sm font-bold text-gray-500">
          {topicName} — faqat shu mavzuning testi.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xs font-black uppercase tracking-wider text-gray-500 px-1">
          {topicSection === 'geometry' ? '📏 Geometriya testi — 50 savol' : '📐 Algebra testi — 50 savol'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{weeklyCards(topicSection)}</div>
        <TestSetGrid sets={topicSection === 'geometry' ? geometryPrep : algebraPrep} />
        <TestSetGrid sets={topicSection === 'geometry' ? geometrySets : algebraSets} />
      </section>

      <section className="space-y-2">
        <h2 className="text-xs font-black uppercase tracking-wider text-gray-500 px-1">Boshqa testlar</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {completedCard}
          {quarterCard}
        </div>
      </section>

      {practice.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-xs font-black uppercase tracking-wider text-gray-500 px-1">
            ⚠️ Xato qilgan mavzularingiz — 25 tadan mashq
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
      setWorld2Error(err?.message || "Yangi bo‘lim yuklanmadi.");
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
      setPro30Error(err?.message || "Pro testlar yuklanmadi.");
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
      console.error('Ko‘rinish saqlanmadi:', err);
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
      setLeaderboardError(err?.message || "Reytingni yuklab bo‘lmadi.");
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
        alert(`⏳ ${status.message}\n\nSinov muddati: ${status.windowLabel}`);
        return;
      }
    }

    if (lesson?.weeklyGated) {
      const win = WorldService.getWeeklyExamWindowStatus();
      if (!win.isOpen) {
        alert(`⏳ Ushbu haftalik imtihon hozir yopiq! Ochilishiga: ${win.opensInText} (${win.windowLabel}).`);
        return;
      }
      const lock = WorldService.getWeeklyExamLessonLock(latest, win.weekKey, lesson.id);
      if (lock?.status === 'kicked') {
        alert("🚨 Anti-Cheat: Sayt/oynadan chiqilgani uchun bu haftalik urinishingiz yopilgan!");
        return;
      }
      if (lock?.status === 'completed') {
        alert("✅ Siz bu haftalik imtihonni allaqachon topshirgansiz! Keyingi hafta yana ochiladi.");
        return;
      }
    }

    // Har qanday test (sinov, haftalik, mashq, to‘plam) yurak va Review to‘sig‘ini chetlab o‘tadi.
    const isTestLesson = !!(lesson?.isGrade9Test || lesson?.isTest);
    const pendingMistakes = (latest.mistakesBank || []).length;
    if (!isTestLesson && pendingMistakes >= 10) {
      sound.playWarningAlarm();
      alert(`🚨 Review bo‘limida ${pendingMistakes} ta xato yig‘ilib qoldi! Yangi darsga kirishdan oldin Review testini yeching.`);
      setActiveTab("review");
      return;
    }
    if (pendingMistakes > 0) {
      sound.playWarningAlarm();
    }

    if (!isTestLesson && (latest.hearts ?? 5) <= 0) {
      if (confirm("Jonlaringiz tugagan! Jonlarni 5 ❤️ ga bepul tiklab darsni boshlaymizmi?")) {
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
      title: 'Lug‘at Testi',
      subtitle: `${quiz.questions.length} ta so‘z • +${quiz.xp} XP`,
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
      alert("Yakuniy sinovni topshirish uchun avval Algebra Asoslari bo‘limidagi barcha 45 ta darsni tugating (yoki 10/10 Sakrash Testini tanlang).");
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
      title: "Xatolar Ustida Ishlash (Review)",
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
        alert('Bu fan uchun darslik tez orada qo‘shiladi.');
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
      console.error('Profil saqlanmadi:', err);
    }
  }, []);

  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white text-gray-500 p-6">
        <div className="w-14 h-14 rounded-2xl bg-[#2563eb] text-white font-black text-3xl flex items-center justify-center shadow-[0_4px_0_#1d4ed8] animate-bounce mb-4">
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
  // Chorak test: faqat Unit 1–6 savollari.
  const quarterUnits = allUnitsRegistry.filter((unit) => Number(unit.id) <= 6);
  const quarterPoolCount = countQuarterTestPool(quarterUnits);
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
    topicName: activeTopicInfo.name || 'Bu mavzu',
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
      title: 'Tugatgan darslarimdan test',
      subtitle: 'Siz yechgan darslar savollaridan 50 tasi',
      note:
        completedTestPool > 0
          ? `Hovuzda ${completedTestPool} ta savol bor`
          : 'Avval kamida bitta darsni tugating',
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
      subtitle: `${set.count} savol • ${set.section === 'geometry' ? 'Geometriya' : 'Algebra'} • majburiy emas`,
      onStart: () => startTest(() => buildOptionalTestLesson(set.id, Date.now()))
    })),
    prepSets: PREP_TEST_SETS.map((set) => ({
      ...set,
      subtitle: `${set.count} savol • ${set.section === 'geometry' ? 'Geometriya' : 'Algebra'}`,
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
                title: `${unit.unitLabel || unit.title} testi`,
                subtitle: `${Math.min(count, 10)} savol • ingliz tilida`,
                count,
                onStart: () => startTest(() => buildUnitTestLesson(unit, Date.now()))
              };
            })
            .filter(Boolean),
          completed: {
            title: 'Tugatgan darslarimdan test',
            subtitle: 'O‘zingiz yechgan ingliz tili darslaridan 50 tasi',
            note:
              englishCompletedPool > 0
                ? `Hovuzda ${englishCompletedPool} ta savol bor`
                : 'Avval kamida bitta ingliz tili darsini tugating',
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
              🎉 Yangi Kubok Darajasi ({promotedTrophy.rankIndex}/25)
            </span>
            <h3 className="text-2xl font-black text-gray-800">{promotedTrophy.name}</h3>
            <p className="text-xs sm:text-sm font-bold text-gray-500">
              Olmoslaringiz {promotedTrophy.requiredGems.toLocaleString()} 💎 ga yetdi va kubogingiz avtomatik ravishda ko‘tarildi!
            </p>
            <Button3D
              variant="green"
              size="lg"
              onClick={() => {
                setPromotedTrophy(null);
                setActiveTab("trophies");
              }}
            >
              🏅 Kuboklar Yo‘lini Ko‘rish
            </Button3D>
            <button
              type="button"
              onClick={() => setPromotedTrophy(null)}
              className="text-xs font-black text-gray-400 hover:text-gray-600"
            >
              Yopish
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
                  ? 'Ingliz tili • A2'
                  : activeSubject === 'biology'
                  ? 'Biologiya • 9-sinf'
                  : 'SAT Matematika'}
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
              <span>O‘quv Xaritasi</span>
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
              <span>Testlar</span>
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
              <span>Chorak test</span>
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
              <span>Lug‘at & Qoidalar</span>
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
              <span>Sinfdoshlar</span>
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
                <span>Kuboklar</span>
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
              <span>Maktab</span>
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
              <span>Sozlamalar</span>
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
                {profile.xp} XP • {unlockedTrophiesCount} kubok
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
              🏫 Maktab
            </Button3D>
            <Button3D
              variant="outline"
              size="sm"
              onClick={() => setActiveTab("settings")}
              className="flex-1"
            >
              ⚙️ Sozlama
            </Button3D>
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
              title="Olmoslar — Kuboklar Yo‘lini ochish"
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
              title={soundOn ? "Ovozni o‘chirish" : "Ovozni yoqish"}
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
                DIQQAT! Review da {mistakesCount} ta xato yechilmagan! {mistakesCount < 10 ? "0 ga tushmaguncha qizil signal o‘chmaydi." : "10+ xato yig‘ildi — darhol yeching!"}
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
              ⚡ Review ni yechish ({mistakesCount})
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
                  ? 'Ingliz tili A2'
                  : activeSubject === 'biology'
                  ? 'Biologiya 9-sinf'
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
                  ? 'SAT Vocab Lug‘ati'
                  : activeSubject === 'biology'
                  ? 'Biologiya Lug‘ati'
                  : activeSubject === 'english'
                  ? 'Ingliz tili Lug‘ati'
                  : 'Matematik Lug‘at'
              }
            />
          )}

          {activeTab === "tests" && <TestCenterView tests={testHub} />}

          {activeTab === "quarter" && (
            <QuarterTestView
              poolCount={quarterPoolCount}
              result={quarterResult}
              onStart={() =>
                startTest(() => buildQuarterTestLesson(quarterUnits, Date.now()))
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
          <span>Xarita</span>
        </button>
        <button
          onClick={() => setActiveTab("tests")}
          className={`shrink-0 flex-1 flex flex-col items-center py-1 px-1.5 font-black text-[10px] ${activeTab === "tests" ? "text-[#1cb0f6]" : "text-gray-400"}`}
        >
          <span className="text-lg">📝</span>
          <span>Testlar</span>
        </button>
        <button
          onClick={() => setActiveTab("school")}
          className={`shrink-0 flex-1 flex flex-col items-center py-1 px-1.5 font-black text-[10px] ${activeTab === "school" ? "text-[#2563eb]" : "text-gray-400"}`}
        >
          <span className="text-lg">🏫</span>
          <span>Maktab</span>
        </button>
        <button
          onClick={() => setMobileMoreOpen((v) => !v)}
          className={`shrink-0 flex-1 flex flex-col items-center py-1 px-1.5 font-black text-[10px] relative ${
            mobileMoreOpen ? "text-[#1cb0f6]" : "text-gray-400"
          }`}
        >
          <span className="text-lg leading-none">☰</span>
          <span className="mt-0.5">Yana</span>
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
              <p className="text-sm font-black text-gray-800">Bo‘limlar</p>
              <button
                onClick={() => setMobileMoreOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 font-black"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'quarter', icon: '📅', label: 'Chorak test' },
                { id: 'glossary', icon: '📖', label: 'Lug‘at' },
                { id: 'ranking', icon: '🏆', label: 'Reyting' },
                { id: 'trophies', icon: '🏅', label: 'Kuboklar' },
                { id: 'review', icon: '🔁', label: 'Review' },
                { id: 'settings', icon: '⚙️', label: 'Sozlama' }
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


// Xatoni ushlab, foydalanuvchiga tushunarli xabar ko‘rsatamiz
class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error, info) {
    console.error('DuoMath xatosi:', error, info);
  }
  render() {
    if (this.state.failed) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#eff6ff] via-white to-[#e8f6ff] p-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#ff4b4b] text-white font-black text-3xl flex items-center justify-center mb-4">!</div>
          <h1 className="text-xl font-black text-gray-800">Nimadir buzildi</h1>
          <p className="text-sm font-bold text-gray-500 mt-2 max-w-sm">
            Sahifani qayta yuklang. Muammo qaytalanisa, akkauntdan chiqib qayta kiring.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-5 px-5 py-3 rounded-2xl bg-[#2563eb] text-white font-black shadow-[0_4px_0_#1d4ed8]"
          >
            Qayta yuklash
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
