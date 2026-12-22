const { useState } = React;
import { SafeMath } from './SafeMath.js';
import { sound } from '../services/audioService.js';

// Exercise 1: SAT Multiple Choice
export function MultipleChoiceExercise({
  question,
  selectedOption,
  onSelectOption,
  answerStatus
}) {
  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs uppercase tracking-widest font-black text-[#1cb0f6]">
          {question.mathPlain ? "To‘g‘ri javobni tanlang" : "SAT Multiple Choice"}
        </span>
        <h3 className="text-2xl font-black text-gray-800 mt-1">
          {question.promptEn || question.question}
        </h3>
        {question.promptEn && question.promptEn !== question.question && (
          <p className="text-sm font-bold text-gray-400 mt-1">{question.question}</p>
        )}
        {question.math && (
          <div className={`mt-4 p-5 bg-gray-50 rounded-2xl border-2 border-gray-100 flex items-center justify-center ${question.mathPlain ? "text-center" : ""}`}>
            {question.mathPlain ? (
              <p className="text-xl sm:text-2xl font-extrabold text-gray-800 leading-snug">{question.math}</p>
            ) : (
              <SafeMath tex={question.math} inline={false} className="text-2xl text-blue-700 font-extrabold" />
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        {question.options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          let cardStyle = "bg-white border-2 border-gray-200 shadow-[0_4px_0_#e5e5e5] hover:bg-gray-50 text-gray-700";

          if (answerStatus !== null) {
            if (opt.correct) {
              cardStyle = "bg-[#dbeafe] border-2 border-[#2563eb] shadow-[0_4px_0_#1d4ed8] text-[#1d4ed8]";
            } else if (isSelected && !opt.correct) {
              cardStyle = "bg-[#ffdfe0] border-2 border-[#ff4b4b] shadow-[0_4px_0_#ea2b2b] text-[#ea2b2b]";
            }
          } else if (isSelected) {
            cardStyle = "bg-[#ddf4ff] border-2 border-[#84d8ff] shadow-[0_4px_0_#84d8ff] text-[#1899d6]";
          }

          return (
            <button
              key={idx}
              disabled={answerStatus !== null}
              onClick={() => onSelectOption(idx)}
              className={`p-4 rounded-2xl text-left font-bold text-lg flex items-center gap-4 transition-all active:translate-y-1 active:shadow-none ${cardStyle}`}
            >
              <span className="w-8 h-8 rounded-lg border-2 border-gray-200 flex items-center justify-center text-xs font-black shrink-0">
                {opt.label || idx + 1}
              </span>
              <span className="flex-1">
                {opt.isPlainText ? (
                  <span className="text-base font-extrabold leading-snug">{opt.text}</span>
                ) : (
                  <SafeMath tex={opt.text} />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Exercise 2: Formula Builder / Fill in the blank (renders unified formula in one SafeMath with \square)
export function FormulaBuilderExercise({
  question,
  selectedOption,
  onSelectOption,
  answerStatus
}) {
  const slotColor =
    answerStatus === "correct"
      ? "#2563eb"
      : answerStatus === "wrong"
      ? "#ff4b4b"
      : "#1cb0f6";

  const slotTex = selectedOption
    ? `\\color{${slotColor}}{\\boxed{${selectedOption}}}`
    : `\\color{#9ca3af}{\\square}`;

  const combinedFormula = `${question.formulaPrefix || ""}${slotTex}${question.formulaSuffix || ""}`;

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs uppercase tracking-widest font-black text-[#2563eb]">
          Formulani To‘ldiring
        </span>
        <h3 className="text-2xl font-black text-gray-800 mt-1">
          {question.promptEn || question.question}
        </h3>
        {question.promptEn && question.promptEn !== question.question && (
          <p className="text-sm font-bold text-gray-400 mt-1">{question.question}</p>
        )}
      </div>

      {/* Unified Formula with Interactive Blank Slot (\square) */}
      <div
        onClick={() => {
          if (answerStatus === null && selectedOption) onSelectOption(null);
        }}
        className={`p-6 bg-gray-50 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition ${
          selectedOption && answerStatus === null
            ? "border-[#84d8ff] bg-[#f7fcff] cursor-pointer"
            : "border-gray-200"
        }`}
        title={selectedOption && answerStatus === null ? "Tozalash uchun bosing" : ""}
      >
        <SafeMath
          tex={combinedFormula}
          inline={false}
          className="text-2xl text-gray-800 font-extrabold"
        />
        {answerStatus === null && (
          <span className="text-[11px] font-bold text-gray-400">
            {selectedOption
              ? "Boshqa variant tanlash yoki bo‘shatish uchun formula ustiga bosing"
              : "Pastdagi tugmalardan □ o‘rniga mos ifodani tanlang"}
          </span>
        )}
      </div>

      {/* Token Choices */}
      <div className="flex justify-center gap-3 pt-2 flex-wrap">
        {question.tokens.map((token, idx) => (
          <button
            key={idx}
            disabled={answerStatus !== null}
            onClick={() => onSelectOption(token)}
            className={`min-w-[4.25rem] px-4 h-14 rounded-2xl font-black text-xl border-2 transition active:translate-y-1 active:shadow-none ${
              selectedOption === token
                ? "bg-[#ddf4ff] border-[#84d8ff] shadow-[0_4px_0_#84d8ff] text-[#1899d6]"
                : "bg-white border-gray-200 shadow-[0_4px_0_#e5e5e5] text-gray-700 hover:bg-gray-50"
            }`}
          >
            <SafeMath tex={token} />
          </button>
        ))}
      </div>
    </div>
  );
}

// Exercise 3: Glossary Matching Pairs
export function GlossaryMatchExercise({
  question,
  matchedPairs,
  onPairMatched,
  onWrongPairMatch,
  answerStatus
}) {
  const [chips] = useState(() => {
    const enChips = question.pairs.map(p => ({ id: `en_${p.en}`, text: p.en, pairId: p.en, lang: 'en' }));
    const uzChips = question.pairs.map(p => ({ id: `uz_${p.en}`, text: p.uz, pairId: p.en, lang: 'uz' }));
    const arr = [...enChips, ...uzChips];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  });

  const [selectedChip, setSelectedChip] = useState(null);
  const [mismatchHint, setMismatchHint] = useState(null);
  const reportedWrongRef = React.useRef(new Set());

  const handleChipClick = (chip) => {
    if (matchedPairs.includes(chip.pairId) || answerStatus !== null) return;
    sound.playPop();

    if (!selectedChip) {
      setSelectedChip(chip);
      return;
    }

    if (selectedChip.id === chip.id) {
      setSelectedChip(null);
      return;
    }

    // Switching between two chips of the same language isn't a translation error
    if (selectedChip.lang === chip.lang) {
      setSelectedChip(chip);
      return;
    }

    // Match validation
    if (selectedChip.pairId === chip.pairId) {
      sound.playCorrect();
      setMismatchHint(null);
      onPairMatched(chip.pairId);
      setSelectedChip(null);
    } else {
      sound.playIncorrect();
      const enChip = selectedChip.lang === 'en' ? selectedChip : chip;
      const rightPair = question.pairs.find(p => p.en === enChip.pairId);
      if (rightPair) {
        setMismatchHint({
          en: rightPair.en,
          uz: rightPair.uz,
          wrongIds: [selectedChip.id, chip.id]
        });
        if (!reportedWrongRef.current.has(rightPair.en)) {
          reportedWrongRef.current.add(rightPair.en);
          onWrongPairMatch?.(rightPair);
        }
      }
      setSelectedChip(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs uppercase tracking-widest font-black text-[#ce82ff]">
          Glossary Matching
        </span>
        <h3 className="text-2xl font-black text-gray-800 mt-1">
          {question.promptEn || question.question || "Atamalarni o‘zbekcha tarjimasi bilan juftlang:"}
        </h3>
        {question.promptEn && question.promptEn !== question.question && (
          <p className="text-sm font-bold text-gray-400 mt-1">{question.question}</p>
        )}
      </div>

      {mismatchHint && (
        <div className="p-3.5 rounded-2xl bg-[#fff0f0] border-2 border-[#ffb8b8] text-sm font-bold text-[#cc2929] flex items-start gap-2.5">
          <span className="text-lg leading-none">💡</span>
          <div>
            <p className="font-black">Mos kelmadi — Review ro‘yxatiga qo‘shildi!</p>
            <p className="text-xs text-gray-700 mt-0.5">
              To‘g‘ri tarjima: <span className="font-black text-gray-900">{mismatchHint.en}</span> ={" "}
              <span className="font-black text-[#2563eb]">{mismatchHint.uz}</span>
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 pt-2">
        {chips.map(chip => {
          const isMatched = matchedPairs.includes(chip.pairId);
          const isSelected = selectedChip?.id === chip.id;
          const isWrongFlash = mismatchHint?.wrongIds?.includes(chip.id);

          return (
            <button
              key={chip.id}
              disabled={isMatched || answerStatus !== null}
              onClick={() => handleChipClick(chip)}
              className={`p-4 rounded-2xl font-bold text-sm sm:text-base text-center transition-all border-2 active:translate-y-1 active:shadow-none ${
                isMatched
                  ? "opacity-30 border-gray-200 bg-gray-100 text-gray-400 cursor-default shadow-none"
                  : isSelected
                  ? "bg-[#ddf4ff] border-[#84d8ff] shadow-[0_4px_0_#84d8ff] text-[#1899d6]"
                  : isWrongFlash
                  ? "bg-[#ffdfe0] border-[#ff4b4b] shadow-[0_4px_0_#ea2b2b] text-[#cc2929]"
                  : "bg-white border-gray-200 shadow-[0_4px_0_#e5e5e5] text-gray-700 hover:bg-gray-50"
              }`}
            >
              {chip.text}
            </button>
          );
        })}
      </div>
    </div>
  );
}
