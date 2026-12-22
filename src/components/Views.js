const { useState } = React;
import { COMPETITION_PRIZES, getCompetitionCountdowns } from '../data/trophyCatalog.js';
import { WorldService, WORLD1_INFO, WORLD2_INFO, PRO30_INFO } from '../services/worldService.js';
import { RivalService, PACE_OPTIONS } from '../services/rivalService.js';
import { TrophyBadgePill } from './TrophyBadge.js';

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
export function SubjectTopicBar({ subjects = [], activeSubject, activeTopic, onChangeSubject, onChangeTopic, className = "" }) {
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
export function LearningPathView({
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
export function GlossaryView({ units = [], onStartQuiz, heading = "Math Vocabulary" }) {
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
export function QuarterTestView({ poolCount = 0, result = null, onStart }) {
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
export function TestCenterView({ tests, mode = 'page' }) {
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
