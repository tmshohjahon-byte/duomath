import { EXERCISE_TYPES } from '../../types.js';

// Ingliz tili uchun test savoli: matn KaTeX'siz, oddiy matn sifatida chiqadi.
// sentence — katta harflar bilan ko‘rsatiladigan gap (bo‘sh joy ___ bilan).
export const en = (id, prompt, sentence, correct, distractors, explanation) => ({
  id,
  type: EXERCISE_TYPES.SAT_MC,
  question: prompt,
  math: sentence,
  mathPlain: true,
  options: [
    { id: 'opt_a', label: 'A', text: correct, correct: true, isPlainText: true },
    { id: 'opt_b', label: 'B', text: distractors[0], isPlainText: true },
    { id: 'opt_c', label: 'C', text: distractors[1], isPlainText: true },
    { id: 'opt_d', label: 'D', text: distractors[2], isPlainText: true }
  ],
  explanation
});

// Ingliz tili lug‘ati: so‘z -> o‘zbekcha tarjima juftlash
export const enGl = (id, prompt, pairs, explanation) => ({
  id,
  type: EXERCISE_TYPES.GLOSSARY_MATCH,
  question: prompt,
  pairs,
  explanation
});
