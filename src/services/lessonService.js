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

  // Lookup a question and its unit/lesson metadata across all units
  findQuestionById(allUnits, questionId) {
    for (const unit of allUnits || []) {
      for (const lesson of unit.lessons || []) {
        const found = (lesson.questions || []).find(q => q.id === questionId);
        if (found) {
          return { question: found, lesson, unit };
        }
      }
    }
    return null;
  },

  // Collect all unique glossary pairs for generating Review distractor choices
  getAllGlossaryPairs(allUnits) {
    const map = new Map();
    for (const unit of allUnits || []) {
      for (const lesson of unit.lessons || []) {
        for (const q of lesson.questions || []) {
          if (Array.isArray(q.pairs)) {
            q.pairs.forEach(p => {
              const key = String(p.en || '').toLowerCase();
              if (key && !map.has(key)) {
                map.set(key, { en: p.en, uz: p.uz });
              }
            });
          }
        }
      }
    }
    return Array.from(map.values());
  },

  // Build randomized Review quiz questions from mistakesBank (math + glossary mistakes)
  buildReviewSession(mistakesBank = [], allUnits = [], maxQuestions = 10) {
    const allGlossary = this.getAllGlossaryPairs(allUnits);
    const ordered = [...mistakesBank].slice(0, maxQuestions);
    const questions = [];

    ordered.forEach((item) => {
      if (item.type === 'glossary_term' && item.missedPair?.en && item.missedPair?.uz) {
        const distractors = shuffleArray(
          allGlossary.filter(p => p.en.toLowerCase() !== item.missedPair.en.toLowerCase())
        )
          .slice(0, 3)
          .map(p => p.uz);

        const rawOpts = [
          { id: 'opt_a', text: item.missedPair.uz, correct: true, isPlainText: true },
          ...distractors.map((uz, idx) => ({
            id: `opt_${idx}`,
            text: uz,
            correct: false,
            isPlainText: true
          }))
        ];
        const shuffledOpts = shuffleArray(rawOpts).map((opt, idx) => ({
          ...opt,
          label: OPTION_LABELS[idx] || String(idx + 1)
        }));

        questions.push({
          id: item.questionId,
          reviewKey: item.questionId,
          lessonId: item.lessonId || 'glossary',
          mistakeCount: item.count || 1,
          isReview: true,
          type: EXERCISE_TYPES.SAT_MC,
          question: `Lug‘at Review: «${item.missedPair.en}» atamasi o‘zbekchada nimani anglatadi?`,
          math: null,
          options: shuffledOpts,
          explanation: `«${item.missedPair.en}» — o‘zbekchada «${item.missedPair.uz}» degan ma’noni bildiradi.`
        });
        return;
      }

      const found = this.findQuestionById(allUnits, item.questionId);
      if (!found) return;
      const q = found.question;

      if (q.type === EXERCISE_TYPES.SAT_MC && Array.isArray(q.options)) {
        const shuffledOpts = shuffleArray(q.options).map((opt, idx) => ({
          ...opt,
          label: OPTION_LABELS[idx] || String(idx + 1)
        }));
        questions.push({
          ...q,
          options: shuffledOpts,
          reviewKey: item.questionId,
          lessonId: item.lessonId || found.lesson?.id,
          mistakeCount: item.count || 1,
          isReview: true
        });
      } else if (q.type === EXERCISE_TYPES.FORMULA_BUILDER && Array.isArray(q.tokens)) {
        questions.push({
          ...q,
          tokens: shuffleArray(q.tokens),
          reviewKey: item.questionId,
          lessonId: item.lessonId || found.lesson?.id,
          mistakeCount: item.count || 1,
          isReview: true
        });
      } else if (q.type === EXERCISE_TYPES.GLOSSARY_MATCH && Array.isArray(q.pairs)) {
        questions.push({
          ...q,
          pairs: shuffleArray(q.pairs),
          reviewKey: item.questionId,
          lessonId: item.lessonId || found.lesson?.id,
          mistakeCount: item.count || 1,
          isReview: true
        });
      }
    });

    return shuffleArray(questions);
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
