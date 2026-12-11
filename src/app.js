const { useState, useEffect, useRef, useCallback, useMemo } = React;
import { allUnitsRegistry } from './data/unitsRegistry.js';
import { englishA2Units } from './data/english/englishRegistry.js';
import { biologyUnits } from './data/biology/bioRegistry.js';
import { satVocabUnits } from './data/satvocab/satVocabRegistry.js';
import { satMathUnits } from './data/satmath/satMathUnits.js';
import { SUBJECTS, getSubject } from './data/catalog.js';
import { VIDEO_DARSLIK_ITEMS, DESMOS_TUTORIAL_ITEMS, ALL_VIDEO_QUIZ_UNITS } from './data/videoLessons.js';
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
import { VideoTutorialView } from './components/VideoTutorialView.js';
import { AuthScreen } from './components/AuthScreen.js';
import { TrophiesView } from './components/TrophiesView.js';
import { RewardClaimModal } from './components/RewardClaimModal.js';
import { LearningPathView, GlossaryView, LeaderboardView, ReviewView, SubjectTopicBar, TestCenterView } from './components/Views.js';
import { TheoryModal } from './components/TheoryModal.js';
import { GRADE9_TEST_LESSON, getGrade9TestStatus } from './data/grade9Test.js';
import { getBankTopic } from './data/testBank.js';
import { WEEKLY_TEST_INFO, QUARTER_TEST_INFO, OPTIONAL_TEST_SETS, PREP_TEST_SETS, buildWeeklyTestLesson, buildOptionalTestLesson, buildPrepTestLesson, buildUnitTestLesson, countUnitTestQuestions, buildPracticeLesson, buildCompletedLessonsTest, countCompletedLessonQuestions } from './data/testSets.js';

