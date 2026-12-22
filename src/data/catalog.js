// Fan va Mavzu katalogi.
// `available: false` bo‘lgan mavzular hozircha «Tez orada» sifatida ko‘rinadi —
// kitob qo‘shilganda faqat shu faylga yangi yozuv qo‘shiladi.
export const SUBJECTS = [
  {
    id: 'math',
    name: 'Mathematics',
    short: 'Math',
    icon: '📐',
    color: 'green',
    accent: 'text-[#1d4ed8]',
    chipBg: 'bg-[#eff6ff]',
    chipBorder: 'border-[#2563eb]',
    topics: [
      {
        id: 'math-algebra',
        name: 'Algebra (Registon)',
        subtitle: "School algebra book • Part 1",
        available: true
      },
      {
        id: 'math-sat-math',
        name: 'Sattashkent — Algebra',
        subtitle: "SAT Math • subject tests",
        available: true
      },
      {
        id: 'en-sat-vocab',
        name: 'Sattashkent — Vocab',
        subtitle: "SAT words • chapters, theory + test",
        available: true
      },
      {
        id: 'math-sat-verb',
        name: 'Sattashkent — Verb',
        subtitle: "SAT verb questions",
        available: false
      },
      {
        id: 'math-sat-reading',
        name: 'Sattashkent — Reading',
        subtitle: "SAT Reading Comprehension",
        available: false
      },
      {
        id: 'math-geometry',
        name: 'Registon — Geometry',
        subtitle: "Geometry book",
        available: true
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
        name: "A2 — Registon book",
        subtitle: "10 units + starter • vocabulary, grammar, tests",
        available: true
      },
      {
        id: 'en-a1',
        name: 'A1',
        subtitle: "Elementary level",
        available: false
      },
      {
        id: 'en-b1',
        name: 'B1',
        subtitle: "Middle level",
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
    accent: 'text-[#1d4ed8]',
    chipBg: 'bg-[#eff6ff]',
    chipBorder: 'border-[#2563eb]',
    topics: [
      {
        id: 'bio-9-sinf',
        name: "9th grade Biology (2014)",
        subtitle: "Cytology and genetics • 6 sections, theory + tests",
        available: true
      },
      { id: 'bio-soon', name: "Coming soon", subtitle: "More books will be added", available: false }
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
    topics: [{ id: 'chem-soon', name: "Coming soon", subtitle: "It opens when the book is added", available: false }]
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
