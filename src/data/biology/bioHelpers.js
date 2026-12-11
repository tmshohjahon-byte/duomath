import { EXERCISE_TYPES } from '../../types.js';

// Biologiya testi: savol va variantlar oddiy matn (KaTeX'siz).
// correct — to'g'ri javob matni, distractors — 3 ta chalg'ituvchi javob.
export const bio = (id, question, correct, distractors, explanation) => ({
  id,
  type: EXERCISE_TYPES.SAT_MC,
  question,
  math: null,
  mathPlain: true,
  options: [
    { id: 'opt_a', label: 'A', text: correct, correct: true, isPlainText: true },
    { id: 'opt_b', label: 'B', text: distractors[0], correct: false, isPlainText: true },
    { id: 'opt_c', label: 'C', text: distractors[1], correct: false, isPlainText: true },
    { id: 'opt_d', label: 'D', text: distractors[2], correct: false, isPlainText: true }
  ],
  explanation
});
