const { useState, useEffect, useRef } = React;
import { EXERCISE_TYPES } from '../types.js';
import { MultipleChoiceExercise, FormulaBuilderExercise, GlossaryMatchExercise } from './Exercises.js';
import { SafeMath } from './SafeMath.js';
import { ProgressBar, Button3D } from './UI.js';
import { sound } from '../services/audioService.js';
import { LessonService } from '../services/lessonService.js';

function WrongExplanationCard({ question, selectedOption, en = false }) {
  if (!question) return null;

  const isMC = question.type === EXERCISE_TYPES.SAT_MC;
  const isFB = question.type === EXERCISE_TYPES.FORMULA_BUILDER;
  const isGL = question.type === EXERCISE_TYPES.GLOSSARY_MATCH;

  const correctOpt = isMC ? question.options?.find(o => o.correct) : null;
  const pickedOpt = isMC && selectedOption !== null ? question.options?.[selectedOption] : null;
  const completedFormula = isFB
    ? `${question.formulaPrefix || ""}\\color{#15803d}{\\boxed{${question.formulaSlotCorrect || ""}}}${question.formulaSuffix || ""}`
    : "";

  return (
    <div className="mt-5 p-4 sm:p-5 rounded-2xl bg-[#fff8e6] border-2 border-[#ffd43b] text-left space-y-3 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="text-xl leading-none">💡</span>
        <h4 className="font-black text-sm sm:text-base uppercase tracking-wider text-[#b37400]">
          {en ? 'Explanation and correct solution' : 'Misol Tushuntirishi va To‘g‘ri Yechim'}
        </h4>
      </div>

      {isMC && (
        <div className="space-y-2 text-sm">
          {question.math && (
            <div className="p-2.5 bg-white rounded-xl border border-amber-200 flex items-center gap-2 flex-wrap">
              <span className="text-xs font-black text-gray-500 uppercase">{en ? 'Given:' : 'Berilgan:'}</span>
              <SafeMath tex={question.math} className="text-blue-700 font-extrabold" />
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {pickedOpt && (
              <div className="p-2.5 bg-[#fff0f0] border border-[#ffb8b8] rounded-xl">
                <span className="block text-[11px] font-black uppercase text-[#cc2929]">{en ? 'Your answer:' : 'Sizning javobingiz:'}</span>
                <div className="font-bold text-[#cc2929] mt-0.5">
                  {pickedOpt.isPlainText ? pickedOpt.text : <SafeMath tex={pickedOpt.text} />}
                </div>
              </div>
            )}
            {correctOpt && (
              <div className="p-2.5 bg-[#ecfdf3] border border-[#86efac] rounded-xl">
                <span className="block text-[11px] font-black uppercase text-[#15803d]">{en ? 'Correct answer:' : 'To‘g‘ri javob:'}</span>
                <div className="font-bold text-[#15803d] mt-0.5">
                  {correctOpt.isPlainText ? correctOpt.text : <SafeMath tex={correctOpt.text} />}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {isFB && (
        <div className="space-y-2">
          {selectedOption && (
            <p className="text-xs font-bold text-[#cc2929]">
              {en ? 'You picked:' : 'Siz tanladingiz:'} <SafeMath tex={selectedOption} />
            </p>
          )}
          <div className="p-3 bg-[#ecfdf3] border border-[#86efac] rounded-xl flex flex-col items-center">
            <span className="text-[11px] font-black uppercase text-[#15803d] self-start mb-1">
              {en ? 'Complete formula:' : 'To‘liq to‘g‘ri formula:'}
            </span>
            <SafeMath tex={completedFormula} inline={false} className="text-lg font-extrabold text-[#15803d]" />
          </div>
        </div>
      )}

      {isGL && Array.isArray(question.pairs) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-white p-3 rounded-xl border border-amber-200">
          {question.pairs.map((p, i) => (
            <div key={i} className="text-xs font-bold text-gray-700">
              <span className="text-gray-900 font-black">{p.en}</span> — {p.uz}
            </div>
          ))}
        </div>
      )}

      {question.explanation && (
        <div className="p-3 bg-white rounded-xl border border-amber-200">
          <span className="block text-[11px] font-black uppercase text-[#b37400] mb-0.5">
            {en ? 'Step-by-step explanation:' : 'Qadam-baqadam izoh:'}
          </span>
          <p className="text-sm font-bold text-gray-700 leading-relaxed">{question.explanation}</p>
        </div>
      )}
    </div>
  );
}

export function LessonModal({
  lesson,
  sessionQuestions,
  poolSize,
  hearts,
  gems = 0,
  isReviewMode = false,
  raceOutcome = null,
  onOpenLeaderboard = null,
  onOpenWorld2 = null,
  onClose,
  onComplete,
  onLoseHeart,
  onRefillHearts,
  onRecordMistake,
  onReviewCorrect,
  onPlayAnotherRound,
  onAntiCheatKick = null,
  testLang = 'uz'
}) {
  // Testlar uchun butun oyna ingliz tilida ko‘rinadi (tanlov: uz / en).
  const enTest = testLang === 'en' && Boolean(lesson?.isTest);
  const examMode = lesson?.examMode || null; // 'gate' | 'jump' | null
  const isExamMode = examMode === 'gate' || examMode === 'jump';
  const isJumpStrict = examMode === 'jump';
  const isAntiCheat = Boolean(lesson?.antiCheat);

  // True FIFO Queue for Error Review (Xatolar ustida ishlash)
  const [queue, setQueue] = useState(() => [...(sessionQuestions || lesson.questions)]);
  const [stepCount, setStepCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [answerStatus, setAnswerStatus] = useState(null); // null, 'correct', 'wrong'
  const [finished, setFinished] = useState(false);
  const [examFailed, setExamFailed] = useState(null);
  const [antiCheatArmed, setAntiCheatArmed] = useState(!isAntiCheat);
  const [kickedOut, setKickedOut] = useState(null);
  const [showInDomExitConfirm, setShowInDomExitConfirm] = useState(false);
  const [stats, setStats] = useState({ correct: 0, total: 0 });

  const statsRef = useRef(stats);
  statsRef.current = stats;

  // Anti-Cheat watcher: immediately expels user from exam if they leave the page/tab/app
  useEffect(() => {
    if (!isAntiCheat || !antiCheatArmed || finished || examFailed || kickedOut) return;

    let blurTimer = null;
    const triggerKick = (reasonLabel) => {
      if (blurTimer) clearTimeout(blurTimer);
      setShowInDomExitConfirm(false);
      sound.playWarningAlarm();
      setKickedOut(prev => {
        if (prev) return prev;
        const payload = {
          reason: reasonLabel,
          answeredCount: statsRef.current.total,
          correctCount: statsRef.current.correct
        };
        onAntiCheatKick?.(lesson.id, payload);
        return payload;
      });
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        triggerKick("Boshqa tabga yoki boshqa ilovaga o‘tdingiz");
      }
    };

    const onWindowBlur = () => {
      if (blurTimer) clearTimeout(blurTimer);
      blurTimer = setTimeout(() => {
        if (!document.hasFocus() || document.visibilityState === 'hidden') {
          triggerKick("Imtihon oynasidan chiqib ketdingiz");
        }
      }, 150);
    };

    const onPageHide = () => {
      triggerKick("Sahifadan chiqib ketdingiz");
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onWindowBlur);
    window.addEventListener('pagehide', onPageHide);

    return () => {
      if (blurTimer) clearTimeout(blurTimer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('blur', onWindowBlur);
      window.removeEventListener('pagehide', onPageHide);
    };
  }, [isAntiCheat, antiCheatArmed, finished, examFailed, kickedOut, lesson?.id, onAntiCheatKick]);

  const currentQ = queue[0];
  const initialTotal = (sessionQuestions || lesson.questions).length;
  const solvedCount = initialTotal - queue.length;
  const answeredThisStep = answerStatus === 'correct' || (isExamMode && answerStatus === 'wrong');
  const progressPercent = Math.min(
    100,
    Math.round(((solvedCount + (answeredThisStep ? 1 : 0)) / Math.max(1, initialTotal)) * 100)
  );

  const isCheckDisabled =
    !currentQ ||
    (currentQ.type === EXERCISE_TYPES.SAT_MC && selectedOption === null) ||
    (currentQ.type === EXERCISE_TYPES.FORMULA_BUILDER && selectedOption === null) ||
    (currentQ.type === EXERCISE_TYPES.GLOSSARY_MATCH && matchedPairs.length !== currentQ.pairs.length);

  // Check current answer
  const handleCheck = () => {
    if (!currentQ || answerStatus !== null || isCheckDisabled) return;

    let userResponse = selectedOption;
    if (currentQ.type === EXERCISE_TYPES.GLOSSARY_MATCH) {
      userResponse = matchedPairs;
    }

    const { isCorrect } = LessonService.validateAnswer(currentQ, userResponse);

    setStats(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1
    }));

    if (isCorrect) {
      sound.playCorrect();
      setAnswerStatus("correct");
      if (isReviewMode) {
        onReviewCorrect?.(currentQ);
      }
    } else {
      if (isReviewMode) {
        sound.playWarningAlarm();
      } else {
        sound.playIncorrect();
      }
      setAnswerStatus("wrong");
      if (!isExamMode) {
        onRecordMistake?.(currentQ, currentQ.lessonId || lesson.id, { missedPair: currentQ.missedPair });
        // «Kechirimli» (forgiving) rejimda xatolar «uncha yomon emas»:
        // javob aytib davom etiladi, yurak yo‘qotilmaydi.
        if (!isReviewMode && !lesson?.forgiving) {
          onLoseHeart();
        }
      }
    }
  };

  // Recover lesson flow cleanly after refilling 0 hearts mid-lesson
  const handleRefillAndContinue = async () => {
    await onRefillHearts?.();
    if (answerStatus === "wrong" && queue.length > 0) {
      setQueue(prev => [...prev.slice(1), { ...prev[0], isRetry: true }]);
    }
    setSelectedOption(null);
    setMatchedPairs([]);
    setAnswerStatus(null);
  };

  // Continue to next question or complete
  const handleContinue = () => {
    if (isExamMode) {
      if (isJumpStrict && answerStatus === "wrong") {
        setExamFailed({
          reason: "jump_mistake",
          correct: stats.correct,
          total: initialTotal,
          required: initialTotal
        });
        return;
      }

      const nextQueue = queue.slice(1);
      setQueue(nextQueue);

      if (nextQueue.length === 0) {
        const required = lesson.passRequired || Math.min(initialTotal, 8);
        if (stats.correct < required) {
          setExamFailed({
            reason: "gate_score",
            correct: stats.correct,
            total: initialTotal,
            required
          });
          return;
        }
        const accuracy = Math.round((stats.correct / Math.max(1, initialTotal)) * 100);
        const gemsEarned = Number(lesson.gemsReward ?? 50);
        setFinished({ accuracy, gemsEarned, passedExam: true });
        sound.playFanfare();
        if (window.confetti) {
          window.confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
        }
        onComplete(lesson.id, lesson.xp, {
          accuracy,
          gemsEarned,
          kind: lesson.kind,
          passedExam: true,
          examMode
        });
        return;
      }
    } else if (answerStatus === "correct") {
      const nextQueue = queue.slice(1);
      setQueue(nextQueue);

      if (nextQueue.length === 0) {
        const accuracy = Math.round((stats.correct / Math.max(1, stats.total)) * 100);
        const baseGems = isReviewMode ? 10 : lesson.kind === "chest" ? 40 : 15;
        const accuracyBonus = accuracy === 100 ? (lesson.kind === "chest" ? 10 : 5) : 0;
        const gemsEarned = baseGems + accuracyBonus;
        setFinished({ accuracy, gemsEarned });
        sound.playFanfare();
        if (window.confetti) {
          window.confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
        }
        onComplete(lesson.id, lesson.xp, { accuracy, gemsEarned, kind: lesson.kind });
        return;
      }
    } else if (lesson?.forgiving) {
      // «Javobni aytamiz, keyin davom etamiz» rejimi: xato savol qaytarilmaydi,
      // to‘g‘ri javob va izoh ko‘rsatiladi, test esa davom etadi.
      const nextQueue = queue.slice(1);
      setQueue(nextQueue);

      if (nextQueue.length === 0) {
        const total = Math.max(1, stats.total);
        const accuracy = Math.round((stats.correct / total) * 100);
        const gemsEarned = lesson.kind === "chest" ? 40 : 15;
        setFinished({ accuracy, gemsEarned });
        sound.playFanfare();
        if (window.confetti) {
          window.confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
        }
        onComplete(lesson.id, lesson.xp, { accuracy, gemsEarned, kind: lesson.kind });
        return;
      }
    } else {
      // Xatolar ustida ishlash: Move failed question to the end of the FIFO queue
      setQueue(prev => [...prev.slice(1), { ...prev[0], isRetry: true }]);
    }

    setStepCount(s => s + 1);
    setSelectedOption(null);
    setMatchedPairs([]);
    setAnswerStatus(null);
  };

  // Keyboard navigation: 1, 2, 3, 4 for options, Enter for Check/Continue
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (finished || examFailed || kickedOut || !antiCheatArmed || (!isReviewMode && !isExamMode && hearts <= 0)) return;
      if (answerStatus !== null) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleContinue();
        }
        return;
      }
      if (e.key === "Enter" && !isCheckDisabled) {
        e.preventDefault();
        handleCheck();
        return;
      }
      if (currentQ?.type === EXERCISE_TYPES.SAT_MC && ["1", "2", "3", "4"].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (currentQ.options[idx]) {
          sound.playPop();
          setSelectedOption(idx);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [answerStatus, currentQ, selectedOption, matchedPairs, queue, finished, examFailed, kickedOut, antiCheatArmed, hearts, isCheckDisabled, isExamMode]);

  // Pre-Exam Anti-Cheat Rules Confirmation Screen
  if (isAntiCheat && !antiCheatArmed && !kickedOut && !finished) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-20 h-20 rounded-2xl bg-amber-100 border-4 border-amber-300 text-4xl flex items-center justify-center mb-5 shadow-sm">
          🛡️
        </div>
        <span className="text-xs font-black uppercase tracking-widest bg-red-100 text-[#cc2929] px-3 py-1 rounded-full mb-3">
          Qat’iy Nazorat • Anti-Cheat Faol
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-800 mb-2">
          {lesson.title}
        </h2>
        <p className="text-sm font-bold text-gray-500 max-w-md mb-5">
          Haftalik 5 soatlik imtihon qoidalari bilan tanishing — boshlangandan so‘ng saytdan chiqish taqiqlanadi:
        </p>

        <div className="w-full max-w-md bg-red-50 border-2 border-red-200 rounded-2xl p-4 text-left space-y-2.5 mb-6 text-xs sm:text-sm font-bold text-gray-700">
          <p className="flex items-start gap-2">
            <span className="shrink-0">🚫</span>
            <span>Boshqa tabga o‘tsangiz, brauzerni minimallashtirsangiz yoki ChatGPT / Telegram / Kalkulyator kabi ilovaga chiqsangiz — <strong>testdan darhol chiqarilasiz!</strong></span>
          </p>
          <p className="flex items-start gap-2">
            <span className="shrink-0">🔒</span>
            <span>Chiqarib yuborilgan taqdirda ushbu haftalik 5 soatlik urinishingiz yopiladi va qayta kira olmaysiz.</span>
          </p>
          <p className="flex items-start gap-2">
            <span className="shrink-0">📝</span>
            <span>Jami {initialTotal} ta qiyin savol. Tayyor bo‘lsangiz boshlang!</span>
          </p>
        </div>

        <div className="w-full max-w-sm space-y-3">
          <Button3D variant="green" size="lg" onClick={() => setAntiCheatArmed(true)}>
            🛡️ Tushundim — Imtihonni Boshlash
          </Button3D>
          <Button3D variant="outline" size="lg" onClick={onClose}>
            ← Orqaga qaytish
          </Button3D>
        </div>
      </div>
    );
  }

  // Anti-Cheat Expelled / Disqualified Screen
  if (kickedOut) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-24 h-24 rounded-full bg-[#ffdfe0] border-4 border-[#ff4b4b] text-5xl flex items-center justify-center mb-5 shadow-md animate-bounce">
          🚨
        </div>
        <span className="text-xs font-black uppercase tracking-widest bg-[#ff4b4b] text-white px-3 py-1 rounded-full mb-3">
          Anti-Cheating • Test To‘xtatildi
        </span>
        <h2 className="text-3xl font-black text-[#cc2929] mb-2">
          Imtihondan Chiqarildingiz!
        </h2>
        <p className="text-gray-600 font-bold max-w-md mb-5">
          Sabab: <span className="text-gray-900 font-black">{kickedOut.reason}</span>. Imtihon vaqtida saytdan chiqish taqiqlanganligi sababli bu haftalik urinishingiz bekor qilindi.
        </p>

        <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl px-6 py-4 mb-6 flex items-center gap-6">
          <div>
            <span className="block text-[10px] font-black uppercase text-gray-400">Ishlangan</span>
            <span className="text-2xl font-black text-gray-700">{kickedOut.answeredCount} / {initialTotal}</span>
          </div>
          <div className="h-8 w-0.5 bg-gray-200" />
          <div>
            <span className="block text-[10px] font-black uppercase text-gray-400">Olingan XP</span>
            <span className="text-2xl font-black text-[#ff4b4b]">0 XP</span>
          </div>
        </div>

        <div className="w-full max-w-sm">
          <Button3D variant="red" size="lg" onClick={onClose}>
            🗺️ Asosiy sahifaga qaytish
          </Button3D>
        </div>
      </div>
    );
  }

  // Immediate stop when hearts reach 0 mid-lesson (not applied in Review or Gate/Jump exams)
  if (!finished && !examFailed && !isReviewMode && !isExamMode && hearts <= 0) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-24 h-24 rounded-full bg-[#ffdfe0] border-4 border-[#ffb8b8] text-5xl flex items-center justify-center mb-5 shadow-sm">
          💔
        </div>
        <h2 className="text-3xl font-black text-[#ff4b4b] mb-2">Jonlaringiz tugadi!</h2>
        <p className="text-gray-600 font-bold max-w-md mb-5">
          Darsni davom ettirish uchun jonlarni tiklang yoki o‘quv xaritasiga qaytib qoidalar bilan tanishing.
        </p>

        {answerStatus === "wrong" && currentQ?.explanation && (
          <div className="max-w-md w-full bg-[#fff5f5] border-2 border-[#ffc9c9] rounded-2xl p-4 mb-6 text-left">
            <p className="text-xs font-black uppercase tracking-wider text-[#e03131] mb-1">
              So‘nggi xato izohi:
            </p>
            <p className="text-sm font-bold text-gray-700">{currentQ.explanation}</p>
          </div>
        )}

        <div className="w-full max-w-sm space-y-3">
          {onRefillHearts && (
            <Button3D variant="green" size="lg" onClick={handleRefillAndContinue}>
              ❤️ Jonlarni bepul tiklash (5 ❤️)
            </Button3D>
          )}
          <Button3D variant="outline" size="lg" onClick={onClose}>
            🗺️ Darsdan chiqish
          </Button3D>
        </div>
      </div>
    );
  }

  // Exam Failed Screen (Strict 10/10 Jump Test or 80%+ Gate Exam)
  if (examFailed) {
    const isJumpFail = examFailed.reason === "jump_mistake";
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-24 h-24 rounded-full bg-[#ffdfe0] border-4 border-[#ffb8b8] text-5xl flex items-center justify-center mb-5 shadow-sm">
          {isJumpFail ? "⚡" : "🛡️"}
        </div>
        <span className="text-xs font-black uppercase tracking-widest bg-[#ffdfe0] text-[#cc2929] px-3 py-1 rounded-full mb-3">
          {isJumpFail ? "10/10 Sakrash Sharti Bajarilmadi" : "Yakuniy Sinovdan O‘tilmadi"}
        </span>
        <h2 className="text-3xl font-black text-gray-800 mb-2">
          {isJumpFail ? "Xato ketdi — sakrash to‘xtatildi!" : "Biroz kamlik qildi!"}
        </h2>
        <p className="text-gray-600 font-bold max-w-md mb-6">
          {isJumpFail
            ? `Sakrash imtihonida keyingi bo‘limni ochish uchun 10 ta savolning barchasini (10/10 — 0 xato) to‘g‘ri yechish shart. Siz ${examFailed.correct} ta to‘g‘ri javobdan keyin xato qildingiz.`
            : `Keyingi bo‘limni ochish uchun kamida ${examFailed.required}/${examFailed.total} to‘g‘ri javob kerak. Sizning natijangiz: ${examFailed.correct}/${examFailed.total}. Avvalgi darslarni takrorlab yana urinib ko‘ring!`}
        </p>

        <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl px-6 py-4 mb-6 flex items-center gap-6">
          <div>
            <span className="block text-[10px] font-black uppercase text-gray-400">Sizning natija</span>
            <span className="text-2xl font-black text-[#ff4b4b]">
              {examFailed.correct} / {examFailed.total}
            </span>
          </div>
          <div className="h-8 w-0.5 bg-gray-200" />
          <div>
            <span className="block text-[10px] font-black uppercase text-gray-400">Talab qilinadi</span>
            <span className="text-2xl font-black text-[#58cc02]">
              {examFailed.required} / {examFailed.total}
            </span>
          </div>
        </div>

        <div className="w-full max-w-sm space-y-3">
          {onPlayAnotherRound && (
            <Button3D variant="blue" size="lg" onClick={onPlayAnotherRound}>
              🔄 Yangi 10 savol bilan qayta urinish
            </Button3D>
          )}
          <Button3D variant="outline" size="lg" onClick={onClose}>
            🗺️ Darslarga qaytish
          </Button3D>
        </div>
      </div>
    );
  }

  // Victory Complete Screen
  if (finished) {
    const accuracy = finished?.accuracy ?? Math.round((stats.correct / Math.max(1, stats.total)) * 100);
    const gemsEarned = finished?.gemsEarned ?? (isReviewMode ? 10 : lesson.kind === "chest" ? 40 : 15);
    const unlockedNewWorld = Boolean(finished?.passedExam);
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-24 h-24 rounded-full bg-[#ffc800] text-white text-5xl flex items-center justify-center mb-6 shadow-[0_6px_0_#e6a800]">
          {unlockedNewWorld ? "🔥" : "🏆"}
        </div>
        <h2 className="text-3xl font-black text-[#58cc02] mb-2">
          {unlockedNewWorld
            ? "Tabriklaymiz! Yangi Bo‘lim Ochildi!"
            : isReviewMode
            ? "Review Yakunlandi!"
            : enTest
            ? "Test finished!"
            : "Dars Yakunlandi!"}
        </h2>
        <p className="text-gray-500 font-bold mb-2">
          {unlockedNewWorld
            ? "Siz sinovdan muvaffaqiyatli o‘tdingiz! Endi «Chuqur Algebra & SAT Pro» bo‘limi siz uchun to‘liq ochiq."
            : isReviewMode
            ? `Ajoyib! Siz ${initialTotal} ta xato savolni qayta ishlab tozaladingiz.`
            : enTest
            ? `You answered ${initialTotal} questions in «${lesson.title}».`
            : `Siz ${lesson.title} darsidagi ${initialTotal} ta mashqni bajardingiz!`}
        </p>
        {poolSize > initialTotal && (
          <p className="text-xs font-extrabold text-[#1cb0f6] bg-blue-50 px-3 py-1 rounded-full mb-5">
            Mavzu hovuzida {poolSize} ta savol bor — keyingisida yangilari tushadi!
          </p>
        )}

        {/* Stats Summary */}
        <div className="grid grid-cols-3 gap-3 mb-5 w-full max-w-md">
          <div className="bg-amber-50 border-2 border-amber-200 p-3.5 rounded-2xl">
            <span className="text-[11px] uppercase font-black text-amber-500">XP</span>
            <p className="text-xl sm:text-2xl font-black text-amber-600">+{lesson.xp}</p>
          </div>
          <div className="bg-sky-50 border-2 border-sky-200 p-3.5 rounded-2xl">
            <span className="text-[11px] uppercase font-black text-[#1cb0f6]">{enTest ? 'Gems' : 'Olmos'}</span>
            <p className="text-xl sm:text-2xl font-black text-[#1cb0f6]">+{gemsEarned} 💎</p>
          </div>
          <div className="bg-green-50 border-2 border-green-200 p-3.5 rounded-2xl">
            <span className="text-[11px] uppercase font-black text-green-500">{enTest ? 'Accuracy' : 'Aniqlik'}</span>
            <p className="text-xl sm:text-2xl font-black text-green-600">{accuracy}%</p>
          </div>
        </div>

        {/* Live Leaderboard Race Motivation Feedback */}
        {raceOutcome && raceOutcome.totalCount > 1 && (
          <div
            className={`w-full max-w-md mb-6 p-4 rounded-2xl border-2 text-left space-y-1.5 ${
              raceOutcome.overtaken?.length > 0
                ? 'bg-[#f0fdf4] border-[#86efac]'
                : 'bg-[#eef9ff] border-[#84d8ff]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-500">
                🏁 Haftalik Liga Poygasi
              </span>
              <span className="text-xs font-black px-2 py-0.5 rounded-full bg-white border border-gray-200 text-gray-700">
                #{raceOutcome.newRank}-o‘rin
              </span>
            </div>

            {raceOutcome.overtaken && raceOutcome.overtaken.length > 0 ? (
              <p className="text-sm font-black text-[#15803d]">
                🚀 Qoyil! Siz {raceOutcome.overtaken.slice(0, 2).map(u => `${u.avatar} ${u.name}`).join(', ')}
                {raceOutcome.overtaken.length > 2 ? ` va yana ${raceOutcome.overtaken.length - 2} kishi` : ''}dan o‘zib ketib,{' '}
                {raceOutcome.newRank}-o‘ringa ko‘tarildingiz!
              </p>
            ) : raceOutcome.newRank === 1 ? (
              <p className="text-sm font-black text-[#15803d]">
                👑 Siz 1-o‘rindasiz!
                {raceOutcome.secondPlace
                  ? ` ${raceOutcome.secondPlace.avatar} ${raceOutcome.secondPlace.name} dan +${raceOutcome.secondPlace.xpLead} XP oldindasiz!`
                  : ''}
              </p>
            ) : (
              <p className="text-sm font-black text-[#0369a1]">
                📊 Siz hozir {raceOutcome.newRank}-o‘rindasiz — poygada faol oldinga intilyapsiz!
              </p>
            )}

            {raceOutcome.nextTarget && (
              <p className="text-xs font-bold text-gray-600">
                🎯 Keyingi o‘rin ({raceOutcome.nextTarget.rank}-o‘rin — {raceOutcome.nextTarget.avatar}{' '}
                {raceOutcome.nextTarget.name}) uchun yana{' '}
                <span className="font-black text-[#1cb0f6]">{raceOutcome.nextTarget.xpNeeded} XP</span> kerak!
              </p>
            )}

            {onOpenLeaderboard && (
              <button
                type="button"
                onClick={onOpenLeaderboard}
                className="text-xs font-black text-[#1cb0f6] hover:underline pt-0.5 inline-block"
              >
                🏆 Umumiy reytingni ko‘rish →
              </button>
            )}
          </div>
        )}

        <div className="w-full max-w-sm space-y-3">
          {unlockedNewWorld && onOpenWorld2 && (
            <Button3D variant="green" size="lg" onClick={onOpenWorld2}>
              🔥 «Chuqur Algebra & SAT Pro» ga O‘tish
            </Button3D>
          )}
          {!unlockedNewWorld && onPlayAnotherRound && (
            <Button3D variant="blue" size="lg" onClick={onPlayAnotherRound}>
              🔄 Yana {initialTotal} ta yangi savol
            </Button3D>
          )}
          <Button3D variant={unlockedNewWorld ? "outline" : "green"} size="lg" onClick={onClose}>
            {enTest ? 'Continue' : 'Davom Etish'}
          </Button3D>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col justify-between">
      {/* Top Bar with Progress & Hearts */}
      <div className="max-w-3xl w-full mx-auto px-4 py-4 flex items-center gap-4 relative">
        <button
          onClick={() => {
            if (isAntiCheat) {
              setShowInDomExitConfirm(true);
            } else if (confirm(enTest ? "Leave the test? Your current result will not be saved." : "Darsdan chiqmoqchimisiz? Joriy natijalar saqlanmaydi.")) {
              onClose();
            }
          }}
          className="text-gray-400 hover:text-gray-600 font-black text-2xl p-1"
        >
          ✕
        </button>

        {showInDomExitConfirm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl border-2 border-red-200 max-w-sm w-full p-6 text-center space-y-4 shadow-2xl">
              <div className="text-3xl">⚠️</div>
              <h3 className="text-lg font-black text-gray-800">Imtihondan chiqmoqchimisiz?</h3>
              <p className="text-xs font-bold text-gray-500">
                Diqqat! Imtihon boshlangandan keyin tark etsangiz, bu haftalik urinishingiz bekor qilinadi va qayta kira olmaysiz!
              </p>
              <div className="flex gap-2">
                <Button3D variant="outline" size="sm" onClick={() => setShowInDomExitConfirm(false)} className="flex-1">
                  Davom etish
                </Button3D>
                <Button3D
                  variant="red"
                  size="sm"
                  onClick={() => {
                    onAntiCheatKick?.(lesson.id, {
                      reason: "Imtihondan muddatidan oldin chiqib ketdingiz",
                      answeredCount: statsRef.current.total,
                      correctCount: statsRef.current.correct
                    });
                    onClose();
                  }}
                  className="flex-1"
                >
                  Ha, chiqish
                </Button3D>
              </div>
            </div>
          </div>
        )}

        <ProgressBar percent={progressPercent} />

        <span className="text-xs font-black text-gray-400 whitespace-nowrap">
          {Math.min(initialTotal, solvedCount + 1)} / {initialTotal}
        </span>

        {isAntiCheat && (
          <span
            className="hidden sm:inline-block text-[10px] font-black px-2 py-1 rounded-xl bg-red-50 text-[#cc2929] border border-red-200 whitespace-nowrap"
            title="Sayt/oynadan chiqsangiz imtihon bekor qilinadi"
          >
            🛡️ Anti-Cheat
          </span>
        )}

        {isReviewMode ? (
          <span className="text-xs font-black px-2.5 py-1 rounded-xl bg-[#ffdfe0] text-[#cc2929] border border-[#ffb8b8] whitespace-nowrap">
            🔁 Review
          </span>
        ) : isExamMode ? (
          <span className={`text-xs font-black px-2.5 py-1 rounded-xl border whitespace-nowrap ${
            isJumpStrict
              ? 'bg-purple-50 text-purple-700 border-purple-200'
              : 'bg-amber-50 text-amber-700 border-amber-300'
          }`}>
            {isJumpStrict ? '⚡ 10/10 Shart' : '🏆 Sinov: ≥8/10'}
          </span>
        ) : (
          <div className="flex items-center gap-1 font-black text-red-500 text-lg">
            <span>❤️</span>
            <span>{hearts}</span>
          </div>
        )}
      </div>

      {/* Main Exercise Viewport */}
      <div className="max-w-2xl w-full mx-auto px-4 py-6 flex-1 flex flex-col justify-center overflow-y-auto">
        {currentQ?.isRetry && (
          <div className="mb-4 inline-flex items-center gap-2 self-start bg-amber-50 border-2 border-amber-200 text-amber-700 px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider">
            <span>🔁</span>
            <span>Xatolar ustida ishlash — qayta mashq</span>
          </div>
        )}

        {currentQ?.type === EXERCISE_TYPES.SAT_MC && (
          <MultipleChoiceExercise
            key={`${currentQ.id}-${stepCount}`}
            question={currentQ}
            selectedOption={selectedOption}
            onSelectOption={(idx) => {
              sound.playPop();
              setSelectedOption(idx);
            }}
            answerStatus={answerStatus}
          />
        )}

        {currentQ?.type === EXERCISE_TYPES.FORMULA_BUILDER && (
          <FormulaBuilderExercise
            key={`${currentQ.id}-${stepCount}`}
            question={currentQ}
            selectedOption={selectedOption}
            onSelectOption={(token) => {
              sound.playPop();
              setSelectedOption(token);
            }}
            answerStatus={answerStatus}
          />
        )}

        {currentQ?.type === EXERCISE_TYPES.GLOSSARY_MATCH && (
          <GlossaryMatchExercise
            key={`${currentQ.id}-${stepCount}`}
            question={currentQ}
            matchedPairs={matchedPairs}
            onPairMatched={(pairId) => setMatchedPairs(prev => [...prev, pairId])}
            onWrongPairMatch={(pairObj) =>
              onRecordMistake?.(currentQ, currentQ.lessonId || lesson.id, { missedPair: pairObj })
            }
            answerStatus={answerStatus}
          />
        )}

        {answerStatus === "wrong" && (
          <WrongExplanationCard question={currentQ} selectedOption={selectedOption} en={enTest} />
        )}
      </div>

      {/* Duolingo Signature Bottom Feedback Bar */}
      <div
        className={`border-t-2 py-4 px-6 transition-colors duration-200 ${
          answerStatus === "correct"
            ? "bg-[#d7ffb8] border-[#b8f28b]"
            : answerStatus === "wrong"
            ? "bg-[#ffdfe0] border-[#ffb8b8]"
            : "bg-white border-gray-200"
        }`}
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            {answerStatus === "correct" && (
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-white text-[#58cc02] flex items-center justify-center text-2xl font-black shadow-sm shrink-0">
                  ✓
                </span>
                <div>
                  <p className="font-black text-xl text-[#58cc02]">
                    {enTest ? 'Correct!' : 'Ajoyib! To‘g‘ri javob!'}
                  </p>
                  {currentQ?.explanation && (
                    <p className="text-xs font-bold text-gray-600 mt-0.5">{currentQ.explanation}</p>
                  )}
                </div>
              </div>
            )}

            {answerStatus === "wrong" && (
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-white text-[#ff4b4b] flex items-center justify-center text-2xl font-black shadow-sm shrink-0">
                  ✕
                </span>
                <div>
                  <p className="font-black text-xl text-[#ff4b4b]">
                    {isJumpStrict
                      ? "Xato ketdi! Sakrash testi uchun 10/10 shart."
                      : isExamMode
                      ? "Xato javob! Keyingi imtihon savoliga o‘tamiz."
                      : enTest
                      ? "Wrong answer. The question comes back at the end."
                      : "Xato javob! Dars oxirida qayta chiqadi."}
                  </p>
                  {currentQ?.explanation && (
                    <p className="text-xs font-bold text-gray-700 mt-0.5">{currentQ.explanation}</p>
                  )}
                </div>
              </div>
            )}
          </div>

          {answerStatus === null ? (
            <Button3D
              variant="green"
              size="md"
              disabled={isCheckDisabled}
              onClick={handleCheck}
              className="ml-auto shrink-0"
            >
              {enTest ? 'Check' : 'Tekshirish'}
            </Button3D>
          ) : (
            <Button3D
              variant={answerStatus === "correct" ? "green" : "red"}
              size="md"
              onClick={handleContinue}
              className="ml-auto shrink-0"
            >
              {isJumpStrict && answerStatus === "wrong"
                ? (enTest ? "See result" : "Natijani ko‘rish")
                : (enTest ? "Continue" : "Davom Etish")}
            </Button3D>
          )}
        </div>
      </div>
    </div>
  );
}
