const { useState, useEffect, useRef, useCallback, useMemo } = React;
import { allUnitsRegistry } from './data/unitsRegistry.js';
import { englishA2Units } from './data/english/englishRegistry.js';
import { biologyUnits } from './data/biology/bioRegistry.js';
import { satVocabUnits } from './data/satvocab/satVocabRegistry.js';
import { satMathUnits } from './data/satmath/satMathUnits.js';
import { SUBJECTS, getSubject, getTopic } from './data/catalog.js';
import { TROPHIES_CATALOG, getCurrentTrophyForGems, getUnlockedTrophiesCount } from './data/trophyCatalog.js';
import { BackendService } from './services/backendService.js';
import { sound } from './services/audioService.js';
import { LessonService, shuffleArray } from './services/lessonService.js';
import { GlossaryQuizService } from './services/glossaryQuizService.js';
import { withEnglishPrompts } from './data/promptEnglish.js';
import { RivalService } from './services/rivalService.js';
import { WorldService, WORLD2_INFO } from './services/worldService.js';
import { HeartCounter, StreakFlame, Button3D } from './components/UI.js';
import { TrophyBadgePill } from './components/TrophyBadge.js';
import { LessonModal } from './components/LessonModal.js';
import { AuthScreen } from './components/AuthScreen.js';
import { TrophiesView } from './components/TrophiesView.js';
import { RewardClaimModal } from './components/RewardClaimModal.js';
import { LearningPathView, GlossaryView, LeaderboardView, ReviewView, SubjectTopicBar, TestCenterView, QuarterTestView } from './components/Views.js';
import { SchoolView } from './components/SchoolView.js';
import { SettingsView } from './components/SettingsView.js';
import { TheoryModal } from './components/TheoryModal.js';
import { getBankTopic } from './data/testBank.js';
import { WEEKLY_TEST_INFO, WEEKLY_TEST_SECTIONS, QUARTER_TEST_INFO, OPTIONAL_TEST_SETS, PREP_TEST_SETS, buildWeeklyTestLesson, buildOptionalTestLesson, buildPrepTestLesson, buildUnitTestLesson, countUnitTestQuestions, buildPracticeLesson, buildCompletedLessonsTest, countCompletedLessonQuestions, buildQuarterTestLesson, countQuarterTestPool } from './data/testSets.js';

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

export function App() {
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
