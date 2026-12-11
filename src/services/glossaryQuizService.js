import { EXERCISE_TYPES } from '../types.js';
import { shuffleArray } from './lessonService.js';

// Lug‘at testi: har bir to‘g‘ri javob uchun shu miqdorda XP beriladi.
export const GLOSSARY_XP_PER_TERM = 2;
export const GLOSSARY_QUIZ_SIZE = 10;

const GLOSSARY_OPTION_LABELS = ["A", "B", "C", "D"];

// Barcha darslardagi lug‘at juftliklarini yig‘adi (takrorlanmas en bo‘yicha).
export function collectGlossaryItems(units = []) {
  const seen = new Map();
  (units || []).forEach((unit) => {
    (unit?.lessons || []).forEach((lesson) => {
      (lesson?.questions || []).forEach((q) => {
        (q?.pairs || []).forEach((p) => {
          const key = String(p.en || '').trim().toLowerCase();
          if (!key || !p.uz) return;
          if (!seen.has(key)) {
            seen.set(key, {
              en: String(p.en).trim(),
              uz: String(p.uz).trim(),
              unit: unit.unitLabel || `Unit ${unit.id}`
            });
          }
        });
      });
    });
  });
  return Array.from(seen.values());
}

function makeOptions(correctText, distractorTexts) {
  const raw = [
    { id: 'opt_a', text: correctText, correct: true, isPlainText: true },
    ...distractorTexts.map((text, idx) => ({
      id: `opt_${idx}`,
      text,
      correct: false,
      isPlainText: true
    }))
  ];
  return shuffleArray(raw).map((opt, idx) => ({
    ...opt,
    label: GLOSSARY_OPTION_LABELS[idx] || String(idx + 1)
  }));
}

// Tasodifiy 10 ta lug‘at so‘zidan test sessiyasi tuzadi.
export function buildGlossaryQuizSession(units = [], size = GLOSSARY_QUIZ_SIZE) {
  const items = collectGlossaryItems(units);
  const picked = shuffleArray(items).slice(0, Math.min(size, items.length));

  const questions = picked.map((item, idx) => {
    const askUzbek = Math.random() < 0.5;

    if (askUzbek) {
      const distractors = shuffleArray(items.filter((p) => p.uz !== item.uz))
        .slice(0, 3)
        .map((p) => p.uz);
      return {
        id: `gloss_${idx}_${item.en.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
        type: EXERCISE_TYPES.SAT_MC,
        lessonId: 'glossary-quiz',
        question: `Choose the correct meaning of «${item.en}»:`,
        mathPlain: true,
        math: null,
        options: makeOptions(item.uz, distractors),
        explanation: `«${item.en}» means «${item.uz}».`,
        missedPair: { en: item.en, uz: item.uz }
      };
    }

    const distractors = shuffleArray(items.filter((p) => p.en !== item.en))
      .slice(0, 3)
      .map((p) => p.en);
    return {
      id: `gloss_${idx}_${item.en.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
      type: EXERCISE_TYPES.SAT_MC,
      lessonId: 'glossary-quiz',
      question: `Choose the English term for «${item.uz}»:`,
      mathPlain: true,
      math: null,
      options: makeOptions(item.en, distractors),
      explanation: `«${item.uz}» means «${item.en}» in English.`,
      missedPair: { en: item.en, uz: item.uz }
    };
  });

  return {
    questions,
    totalTerms: items.length,
    xp: questions.length * GLOSSARY_XP_PER_TERM
  };
}

export const GlossaryQuizService = {
  GLOSSARY_XP_PER_TERM,
  GLOSSARY_QUIZ_SIZE,
  collectGlossaryItems,
  buildGlossaryQuizSession
};
