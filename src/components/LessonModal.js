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
    ? `${question.formulaPrefix || ""}\\color{#1d4ed8}{\\boxed{${question.formulaSlotCorrect || ""}}}${question.formulaSuffix || ""}`
    : "";

  return (
    <div className="mt-5 p-4 sm:p-5 rounded-2xl bg-[#fff8e6] border-2 border-[#ffd43b] text-left space-y-3 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="text-xl leading-none">💡</span>
        <h4 className="font-black text-sm sm:text-base uppercase tracking-wider text-[#b37400]">
          {en ? 'Explanation and correct solution' : "Example Explanation and Correct Solution"}
        </h4>
      </div>

      {isMC && (
        <div className="space-y-2 text-sm">
          {question.math && (
            <div className="p-2.5 bg-white rounded-xl border border-amber-200 flex items-center gap-2 flex-wrap">
              <span className="text-xs font-black text-gray-500 uppercase">{en ? 'Given:' : "Given:"}</span>
              <SafeMath tex={question.math} className="text-blue-700 font-extrabold" />
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {pickedOpt && (
              <div className="p-2.5 bg-[#fff0f0] border border-[#ffb8b8] rounded-xl">
                <span className="block text-[11px] font-black uppercase text-[#cc2929]">{en ? 'Your answer:' : "Your answer:"}</span>
                <div className="font-bold text-[#cc2929] mt-0.5">
                  {pickedOpt.isPlainText ? pickedOpt.text : <SafeMath tex={pickedOpt.text} />}
                </div>
              </div>
            )}
            {correctOpt && (
              <div className="p-2.5 bg-[#eff6ff] border border-[#93c5fd] rounded-xl">
                <span className="block text-[11px] font-black uppercase text-[#1d4ed8]">{en ? 'Correct answer:' : "Correct answer:"}</span>
                <div className="font-bold text-[#1d4ed8] mt-0.5">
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
              {en ? 'You picked:' : "You have chosen:"} <SafeMath tex={selectedOption} />
            </p>
          )}
          <div className="p-3 bg-[#eff6ff] border border-[#93c5fd] rounded-xl flex flex-col items-center">
            <span className="text-[11px] font-black uppercase text-[#1d4ed8] self-start mb-1">
              {en ? 'Complete formula:' : "The exact formula is:"}
            </span>
            <SafeMath tex={completedFormula} inline={false} className="text-lg font-extrabold text-[#1d4ed8]" />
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
            {en ? 'Step-by-step explanation:' : "Step by step explanation:"}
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
        triggerKick("You've switched to another tab or app");
      }
    };

    const onWindowBlur = () => {
      if (blurTimer) clearTimeout(blurTimer);
      blurTimer = setTimeout(() => {
        if (!document.hasFocus() || document.visibilityState === 'hidden') {
          triggerKick("You left the exam window");
        }
      }, 150);
    };

    const onPageHide = () => {
      triggerKick("You have left the page");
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
          Strict Control • Anti-Cheat Active
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-800 mb-2">
          {lesson.title}
        </h2>
        <p className="text-sm font-bold text-gray-500 max-w-md mb-5">
          Familiarize yourself with the rules of the weekly 5-hour exam - it is forbidden to leave the site after it starts:
        </p>

        <div className="w-full max-w-md bg-red-50 border-2 border-red-200 rounded-2xl p-4 text-left space-y-2.5 mb-6 text-xs sm:text-sm font-bold text-gray-700">
          <p className="flex items-start gap-2">
            <span className="shrink-0">🚫</span>
            <span>If you switch to another tab, minimize the browser or go to an application like ChatGPT / Telegram / Calculator — <strong>you will be removed from the test immediately!</strong></span>
          </p>
          <p className="flex items-start gap-2">
            <span className="shrink-0">🔒</span>
            <span>In case of expulsion, your 5-hour attempt for this week will be closed and you will not be able to re-enter.</span>
          </p>
          <p className="flex items-start gap-2">
            <span className="shrink-0">📝</span>
            <span>Jami {initialTotal} a difficult question. Get started when you're ready!</span>
          </p>
        </div>

        <div className="w-full max-w-sm space-y-3">
          <Button3D variant="green" size="lg" onClick={() => setAntiCheatArmed(true)}>
            🛡️ Got it - Start Exam
          </Button3D>
          <Button3D variant="outline" size="lg" onClick={onClose}>
            ← Go back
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
          Anti-Cheating • Test Stopped
        </span>
        <h2 className="text-3xl font-black text-[#cc2929] mb-2">
          You failed the exam!
        </h2>
        <p className="text-gray-600 font-bold max-w-md mb-5">
          Reason: <span className="text-gray-900 font-black">{kickedOut.reason}</span>. Your attempt for this week has been canceled because you are not allowed to leave the site during the exam.
        </p>

        <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl px-6 py-4 mb-6 flex items-center gap-6">
          <div>
            <span className="block text-[10px] font-black uppercase text-gray-400">Solved</span>
            <span className="text-2xl font-black text-gray-700">{kickedOut.answeredCount} / {initialTotal}</span>
          </div>
          <div className="h-8 w-0.5 bg-gray-200" />
          <div>
            <span className="block text-[10px] font-black uppercase text-gray-400">Earned XP</span>
            <span className="text-2xl font-black text-[#ff4b4b]">0 XP</span>
          </div>
        </div>

        <div className="w-full max-w-sm">
          <Button3D variant="red" size="lg" onClick={onClose}>
            🗺️ Back to main page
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
        <h2 className="text-3xl font-black text-[#ff4b4b] mb-2">Your lives are gone!</h2>
        <p className="text-gray-600 font-bold max-w-md mb-5">
          Recover souls to continue the lesson or go back to the lesson map to read the rules.
        </p>

        {answerStatus === "wrong" && currentQ?.explanation && (
          <div className="max-w-md w-full bg-[#fff5f5] border-2 border-[#ffc9c9] rounded-2xl p-4 mb-6 text-left">
            <p className="text-xs font-black uppercase tracking-wider text-[#e03131] mb-1">
              Last error comment:
            </p>
            <p className="text-sm font-bold text-gray-700">{currentQ.explanation}</p>
          </div>
        )}

        <div className="w-full max-w-sm space-y-3">
          {onRefillHearts && (
            <Button3D variant="green" size="lg" onClick={handleRefillAndContinue}>
              ❤️ Recover souls for free (5 ❤️)
            </Button3D>
          )}
          <Button3D variant="outline" size="lg" onClick={onClose}>
            🗺️ Leaving the class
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
          {isJumpFail ? "10/10 Jump Condition Failed" : "Final Exam Failed"}
        </span>
        <h2 className="text-3xl font-black text-gray-800 mb-2">
          {isJumpFail ? "Error - jump aborted!" : "It was a little short!"}
        </h2>
        <p className="text-gray-600 font-bold max-w-md mb-6">
          {isJumpFail
            ? `All 10 questions (10/10 — 0 mistakes) must be answered correctly to unlock the next section in the jumping test. You ${examFailed.correct} You made a mistake after one correct answer.`
            : `At least to open the next section ${examFailed.required}/${examFailed.total} correct answer is required. Your result: ${examFailed.correct}/${examFailed.total}. Review the earlier lessons and try again!`}
        </p>

        <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl px-6 py-4 mb-6 flex items-center gap-6">
          <div>
            <span className="block text-[10px] font-black uppercase text-gray-400">Your result</span>
            <span className="text-2xl font-black text-[#ff4b4b]">
              {examFailed.correct} / {examFailed.total}
            </span>
          </div>
          <div className="h-8 w-0.5 bg-gray-200" />
          <div>
            <span className="block text-[10px] font-black uppercase text-gray-400">Required</span>
            <span className="text-2xl font-black text-[#2563eb]">
              {examFailed.required} / {examFailed.total}
            </span>
          </div>
        </div>

        <div className="w-full max-w-sm space-y-3">
          {onPlayAnotherRound && (
            <Button3D variant="blue" size="lg" onClick={onPlayAnotherRound}>
              🔄 Retry with 10 new questions
            </Button3D>
          )}
          <Button3D variant="outline" size="lg" onClick={onClose}>
            🗺️ Back to lessons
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
        <h2 className="text-3xl font-black text-[#2563eb] mb-2">
          {unlockedNewWorld
            ? "Congratulations! New Section Opened!"
            : isReviewMode
            ? "Review Completed!"
            : enTest
            ? "Test finished!"
            : "Lesson Completed!"}
        </h2>
        <p className="text-gray-500 font-bold mb-2">
          {unlockedNewWorld
            ? "You have passed the test! The Deep Algebra & SAT Pro section is now fully open to you."
            : isReviewMode
            ? `Great! You ${initialTotal} You have reworked the wrong question.`
            : enTest
            ? `You answered ${initialTotal} questions in «${lesson.title}».`
            : `You ${lesson.title} in class ${initialTotal} you did the exercise!`}
        </p>
        {poolSize > initialTotal && (
          <p className="text-xs font-extrabold text-[#1cb0f6] bg-blue-50 px-3 py-1 rounded-full mb-5">
            In the topic pool {poolSize} there is a question - the next one will have new ones!
          </p>
        )}

        {/* Stats Summary */}
        <div className="grid grid-cols-3 gap-3 mb-5 w-full max-w-md">
          <div className="bg-amber-50 border-2 border-amber-200 p-3.5 rounded-2xl">
            <span className="text-[11px] uppercase font-black text-amber-500">XP</span>
            <p className="text-xl sm:text-2xl font-black text-amber-600">+{lesson.xp}</p>
          </div>
          <div className="bg-sky-50 border-2 border-sky-200 p-3.5 rounded-2xl">
            <span className="text-[11px] uppercase font-black text-[#1cb0f6]">{enTest ? 'Gems' : "Diamonds"}</span>
            <p className="text-xl sm:text-2xl font-black text-[#1cb0f6]">+{gemsEarned} 💎</p>
          </div>
          <div className="bg-blue-50 border-2 border-blue-200 p-3.5 rounded-2xl">
            <span className="text-[11px] uppercase font-black text-blue-500">{enTest ? 'Accuracy' : "Accuracy"}</span>
            <p className="text-xl sm:text-2xl font-black text-blue-600">{accuracy}%</p>
          </div>
        </div>

        {/* Live Leaderboard Race Motivation Feedback */}
        {raceOutcome && raceOutcome.totalCount > 1 && (
          <div
            className={`w-full max-w-md mb-6 p-4 rounded-2xl border-2 text-left space-y-1.5 ${
              raceOutcome.overtaken?.length > 0
                ? 'bg-[#eff6ff] border-[#93c5fd]'
                : 'bg-[#eef9ff] border-[#84d8ff]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-500">
                🏁 Weekly League Race
              </span>
              <span className="text-xs font-black px-2 py-0.5 rounded-full bg-white border border-gray-200 text-gray-700">
                #{raceOutcome.newRank}-place
              </span>
            </div>

            {raceOutcome.overtaken && raceOutcome.overtaken.length > 0 ? (
              <p className="text-sm font-black text-[#1d4ed8]">
                🚀 Love it! You {raceOutcome.overtaken.slice(0, 2).map(u => `${u.avatar} ${u.name}`).join(', ')}
                {raceOutcome.overtaken.length > 2 ? ` and again ${raceOutcome.overtaken.length - 2} people` : ''}overtaking{' '}
                {raceOutcome.newRank}- you have been promoted!
              </p>
            ) : raceOutcome.newRank === 1 ? (
              <p className="text-sm font-black text-[#1d4ed8]">
                👑 You are number 1!
                {raceOutcome.secondPlace
                  ? ` ${raceOutcome.secondPlace.avatar} ${raceOutcome.secondPlace.name} dan +${raceOutcome.secondPlace.xpLead} XP ahead!`
                  : ''}
              </p>
            ) : (
              <p className="text-sm font-black text-[#0369a1]">
                📊 You are now {raceOutcome.newRank}- you are in place - you are actively moving forward in the race!
              </p>
            )}

            {raceOutcome.nextTarget && (
              <p className="text-xs font-bold text-gray-600">
                🎯 Next place ({raceOutcome.nextTarget.rank}- place - {raceOutcome.nextTarget.avatar}{' '}
                {raceOutcome.nextTarget.name}) again for{' '}
                <span className="font-black text-[#1cb0f6]">{raceOutcome.nextTarget.xpNeeded} XP</span> must!
              </p>
            )}

            {onOpenLeaderboard && (
              <button
                type="button"
                onClick={onOpenLeaderboard}
                className="text-xs font-black text-[#1cb0f6] hover:underline pt-0.5 inline-block"
              >
                🏆 View overall rating →
              </button>
            )}
          </div>
        )}

        <div className="w-full max-w-sm space-y-3">
          {unlockedNewWorld && onOpenWorld2 && (
            <Button3D variant="green" size="lg" onClick={onOpenWorld2}>
              🔥 Jump to Deep Algebra & SAT Pro
            </Button3D>
          )}
          {!unlockedNewWorld && onPlayAnotherRound && (
            <Button3D variant="blue" size="lg" onClick={onPlayAnotherRound}>
              🔄 More {initialTotal} a new question
            </Button3D>
          )}
          <Button3D variant={unlockedNewWorld ? "outline" : "green"} size="lg" onClick={onClose}>
            {enTest ? 'Continue' : "Continue"}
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
            } else if (confirm(enTest ? "Leave the test? Your current result will not be saved." : "Do you want to leave class? Current results are not saved.")) {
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
              <h3 className="text-lg font-black text-gray-800">Do you want to leave the exam?</h3>
              <p className="text-xs font-bold text-gray-500">
                Attention! If you leave after the exam has started, your attempt for this week will be canceled and you will not be able to re-enter!
              </p>
              <div className="flex gap-2">
                <Button3D variant="outline" size="sm" onClick={() => setShowInDomExitConfirm(false)} className="flex-1">
                  Continue
                </Button3D>
                <Button3D
                  variant="red"
                  size="sm"
                  onClick={() => {
                    onAntiCheatKick?.(lesson.id, {
                      reason: "You left the exam early",
                      answeredCount: statsRef.current.total,
                      correctCount: statsRef.current.correct
                    });
                    onClose();
                  }}
                  className="flex-1"
                >
                  Yes, exit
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
            title="Exiting the site/window will cancel the exam"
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
            {isJumpStrict ? "⚡ 10/10 Condition" : "🏆 Test: ≥8/10"}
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
            <span>Working on mistakes is rehearsing</span>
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
            ? "bg-[#dbeafe] border-[#93c5fd]"
            : answerStatus === "wrong"
            ? "bg-[#ffdfe0] border-[#ffb8b8]"
            : "bg-white border-gray-200"
        }`}
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            {answerStatus === "correct" && (
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-white text-[#2563eb] flex items-center justify-center text-2xl font-black shadow-sm shrink-0">
                  ✓
                </span>
                <div>
                  <p className="font-black text-xl text-[#2563eb]">
                    {enTest ? 'Correct!' : "Great! Correct answer!"}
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
                      ? "Error gone! 10/10 for the jump test."
                      : isExamMode
                      ? "Wrong answer! Let's move on to the next exam question."
                      : enTest
                      ? "Wrong answer. The question comes back at the end."
                      : "Wrong answer! It comes out again at the end of the lesson."}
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
              {enTest ? 'Check' : "Check"}
            </Button3D>
          ) : (
            <Button3D
              variant={answerStatus === "correct" ? "green" : "red"}
              size="md"
              onClick={handleContinue}
              className="ml-auto shrink-0"
            >
              {isJumpStrict && answerStatus === "wrong"
                ? (enTest ? "See result" : "View the result")
                : (enTest ? "Continue" : "Continue")}
            </Button3D>
          )}
        </div>
      </div>
    </div>
  );
}
