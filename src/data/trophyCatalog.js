// Automatic 25 Uzbek Trophy Tiers (unlocked automatically by Gems), Avatars & Competition Constants

export const DEFAULT_AVATARS = ['🦊', '🦁', '🦉', '🐼', '🐨', '🐯', '🚀', '⭐', '🧠', '⚡', '🧙', '🦅', '👑', '🌌'];

export const TROPHY_TIERS = {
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

export const TROPHIES_CATALOG = [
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

export const COMPETITION_PRIZES = {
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

export function findTrophyById(trophyId) {
  if (!trophyId) return null;
  return TROPHIES_CATALOG.find(t => t.id === trophyId) || null;
}

// Automatically compute the highest unlocked Trophy Rank from accumulated gems (NO buying needed)
export function getCurrentTrophyForGems(gems = 0) {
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

export function getNextTrophyForGems(gems = 0) {
  const g = Math.max(0, Number(gems || 0));
  return TROPHIES_CATALOG.find(t => g < t.requiredGems) || null;
}

export function getUnlockedTrophiesCount(gems = 0) {
  const g = Math.max(0, Number(gems || 0));
  return TROPHIES_CATALOG.filter(t => g >= t.requiredGems).length;
}

// O'zbekiston vaqti (UTC+5, yozgi/qishki vaqt o'zgarmaydi) bo'yicha hafta va oy hisoblagichlari
const UZ_OFFSET_MS = 5 * 60 * 60 * 1000;

export function getTashkentDateParts(nowMs = Date.now()) {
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

export function getCompetitionCountdowns(nowMs = Date.now()) {
  const { year, month, date, isoDay, uzMs } = getTashkentDateParts(nowMs);
  const daysUntilNextMonday = 8 - isoDay;
  const nextMondayUzMs = Date.UTC(year, month, date + daysUntilNextMonday, 0, 0, 0);
  const nextMonthUzMs = Date.UTC(year, month + 1, 1, 0, 0, 0);

  return {
    weeklyRemaining: formatCountdownMs(nextMondayUzMs - uzMs),
    monthlyRemaining: formatCountdownMs(nextMonthUzMs - uzMs)
  };
}
