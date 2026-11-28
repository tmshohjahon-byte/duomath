const { useState, useEffect } = React;
import { SafeMath } from './SafeMath.js';
import { Button3D } from './UI.js';
import { sound } from '../services/audioService.js';

function getWatchedStorageKey(userId, itemId) {
  return `duomath_watched_${userId || 'guest'}_${itemId}`;
}

export function VideoTutorialView({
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
            : 'bg-gradient-to-r from-[#58cc02] to-[#16a34a]'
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
                        : 'bg-[#d7ffb8] text-[#46a302]'
                    }`}
                  >
                    {item.badge}
                  </span>
                  {isDone && (
                    <span className="px-2.5 py-0.5 rounded-full bg-green-100 text-green-700 text-[11px] font-black">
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
                        ? 'bg-[#ecfdf3] border-[#58cc02] text-[#15803d]'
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
