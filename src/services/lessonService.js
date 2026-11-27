import { EXERCISE_TYPES } from '../types.js';

// Unbiased Fisher-Yates shuffle
export function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const OPTION_LABELS = ["A", "B", "C", "D"];

export const LessonService = {
  // Build a randomized 6-8 question session from the topic pool while avoiding recently seen questions
  buildRandomLessonSession(lesson, recentIds = [], sessionSize) {
    const pool = Array.isArray(lesson?.questions) ? lesson.questions : [];
    const desiredSize = sessionSize || lesson?.sessionSize || 7;
    const targetCount = Math.min(desiredSize, pool.length);

    const recentSet = new Set(recentIds);
    const unseen = shuffleArray(pool.filter(q => !recentSet.has(q.id)));
    const seen = shuffleArray(pool.filter(q => recentSet.has(q.id)));

    const picked = [...unseen.slice(0, targetCount)];
    if (picked.length < targetCount) {
      picked.push(...seen.slice(0, targetCount - picked.length));
    }

    // Shuffle final 8 questions and randomize their internal options / tokens
    return shuffleArray(picked).map(q => {
      if (q.type === EXERCISE_TYPES.SAT_MC && Array.isArray(q.options)) {
        const shuffledOpts = shuffleArray(q.options).map((opt, idx) => ({
          ...opt,
          label: OPTION_LABELS[idx] || String(idx + 1)
        }));
        return { ...q, options: shuffledOpts };
      }
      if (q.type === EXERCISE_TYPES.FORMULA_BUILDER && Array.isArray(q.tokens)) {
        return { ...q, tokens: shuffleArray(q.tokens) };
      }
      if (q.type === EXERCISE_TYPES.GLOSSARY_MATCH && Array.isArray(q.pairs)) {
        return { ...q, pairs: shuffleArray(q.pairs) };
      }
      return { ...q };
    });
  },

  // Validate question answer (Pure logic, identical to what backend will run)
  validateAnswer(question, userResponse) {
    if (!question) return { isCorrect: false, explanation: "" };

    let isCorrect = false;

    if (question.type === EXERCISE_TYPES.SAT_MC) {
      const selectedOpt = question.options[userResponse];
      isCorrect = !!selectedOpt?.correct;
    } else if (question.type === EXERCISE_TYPES.FORMULA_BUILDER) {
      isCorrect = userResponse === question.formulaSlotCorrect;
    } else if (question.type === EXERCISE_TYPES.GLOSSARY_MATCH) {
      isCorrect = Array.isArray(userResponse) && userResponse.length === question.pairs.length;
    }

    return {
      isCorrect,
      explanation: question.explanation || ""
    };
  },

  // Calculate next unlocked lesson
  getNextLessonId(allUnits, currentLessonId, unlockedList) {
    let foundCurrent = false;
    for (const unit of allUnits) {
      for (const lesson of unit.lessons) {
        if (foundCurrent && !unlockedList.includes(lesson.id) && !lesson.locked) {
          return lesson.id;
        }
        if (lesson.id === currentLessonId) {
          foundCurrent = true;
        }
      }
    }
    return null;
  }
};
