const { useState } = React;
import { Button3D } from './UI.js';

// Nazariya darsi: test boshlanishidan oldin mavzuni tushuntiradi.
// Har bir bo'lim o'z nazariya darsi bilan boshlanadi, keyin testlar ochiladi.
export function TheoryModal({ lesson, onComplete, onClose }) {
  const sections = Array.isArray(lesson?.sections) ? lesson.sections : [];
  const [done, setDone] = useState(false);

  const handleAck = () => {
    if (done) return;
    setDone(true);
    onComplete?.(lesson.id, lesson.xp || 10, {
      accuracy: 100,
      gemsEarned: 5,
      kind: 'theory'
    });
    onClose?.();
  };

  return (
    <div className="fixed inset-0 bg-[#f7f7f7] z-50 flex flex-col animate-fade-in">
      <div className="bg-white border-b-2 border-[#e5e5e5] px-4 py-3 flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onClose}
          className="w-9 h-9 rounded-xl bg-gray-100 text-gray-500 font-black text-lg hover:bg-gray-200 transition shrink-0"
          aria-label="Yopish"
        >
          ✕
        </button>
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-widest text-[#1cb0f6]">
            📘 Theory • before the test
          </p>
          <h2 className="text-sm sm:text-base font-black text-gray-800 truncate">{lesson?.title}</h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto overscroll-contain">
        <div className="max-w-2xl mx-auto px-4 py-5 space-y-4 pb-8">
          {sections.map((s, i) => (
            <section
              key={i}
              className="bg-white rounded-3xl border-2 border-[#e5e5e5] p-4 sm:p-5 space-y-2"
            >
              <h3 className="font-black text-gray-800 text-base flex items-start gap-2 leading-snug">
                <span className="w-6 h-6 shrink-0 rounded-lg bg-[#2563eb] text-white text-xs font-black flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <span>{s.heading}</span>
              </h3>
              {s.text && (
                <p className="text-sm font-bold text-gray-600 leading-relaxed">{s.text}</p>
              )}
              {Array.isArray(s.bullets) && s.bullets.length > 0 && (
                <ul className="space-y-1.5 pt-1">
                  {s.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm font-bold text-gray-700 leading-snug">
                      <span className="text-[#2563eb] shrink-0">●</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="bg-[#eef9ff] border-2 border-[#b9e6fe] rounded-3xl p-4">
            <p className="text-sm font-black text-[#0b7fb3]">📝 Are you ready? The next step is testing.</p>
            <p className="text-xs font-bold text-gray-600 mt-1 leading-relaxed">
              Even if you answer incorrectly, the lesson will not stop: the correct answer will be displayed and you will continue.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border-t-2 border-[#e5e5e5] p-4 shrink-0">
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-2">
          <Button3D variant="green" size="lg" className="flex-1" onClick={handleAck}>
            ✅ I understand - go to the test
          </Button3D>
          <Button3D variant="white" size="lg" onClick={onClose}>
            ← Back to the map
          </Button3D>
        </div>
      </div>
    </div>
  );
}
