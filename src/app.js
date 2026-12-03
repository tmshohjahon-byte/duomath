const { useState, useEffect, useRef, useCallback, useMemo } = React;
import { allUnitsRegistry } from './data/unitsRegistry.js';
import { VIDEO_DARSLIK_ITEMS, DESMOS_TUTORIAL_ITEMS, ALL_VIDEO_QUIZ_UNITS } from './data/videoLessons.js';
import { TROPHIES_CATALOG, getCurrentTrophyForGems, getUnlockedTrophiesCount } from './data/trophyCatalog.js';
import { BackendService } from './services/backendService.js';
import { sound } from './services/audioService.js';
import { LessonService } from './services/lessonService.js';
import { RivalService } from './services/rivalService.js';
import { WorldService, WORLD2_INFO } from './services/worldService.js';
import { HeartCounter, StreakFlame, Button3D } from './components/UI.js';
import { TrophyBadgePill } from './components/TrophyBadge.js';
import { LessonModal } from './components/LessonModal.js';
import { VideoTutorialView } from './components/VideoTutorialView.js';
import { AuthScreen } from './components/AuthScreen.js';
import { TrophiesView } from './components/TrophiesView.js';
import { RewardClaimModal } from './components/RewardClaimModal.js';
import { LearningPathView, GlossaryView, LeaderboardView, ReviewView } from './components/Views.js';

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
  const [activeSession, setActiveSession] = useState(null);
  const [soundOn, setSoundOn] = useState(true);

  const profileRef = useRef(profile);
  profileRef.current = profile;

  const weeklyExamWindow = useMemo(() => WorldService.getWeeklyExamWindowStatus(), [examWindowTick]);
  const world2Unlocked = WorldService.isWorld2Unlocked(profile);
  const world1Stats = useMemo(() => WorldService.getWorld1Stats(allUnitsRegistry, profile), [profile]);
  const world2Stats = useMemo(() => WorldService.getWorld2Stats(world2Units, profile), [world2Units, profile]);
  const pro30Stats = useMemo(() => WorldService.getPro30Stats(pro30Units, profile), [pro30Units, profile]);
  const allLoadedUnits = useMemo(() => [...allUnitsRegistry, ...world2Units, ...pro30Units], [world2Units, pro30Units]);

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

    let newUnlocked = [...(latest.unlockedLessons || ['1-1'])];

    if (meta?.passedExam && (lessonId === 'w1-gate' || lessonId === 'w1-jump')) {
      newUnlocked = [...new Set([...newUnlocked, 'w2-unlock', WORLD2_INFO.firstLessonId])];
      ensureWorld2Loaded();
    } else {
      const inPro30 = pro30Units.some(u => (u.lessons || []).some(l => l.id === lessonId));
      if (!inPro30) {
        const inWorld2 = world2Units.some(u => (u.lessons || []).some(l => l.id === lessonId));
        const nextLessonId = LessonService.getNextLessonId(
          inWorld2 ? world2Units : allUnitsRegistry,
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

    const pendingMistakes = (latest.mistakesBank || []).length;
    if (pendingMistakes >= 10) {
      sound.playWarningAlarm();
      alert(`🚨 Review bo‘limida ${pendingMistakes} ta xato yig‘ilib qoldi! Yangi darsga kirishdan oldin Review testini yeching.`);
      setActiveTab("review");
      return;
    }
    if (pendingMistakes > 0) {
      sound.playWarningAlarm();
    }

    if ((latest.hearts ?? 5) <= 0) {
      if (confirm("Jonlaringiz tugagan! Jonlarni 5 ❤️ ga bepul tiklab darsni boshlaymizmi?")) {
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

    setLastRaceOutcome(null);
    setActiveSession({
      isReview: false,
      lesson,
      questions: sessionQuestions,
      sessionKey: `${lesson.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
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
      {activeSession && (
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
          onComplete={activeSession.isReview ? handleReviewComplete : handleLessonComplete}
          onAntiCheatKick={handleAntiCheatKick}
          onLoseHeart={handleLoseHeart}
          onRefillHearts={handleRefillHearts}
          onRecordMistake={handleRecordMistake}
          onReviewCorrect={handleReviewCorrect}
          onPlayAnotherRound={
            activeSession.isReview
              ? ((profile.mistakesBank || []).length > 0 ? startReviewSession : null)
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
                SAT Matematika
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

        {/* Account Summary & Logout Card in Sidebar */}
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
            <LearningPathView
              units={activeWorld === 3 ? pro30Units : activeWorld === 2 ? world2Units : allUnitsRegistry}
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
            />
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

          {activeTab === "glossary" && <GlossaryView units={allLoadedUnits} />}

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
