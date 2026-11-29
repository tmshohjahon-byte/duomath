const { useState } = React;
import { COMPETITION_PRIZES, getCompetitionCountdowns } from '../data/trophyCatalog.js';
import { RivalService, PACE_OPTIONS } from '../services/rivalService.js';
import { TrophyBadgePill } from './TrophyBadge.js';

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
export function LearningPathView({
  units,
  unlockedLessons = [],
  completedLessons = [],
  onStartLesson
}) {
  const totalNodes = units.reduce((acc, u) => acc + (u.lessons?.length || 0), 0);
  const pathLessonIds = new Set(units.flatMap(u => (u.lessons || []).map(l => l.id)));
  const doneCount = completedLessons.filter(id => pathLessonIds.has(id)).length;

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
export function GlossaryView({ units = [] }) {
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

// 3. Classmates Leaderboard & Weekly/Monthly Competitions View
export function LeaderboardView({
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
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700 hover:bg-emerald-100'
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
        <div className="bg-white rounded-3xl border-2 border-emerald-200 p-4 sm:p-5 space-y-3 shadow-sm animate-fade-in">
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
                  ? 'bg-[#58cc02] text-white border-[#46a302]'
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
              ? 'bg-white text-[#58cc02] shadow-sm'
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
              ? 'bg-gradient-to-r from-[#f0fdf4] via-white to-[#ecfdf5] border-[#86efac]'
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
                  <p className="text-xs sm:text-sm font-bold text-[#15803d]">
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
                  className="bg-gradient-to-r from-[#1cb0f6] to-[#58cc02] h-full rounded-full transition-all duration-500"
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
                            ? 'bg-emerald-100 text-emerald-700'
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
                    leagueTab === 'monthly' ? 'text-amber-600' : leagueTab === 'alltime' ? 'text-[#58cc02]' : 'text-[#1cb0f6]'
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
export function ReviewView({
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
        <div className="p-8 rounded-3xl bg-[#f0fdf4] border-2 border-[#86efac] text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#58cc02] text-white text-3xl flex items-center justify-center shadow-[0_4px_0_#46a302]">
            ✓
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#15803d]">
            Review Toza! (0 ta xato)
          </h2>
          <p className="text-sm font-bold text-gray-600 max-w-md mx-auto">
            Sizda hozircha yechilmagan xato savollar yo‘q. Darslarda yoki lug‘at mashqlarida xato qilsangiz, ular avtomatik shu yerga tushadi.
          </p>
          {onGoToLearn && (
            <button
              type="button"
              onClick={onGoToLearn}
              className="px-6 py-3 rounded-2xl bg-[#58cc02] hover:bg-[#61e002] text-white font-black text-sm uppercase tracking-wider shadow-[0_4px_0_#46a302] active:translate-y-1 active:shadow-none transition"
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
                        <span className="font-black text-[#15803d]">{item.missedPair.uz}</span>
                      </p>
                    ) : qObj ? (
                      <>
                        {qObj.math && (
                          <div className="py-1">
                            <SafeMath tex={qObj.math} className="text-blue-700 font-extrabold" />
                          </div>
                        )}
                        {qObj.options && (
                          <p className="font-bold text-[#15803d]">
                            To‘g‘ri javob:{" "}
                            <SafeMath tex={(qObj.options.find(o => o.correct) || {}).text || ""} />
                          </p>
                        )}
                        {qObj.formulaSlotCorrect && (
                          <p className="font-bold text-[#15803d]">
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
