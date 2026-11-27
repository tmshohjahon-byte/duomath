const { useState, useEffect } = React;
import { EXERCISE_TYPES } from '../types.js';
import { MultipleChoiceExercise, FormulaBuilderExercise, GlossaryMatchExercise } from './Exercises.js';
import { ProgressBar, Button3D } from './UI.js';
import { sound } from '../services/audioService.js';
import { LessonService } from '../services/lessonService.js';

export function LessonModal({
  lesson,
  sessionQuestions,
  poolSize,
  hearts,
  gems = 0,
  onClose,
  onComplete,
  onLoseHeart,
  onRefillHearts,
  onRecordMistake,
  onPlayAnotherRound
}) {
  // True FIFO Queue for Error Review (Xatolar ustida ishlash)
  const [queue, setQueue] = useState(() => [...(sessionQuestions || lesson.questions)]);
  const [stepCount, setStepCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [answerStatus, setAnswerStatus] = useState(null); // null, 'correct', 'wrong'
  const [finished, setFinished] = useState(false);
  const [stats, setStats] = useState({ correct: 0, total: 0 });

  const currentQ = queue[0];
  const initialTotal = (sessionQuestions || lesson.questions).length;
  const solvedCount = initialTotal - queue.length;
  const progressPercent = Math.min(
    100,
    Math.round(((solvedCount + (answerStatus === 'correct' ? 1 : 0)) / initialTotal) * 100)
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
    } else {
      sound.playIncorrect();
      setAnswerStatus("wrong");
      onRecordMistake?.(currentQ, lesson.id);
      onLoseHeart();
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
    if (answerStatus === "correct") {
      const nextQueue = queue.slice(1);
      setQueue(nextQueue);

      if (nextQueue.length === 0) {
        setFinished(true);
        sound.playFanfare();
        if (window.confetti) {
          window.confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
        }
        onComplete(lesson.id, lesson.xp);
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
      if (finished || hearts <= 0) return;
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
  }, [answerStatus, currentQ, selectedOption, matchedPairs, queue, finished, hearts, isCheckDisabled]);

  // Immediate stop when hearts reach 0 mid-lesson
  if (!finished && hearts <= 0) {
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
              {gems >= 20 ? "❤️ Jonlarni to‘ldirish (-20 💎)" : "❤️ Bepul jonlarni tiklash (5 ❤️)"}
            </Button3D>
          )}
          <Button3D variant="outline" size="lg" onClick={onClose}>
            🗺️ Darsdan chiqish
          </Button3D>
        </div>
      </div>
    );
  }

  // Victory Complete Screen
  if (finished) {
    const accuracy = Math.round((stats.correct / Math.max(1, stats.total)) * 100);
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-24 h-24 rounded-full bg-[#ffc800] text-white text-5xl flex items-center justify-center mb-6 shadow-[0_6px_0_#e6a800]">
          🏆
        </div>
        <h2 className="text-3xl font-black text-[#58cc02] mb-2">Dars Yakunlandi!</h2>
        <p className="text-gray-500 font-bold mb-2">Siz {lesson.title} darsidagi {initialTotal} ta mashqni bajardingiz!</p>
        {poolSize > initialTotal && (
          <p className="text-xs font-extrabold text-[#1cb0f6] bg-blue-50 px-3 py-1 rounded-full mb-6">
            Mavzu hovuzida {poolSize} ta savol bor — keyingisida yangilari tushadi!
          </p>
        )}

        {/* Stats Summary */}
        <div className="flex gap-4 mb-8 w-full max-w-sm justify-center">
          <div className="flex-1 bg-amber-50 border-2 border-amber-200 p-4 rounded-2xl">
            <span className="text-xs uppercase font-black text-amber-500">Mukofot</span>
            <p className="text-2xl font-black text-amber-600">+{lesson.xp} XP</p>
          </div>
          <div className="flex-1 bg-green-50 border-2 border-green-200 p-4 rounded-2xl">
            <span className="text-xs uppercase font-black text-green-500">Aniqlik</span>
            <p className="text-2xl font-black text-green-600">{accuracy}%</p>
          </div>
        </div>

        <div className="w-full max-w-sm space-y-3">
          {onPlayAnotherRound && (
            <Button3D variant="blue" size="lg" onClick={onPlayAnotherRound}>
              🔄 Yana {initialTotal} ta yangi savol
            </Button3D>
          )}
          <Button3D variant="green" size="lg" onClick={onClose}>
            Davom Etish
          </Button3D>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col justify-between">
      {/* Top Bar with Progress & Hearts */}
      <div className="max-w-3xl w-full mx-auto px-4 py-4 flex items-center gap-4">
        <button
          onClick={() => {
            if (confirm("Darsdan chiqmoqchimisiz? Joriy natijalar saqlanmaydi.")) {
              onClose();
            }
          }}
          className="text-gray-400 hover:text-gray-600 font-black text-2xl p-1"
        >
          ✕
        </button>

        <ProgressBar percent={progressPercent} />

        <span className="text-xs font-black text-gray-400 whitespace-nowrap">
          {Math.min(initialTotal, solvedCount + 1)} / {initialTotal}
        </span>

        <div className="flex items-center gap-1 font-black text-red-500 text-lg">
          <span>❤️</span>
          <span>{hearts}</span>
        </div>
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
            answerStatus={answerStatus}
          />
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
                  <p className="font-black text-xl text-[#58cc02]">Ajoyib! To‘g‘ri javob!</p>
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
                  <p className="font-black text-xl text-[#ff4b4b]">Xato javob! Dars oxirida qayta chiqadi.</p>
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
              Tekshirish
            </Button3D>
          ) : (
            <Button3D
              variant={answerStatus === "correct" ? "green" : "red"}
              size="md"
              onClick={handleContinue}
              className="ml-auto shrink-0"
            >
              Davom Etish
            </Button3D>
          )}
        </div>
      </div>
    </div>
  );
}
