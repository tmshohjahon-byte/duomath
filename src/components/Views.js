const { useState } = React;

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

// 3. Classmates Leaderboard View (Live from Backend)
export function LeaderboardView({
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
