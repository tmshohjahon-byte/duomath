const { useState, useEffect, useRef, useCallback } = React;
import { allUnitsRegistry } from './data/unitsRegistry.js';
import { BackendService } from './services/backendService.js';
import { sound } from './services/audioService.js';
import { LessonService } from './services/lessonService.js';
import { HeartCounter, StreakFlame, Button3D } from './components/UI.js';
import { LessonModal } from './components/LessonModal.js';
import { AuthScreen } from './components/AuthScreen.js';
import { LearningPathView, GlossaryView, LeaderboardView } from './components/Views.js';

export function App() {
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
