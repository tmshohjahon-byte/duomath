// Fan va Mavzu katalogi.
// `available: false` bo‘lgan mavzular hozircha «Tez orada» sifatida ko‘rinadi —
// kitob qo‘shilganda faqat shu faylga yangi yozuv qo‘shiladi.
export const SUBJECTS = [
  {
    id: 'math',
    name: 'Matematika',
    short: 'Math',
    icon: '📐',
    color: 'green',
    accent: 'text-[#15803d]',
    chipBg: 'bg-[#f0fdf4]',
    chipBorder: 'border-[#58cc02]',
    topics: [
      {
        id: 'math-algebra',
        name: 'Algebra (Registon)',
        subtitle: 'Maktab algebra kitobi • 1-qism',
        available: true
      },
      {
        id: 'math-sat-math',
        name: 'Sattashkent — Algebra',
        subtitle: 'SAT Math • mavzu bo‘yicha testlar',
        available: true
      },
      {
        id: 'en-sat-vocab',
        name: 'Sattashkent — Vocab',
        subtitle: 'SAT so‘zlar • boblar, nazariya + test',
        available: true
      },
      {
        id: 'math-sat-verb',
        name: 'Sattashkent — Verb',
        subtitle: 'SAT fe’l savollari',
        available: false
      },
      {
        id: 'math-sat-reading',
        name: 'Sattashkent — Reading',
        subtitle: 'SAT o‘qib tushunish',
        available: false
      },
      {
        id: 'math-geometry',
        name: 'Registon — Geometry',
        subtitle: 'Geometriya kitobi',
        available: false
      }
    ]
  },
  {
    id: 'english',
    name: 'Ingliz tili',
    short: 'English',
    icon: '🇬🇧',
    color: 'blue',
    accent: 'text-[#1899d6]',
    chipBg: 'bg-[#ddf4ff]',
    chipBorder: 'border-[#1cb0f6]',
    topics: [
      {
        id: 'en-a2-registon',
        name: 'A2 — Registon kitobi',
        subtitle: '10 unit + starter • lug‘at, grammatika, testlar',
        available: true
      },
      {
        id: 'en-a1',
        name: 'A1',
        subtitle: 'Boshlang‘ich daraja',
        available: false
      },
      {
        id: 'en-b1',
        name: 'B1',
        subtitle: 'O‘rta daraja',
        available: false
      }
    ]
  },
  {
    id: 'biology',
    name: 'Biologiya',
    short: 'Biology',
    icon: '🧬',
    color: 'green',
    accent: 'text-[#15803d]',
    chipBg: 'bg-[#f0fdf4]',
    chipBorder: 'border-[#58cc02]',
    topics: [
      {
        id: 'bio-9-sinf',
        name: '9-sinf Biologiya (2014)',
        subtitle: 'Sitologiya va genetika • 6 bo‘lim, nazariya + testlar',
        available: true
      },
      { id: 'bio-soon', name: 'Tez orada', subtitle: 'Keyingi kitoblar qo‘shiladi', available: false }
    ]
  },
  {
    id: 'chemistry',
    name: 'Kimyo',
    short: 'Chemistry',
    icon: '🧪',
    color: 'purple',
    accent: 'text-[#a559d9]',
    chipBg: 'bg-[#f3e4ff]',
    chipBorder: 'border-[#ce82ff]',
    topics: [{ id: 'chem-soon', name: 'Tez orada', subtitle: 'Kitob qo‘shilishi bilan ochiladi', available: false }]
  }
];

export const DEFAULT_SUBJECT_ID = 'math';
export const DEFAULT_TOPIC_ID = 'math-algebra';

export function getSubject(subjectId) {
  return SUBJECTS.find(s => s.id === subjectId) || SUBJECTS[0];
}

export function getTopic(subjectId, topicId) {
  const subject = getSubject(subjectId);
  return subject.topics.find(t => t.id === topicId) || subject.topics[0];
}
