import { EXERCISE_TYPES } from '../../types.js';
import { gl } from '../questionHelpers.js';
import { SAT_VOCAB_SETS } from './satVocabSets.js';

const VOCAB_OPTION_LABELS = ["A", "B", "C", "D"];
const VOCAB_THEMES = [
  { color: 'blue', bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#1899d6]', from: 0 },
  { color: 'purple', bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#993aff]', from: 1 }
];

function pickVocabDistractors(pool, correctValue, field, count = 3) {
  const others = pool.filter((w) => w[field] !== correctValue);
  const picked = [];
  const used = new Set();
  while (picked.length < count && used.size < others.length) {
    const idx = Math.floor(Math.random() * others.length);
    if (used.has(idx)) continue;
    used.add(idx);
    picked.push(others[idx][field]);
  }
  return picked;
}

function makeVocabOptions(correctText, distractors) {
  const raw = [
    { id: 'opt_a', text: correctText, correct: true, isPlainText: true },
    ...distractors.map((text, i) => ({ id: `opt_${i}`, text, correct: false, isPlainText: true }))
  ];
  return raw.map((opt, idx) => ({ ...opt, label: VOCAB_OPTION_LABELS[idx] || String(idx + 1) }));
}

// Har bir so‘z uchun 2 xil savol: izoh -> so‘z va so‘z -> izoh.
// Savol matni inglizcha (question) va o‘zbekcha (questionUz) saqlanadi.
// Javob variantlari har doim inglizcha qoladi.
function buildVocabQuestions(set) {
  const questions = [];

  set.words.forEach((item, idx) => {
    const wordDistractors = pickVocabDistractors(set.words, item.word, 'word');
    const defDistractors = pickVocabDistractors(set.words, item.definition, 'definition');

    questions.push({
      id: `${set.id}_def_${idx + 1}`,
      type: EXERCISE_TYPES.SAT_MC,
      lessonId: `${set.id}-2`,
      question: `Which word means «${item.definition}»?`,
      questionUz: `«${item.definition}» choose the word meaning:`,
      mathPlain: true,
      math: null,
      options: makeVocabOptions(item.word, wordDistractors),
      explanation: `«${item.word}» — ${item.definition}. Antonym: ${item.antonym}.`
    });

    questions.push({
      id: `${set.id}_word_${idx + 1}`,
      type: EXERCISE_TYPES.SAT_MC,
      lessonId: `${set.id}-2`,
      question: `What does «${item.word}» mean?`,
      questionUz: `«${item.word}What does the word mean?`,
      mathPlain: true,
      math: null,
      options: makeVocabOptions(item.definition, defDistractors),
      explanation: `«${item.word}» — ${item.definition}. Antonym: ${item.antonym}.`
    });
  });

  return questions;
}

// Lug‘at bo‘limida mashq qilish uchun juftliklar (so‘z — izoh)
function buildGlossaryQuestions(set) {
  const questions = [];
  const chunkSize = 5;
  for (let i = 0; i < set.words.length; i += chunkSize) {
    const chunk = set.words.slice(i, i + chunkSize);
    questions.push(
      gl(
        `${set.id}_gl_${i / chunkSize + 1}`,
        'Match each SAT word with its English definition:',
        chunk.map((w) => ({ en: w.word, uz: w.definition })),
        chunk.map((w) => `${w.word} — ${w.definition}.`).join(' ')
      )
    );
  }
  return questions;
}

function vocabTheorySections(set, index) {
  const bullets = set.words.map(
    (w) => `${w.word} — ${w.definition} (antonym: ${w.antonym})`
  );
  return [
    {
      heading: "What is this chapter about?",
      text: `This is from Sattashkent Vocabook ${set.book} from the collection ${set.pages}-pages. In chapter ${set.words.length} There is a word SAT. A definition and an antonym are given for each word.`
    },
    {
      heading: "How do we learn?",
      text: "Read the word list first. Then in the \"Word Test\" lesson, you choose the word that matches the explanation. Answer options remain in English. At the end of the \"Vocabulary exercise\" lesson, you will match the word and the explanation."
    },
    {
      heading: "Change language",
      text: "If your level is low, click the EN / US button in the upper right corner. The question will be , and the answers will be in English. After the test, the language will switch back to English."
    },
    {
      heading: `Bob ${index + 1} words (${set.words.length} ta)`,
      bullets
    }
  ];
}

function buildVocabUnit(set, index) {
  const theme = VOCAB_THEMES[index % VOCAB_THEMES.length];
  const questions = buildVocabQuestions(set);

  return {
    id: 101 + index,
    unitLabel: `Chapter ${index + 1}`,
    title: `Chapter ${index + 1}: ${set.title}`,
    titleUz: `Bob ${index + 1} — ${set.title}`,
    desc: `${set.book} • ${set.pages}-pages • ${set.words.length} a word`,
    color: theme.color,
    bannerBg: theme.bannerBg,
    lessons: [
      {
        id: `${set.id}-1`,
        title: `Bob ${index + 1}: List of words`,
        subtitle: "Stage 1 • Theory",
        kind: 'theory',
        xp: 10,
        alwaysUnlocked: index === 0,
        sections: vocabTheorySections(set, index)
      },
      {
        id: `${set.id}-2`,
        title: `Bob ${index + 1}: Word test`,
        subtitle: "Stage 2 • Test • 10 questions",
        kind: 'vocab',
        sessionSize: 10,
        xp: 30,
        forgiving: true,
        words: set.words,
        questions
      },
      {
        id: `${set.id}-3`,
        title: `Bob ${index + 1}: Vocabulary exercise`,
        subtitle: "Stage 3 • Pairing • 5 questions",
        kind: 'glossary',
        sessionSize: 5,
        xp: 15,
        forgiving: true,
        questions: buildGlossaryQuestions(set)
      }
    ]
  };
}

export const satVocabUnits = SAT_VOCAB_SETS.map((set, index) => buildVocabUnit(set, index));