const grade9ResultKey = (userId) => `duomath:g9-exam-50:${userId}`;
const missedTopicsKey = (userId) => `duomath:test-missed:${userId}`;
const weeklyResultKey = (userId) => `duomath:test-weekly:${userId}`;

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
  const [activeSubject, setActiveSubject] = useState('math'); // math, english
  const [activeTopic, setActiveTopic] = useState('math-algebra');
  const [vocabLang, setVocabLang] = useState('en'); // SAT Vocab savol tili: 'en' | 'uz'
  const [activeSession, setActiveSession] = useState(null);
  const [soundOn, setSoundOn] = useState(true);
  const [grade9Result, setGrade9Result] = useState(null);
  const [missedTopics, setMissedTopics] = useState({});
  const [weeklyResult, setWeeklyResult] = useState(null);

  const profileRef = useRef(profile);
  profileRef.current = profile;

  const weeklyExamWindow = useMemo(() => WorldService.getWeeklyExamWindowStatus(), [examWindowTick]);
  const grade9TestStatus = useMemo(() => getGrade9TestStatus(), [examWindowTick]);

  useEffect(() => {
    if (!profile?.id) {
      setGrade9Result(null);
      setMissedTopics({});
      setWeeklyResult(null);
      return;
    }
    try {
      const raw = localStorage.getItem(grade9ResultKey(profile.id));
      setGrade9Result(raw ? JSON.parse(raw) : null);
    } catch (err) {
      setGrade9Result(null);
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
      setWeeklyResult(rawWeekly ? JSON.parse(rawWeekly) : null);
    } catch (err) {
      setWeeklyResult(null);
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
  // EN / UZ savol tili tugmasi: SAT Vocab va matematika mavzularida ko‘rinadi.
  const canSwitchLang = isSatVocab || activeSubject === 'math';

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
    return [...allUnitsRegistry, ...world2Units, ...pro30Units, ...ALL_VIDEO_QUIZ_UNITS];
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
    if (!profile?.id) return;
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

    // Haftalik test natijasi shu hafta uchun e’lon qilinadi.
    if (lessonId === 'g9-weekly') {
      const total = 50;
      const accuracy = Math.max(0, Math.min(100, Number(meta?.accuracy ?? 0)));
      const result = {
        correct: Math.round((accuracy / 100) * total),
        total,
        accuracy,
        weekKey: getWeekKey(),
        completedAt: new Date().toISOString()
      };
      setWeeklyResult(result);
      try {
        localStorage.setItem(weeklyResultKey(latest.id), JSON.stringify(result));
      } catch (err) {
        console.error('Weekly result save failed:', err);
      }
    }

    if (lessonId === GRADE9_TEST_LESSON.id) {
      const total = GRADE9_TEST_LESSON.questions.length;
      const accuracy = Math.max(0, Math.min(100, Number(meta?.accuracy ?? 0)));
      const correct = Math.round((accuracy / 100) * total);
      const result = { accuracy, correct, total, completedAt: new Date().toISOString() };
      setGrade9Result(prev => {
        const best = prev && Number(prev.correct) >= correct ? prev : result;
        try {
          localStorage.setItem(grade9ResultKey(latest.id), JSON.stringify(best));
        } catch (err) {
          console.error('Grade 9 result save failed:', err);
        }
        return best;
      });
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
    const allQuestionUnits = [...allLoadedUnits, ...ALL_VIDEO_QUIZ_UNITS];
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

  const mistakesCount = (profile.mistakesBank || []).length;
  const gems = Number(profile.gems ?? 0);
  const currentTrophyObj = getCurrentTrophyForGems(gems);
  const unlockedTrophiesCount = getUnlockedTrophiesCount(gems);

  // Test markazi: haftalik test, xato mavzusi mashqi, 150 va 200 savollik to‘plamlar.
  const testUnits = [...allUnitsRegistry, ...world2Units, ...pro30Units];
  const completedTestPool = countCompletedLessonQuestions(testUnits, profile.completedLessons || []);
  const englishCompletedPool = countCompletedLessonQuestions(englishA2Units, profile.completedLessons || []);
  const startTest = (builder) => {
    const lesson = builder();
    if (lesson) startLessonSession(lesson);
  };
  const testHub = {
    weekly: {
      title: WEEKLY_TEST_INFO.title,
      subtitle: WEEKLY_TEST_INFO.subtitle,
      note: WEEKLY_TEST_INFO.note,
      result:
        weeklyResult && weeklyResult.weekKey === getWeekKey()
          ? weeklyResult
          : null,
      onStart: () => startTest(() => buildWeeklyTestLesson(Date.now()))
    },
    quarter: {
      title: QUARTER_TEST_INFO.title,
      subtitle: QUARTER_TEST_INFO.subtitle,
      note: QUARTER_TEST_INFO.note
    },
    completed: {
      title: 'Tugatgan darslarimdan test',
      subtitle: 'Siz yechgan darslar savollaridan 20 tasi',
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
    onOpenPrep: () => setActiveTab('tests')
  };
  const topicTests =
    activeSubject === 'math' && activeTopic === 'math-algebra' && activeWorld === 1
      ? testHub
      : null;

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
            subtitle: 'O‘zingiz yechgan ingliz tili darslaridan 20 tasi',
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
          <div className="w-full max-w-sm bg-white rounded-3xl border-4 border-[#58cc02] p-6 text-center shadow-2xl space-y-4">
            <div className="text-5xl">{promotedTrophy.emoji}</div>
            <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-[#15803d] text-xs font-black uppercase tracking-wider">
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
              onClick={() => setActiveTab("darslik")}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-colors ${
                activeTab === "darslik"
                  ? "bg-[#d7ffb8] text-[#46a302] border-2 border-[#58cc02]"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <span className="text-xl">🎬</span>
              <span>Darslik</span>
            </button>

            <button
              onClick={() => setActiveTab("tests")}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-colors ${
                activeTab === "tests"
                  ? "bg-[#ddf4ff] text-[#1cb0f6] border-2 border-[#84d8ff]"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <span className="text-xl">📝</span>
              <span>Testlar</span>
            </button>

            <button
              onClick={() => setActiveTab("desmos")}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-colors ${
                activeTab === "desmos"
                  ? "bg-[#ddf4ff] text-[#1cb0f6] border-2 border-[#84d8ff]"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <span className="text-xl">📈</span>
              <span>Desmos</span>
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

            <button
              onClick={() => setActiveTab("trophies")}
              className={`w-full flex items-center justify-between gap-2 px-4 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-colors ${
                activeTab === "trophies"
                  ? "bg-amber-50 text-amber-600 border-2 border-amber-300"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <span className="flex items-center gap-4">
                <span className="text-xl">🏅</span>
                <span>Kuboklar</span>
              </span>
              <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                {unlockedTrophiesCount}/{TROPHIES_CATALOG.length}
              </span>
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
              <span className="flex items-center gap-4">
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
        <div className="p-3.5 bg-gray-50 rounded-2xl border-2 border-gray-200 space-y-2.5">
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
        <header className="sticky top-0 bg-white/95 backdrop-blur z-20 border-b-2 border-gray-100 px-3 sm:px-4 md:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-2">
          {/* Mobile Brand & Profile */}
          <div className="flex md:hidden items-center gap-1.5 min-w-0 flex-1">
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#58cc02] text-white font-black flex items-center justify-center text-base sm:text-lg shrink-0">∑</span>
            <span className="font-extrabold text-xs sm:text-sm text-gray-800 truncate">
              {profile.avatar || "🦊"} {profile.name}
            </span>
            {currentTrophyObj && <span className="shrink-0" title={currentTrophyObj.name}>{currentTrophyObj.emoji}</span>}
          </div>

          {/* Gamification Stats */}
          <div className="flex items-center gap-1.5 sm:gap-4 md:gap-5 ml-auto shrink-0">
            {canSwitchLang && (
              <div
                className="flex items-center rounded-xl border-2 border-gray-200 overflow-hidden shrink-0"
                title={isSatVocab ? "Savol tili — Testdan keyin yana EN bo‘ladi" : "Savol tili: EN — inglizcha topshiriq, UZ — o‘zbekcha topshiriq"}
              >
                <button
                  type="button"
                  onClick={() => setVocabLang('en')}
                  className={`px-2 py-1 text-[10px] sm:text-xs font-black transition ${vocabLang === 'en' ? 'bg-[#1cb0f6] text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setVocabLang('uz')}
                  className={`px-2 py-1 text-[10px] sm:text-xs font-black transition ${vocabLang === 'uz' ? 'bg-[#1cb0f6] text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
                >
                  UZ
                </button>
              </div>
            )}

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
              className="p-1 sm:p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition text-sm sm:text-base"
              title={soundOn ? "Ovozni o‘chirish" : "Ovozni yoqish"}
            >
              {soundOn ? "🔊" : "🔇"}
            </button>

            <button
              onClick={handleLogout}
              className="md:hidden px-2 py-1 rounded-xl text-[11px] font-black text-red-500 bg-red-50 border border-red-200 shrink-0"
              title="Chiqish"
            >
              Chiqish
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
              grade9Test={
                activeTopic === 'math-algebra' && activeWorld === 1
                  ? {
                      lesson: GRADE9_TEST_LESSON,
                      status: grade9TestStatus,
                      result: grade9Result,
                      onStart: () => startLessonSession(GRADE9_TEST_LESSON)
                    }
                  : null
              }
              tests={topicTests || englishTests}
            />
            </>
          )}

          {activeTab === "darslik" && (
            <VideoTutorialView
              mode="darslik"
              items={VIDEO_DARSLIK_ITEMS}
              completedLessons={profile.completedLessons || []}
              userId={profile.id}
              onStartQuiz={startLessonSession}
            />
          )}

          {activeTab === "desmos" && (
            <VideoTutorialView
              mode="desmos"
              items={DESMOS_TUTORIAL_ITEMS}
              completedLessons={profile.completedLessons || []}
              userId={profile.id}
              onStartQuiz={startLessonSession}
            />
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
              units={[...allLoadedUnits, ...ALL_VIDEO_QUIZ_UNITS]}
              onStartReview={startReviewSession}
              onGoToLearn={() => setActiveTab("learn")}
            />
          )}
        </div>
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 px-1.5 py-1.5 flex items-center justify-between overflow-x-auto gap-0.5 z-20">
        <button
          onClick={() => setActiveTab("learn")}
          className={`shrink-0 min-w-[52px] flex flex-col items-center py-1 px-1.5 font-black text-[10px] ${activeTab === "learn" ? "text-[#1cb0f6]" : "text-gray-400"}`}
        >
          <span className="text-lg">🗺️</span>
          <span>Xarita</span>
        </button>
        <button
          onClick={() => setActiveTab("darslik")}
          className={`shrink-0 min-w-[52px] flex flex-col items-center py-1 px-1.5 font-black text-[10px] ${activeTab === "darslik" ? "text-[#58cc02]" : "text-gray-400"}`}
        >
          <span className="text-lg">🎬</span>
          <span>Darslik</span>
        </button>
        <button
          onClick={() => setActiveTab("tests")}
          className={`shrink-0 min-w-[52px] flex flex-col items-center py-1 px-1.5 font-black text-[10px] ${activeTab === "tests" ? "text-[#1cb0f6]" : "text-gray-400"}`}
        >
          <span className="text-lg">📝</span>
          <span>Testlar</span>
        </button>
        <button
          onClick={() => setActiveTab("desmos")}
          className={`shrink-0 min-w-[52px] flex flex-col items-center py-1 px-1.5 font-black text-[10px] ${activeTab === "desmos" ? "text-[#1cb0f6]" : "text-gray-400"}`}
        >
          <span className="text-lg">📈</span>
          <span>Desmos</span>
        </button>
        <button
          onClick={() => setActiveTab("glossary")}
          className={`shrink-0 min-w-[48px] flex flex-col items-center py-1 px-1.5 font-black text-[10px] ${activeTab === "glossary" ? "text-[#1cb0f6]" : "text-gray-400"}`}
        >
          <span className="text-lg">📖</span>
          <span>Lug‘at</span>
        </button>
        <button
          onClick={() => setActiveTab("ranking")}
          className={`shrink-0 min-w-[52px] flex flex-col items-center py-1 px-1.5 font-black text-[10px] ${activeTab === "ranking" ? "text-[#1cb0f6]" : "text-gray-400"}`}
        >
          <span className="text-lg">🏆</span>
          <span>Reyting</span>
        </button>
        <button
          onClick={() => setActiveTab("trophies")}
          className={`shrink-0 min-w-[54px] flex flex-col items-center py-1 px-1.5 font-black text-[10px] ${activeTab === "trophies" ? "text-amber-600" : "text-gray-400"}`}
        >
          <span className="text-lg">🏅</span>
          <span>Kubok</span>
        </button>
        <button
          onClick={() => {
            if (mistakesCount > 0) sound.playWarningAlarm();
            setActiveTab("review");
          }}
          className={`shrink-0 min-w-[56px] relative flex flex-col items-center py-1 px-1.5 rounded-xl font-black text-[10px] ${
            mistakesCount > 0
              ? "bg-[#ffdfe0] text-[#cc2929] border border-[#ff4b4b] alert-pulse"
              : activeTab === "review"
              ? "text-[#1cb0f6]"
              : "text-gray-400"
          }`}
        >
          <span className="text-lg">{mistakesCount > 0 ? "🚨" : "🔁"}</span>
          <span>Review{mistakesCount > 0 ? ` (${mistakesCount})` : ""}</span>
        </button>
      </nav>
    </div>
  );
}
