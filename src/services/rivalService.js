// AI Rivals & Classmates Race Simulation Service
// Runs purely locally without writing dummy data into Supabase `profiles`.
import { getCurrentTrophyForGems, getTashkentDateParts } from '../data/trophyCatalog.js';

const SETTINGS_STORAGE_KEY = 'duomath_rivals_settings_v1';

export const PACE_OPTIONS = {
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

export const AI_RIVAL_PROFILES = [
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

export const RivalService = {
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
