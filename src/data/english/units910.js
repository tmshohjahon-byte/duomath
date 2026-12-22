import { en, enGl } from './enHelpers.js';

// ============================================================
// Registon A2 — Unit 9, Unit 10
// ============================================================

export const enUnit9 = {
  id: 'e9',
  unitLabel: 'A2 • Unit 9',
  emoji: '👕',
  title: 'Unit 9: Fashion & Shopping',
  titleUz: "Fashion and Shopping: Clothing",
  desc: "Clothing and shopping dictionary; Difference between Present Perfect (for/since) and Past Simple (Book pp. 114–129)",
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]',
  lessons: [
    {
      id: 'e9-1',
      title: "Vocabulary: Clothing and shopping",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u9_1_q1', "Pair the clothes:", [
          { en: 'trousers', uz: 'shim' },
          { en: 'jacket', uz: "jacket" },
          { en: 'dress', uz: "dress (women)" },
          { en: 'scarf', uz: "scarf" }
        ], "trousers - always in the plural: a pair of trousers."),
        enGl('en_u9_1_q2', "Pair shoes and accessories:", [
          { en: 'trainers', uz: "sneaker" },
          { en: 'boots', uz: "boots" },
          { en: 'gloves', uz: "gloves" },
          { en: 'belt', uz: "belt" }
        ], "trainers — sneakers, gloves — gloves (pair)."),
        enGl('en_u9_1_q3', "Match the shopping words:", [
          { en: 'shop assistant', uz: "seller" },
          { en: 'receipt', uz: "check" },
          { en: 'discount', uz: "discount" },
          { en: 'try on', uz: "try on" }
        ], "receipt — purchase receipt; try on - try on."),
        en('en_u9_1_q4', "Choose a word:", 'I need a new ______ for winter — it’s very cold.', 'coat', ['T-shirt', 'shorts', 'socks'], "Winter outerwear — coat."),
        en('en_u9_1_q5', "Choose a word:", 'Can I ______ this shirt, please?', 'try on', ['try', 'put', 'wear on'], "Try on."),
        en('en_u9_1_q6', "Choose a word:", 'These shoes are too small. I need a bigger ______ .', 'size', ['price', 'colour', 'receipt'], "Size is yours."),
        en('en_u9_1_q7', "Choose a word:", "The jacket was 500,000 soums, but with a 20% ______ it's cheaper.", 'discount', ['receipt', 'change', 'size'], "Discount - discount."),
        en('en_u9_1_q8', "Choose a word:", 'She is wearing a beautiful silver ______ on her finger.', 'ring', ['belt', 'scarf', 'hat'], "Jewelry worn on the finger is a ring.")
      ]
    },
    {
      id: 'e9-2',
      title: 'Present Perfect: for / since',
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u9_2_q1', "Choose a word:", 'I have known her ______ three years.', 'for', ['since', 'from', 'during'], "for + time period (three years)."),
        en('en_u9_2_q2', "Choose a word:", 'She has lived here ______ 2019.', 'since', ['for', 'from', 'in'], "since + exact point (2019)."),
        en('en_u9_2_q3', "Choose a word:", 'We have been friends ______ we were children.', 'since', ['for', 'during', 'from'], 'since + gap (we were children).'),
        en('en_u9_2_q4', "Choose a word:", 'He has worked in this shop ______ six months.', 'for', ['since', 'in', 'at'], 'for + six months.'),
        en('en_u9_2_q5', "Choose the correct form:", 'They ______ married for ten years.', 'have been', ['has been', 'are', 'were'], 'they + have been.'),
        en('en_u9_2_q6', "Choose the correct form:", 'I ______ this jacket since Monday.', 'have had', ['has had', 'have', "had"], 'have + V3 (had) + since.'),
        en('en_u9_2_q7', "Choose the correct sentence:", "\"She's been shopping for two hours.\"", 'She has been shopping for two hours.', ['She is shopping for two hours.', 'She has been shopping since two hours.', 'She shops for two hours.'], "for + period; since + dot."),
        en('en_u9_2_q8', "Choose the correct answer:", '— How long have you had this bag? — ______ two years.', 'For', ['Since', 'From', 'During'], "\"How long ...?\" answer to the question: For two years.")
      ]
    },
    {
      id: 'e9-3',
      title: 'Present Perfect vs Past Simple',
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u9_3_q1', "Choose the correct form:", 'I ______ my keys yesterday.', 'lost', ['have lost', 'has lost', 'lose'], "yesterday — past time -> Past Simple."),
        en('en_u9_3_q2', "Choose the correct form:", 'I ______ my keys. I can’t open the door now.', 'have lost', ['lost', 'has lost', 'lose'], "The result is now important -> Present Perfect."),
        en('en_u9_3_q3', "Choose the correct form:", 'She ______ to Samarkand last year.', 'went', ['has gone', 'has been', 'goes'], 'last year -> Past Simple.'),
        en('en_u9_3_q4', "Choose the correct form:", 'She ______ to Samarkand three times.', 'has been', ['went', 'was', 'has gone'], "Experience (how many times) -> have/has been."),
        en('en_u9_3_q5', "Choose the correct form:", 'We ______ that film two days ago.', 'watched', ['have watched', 'has watched', 'watch'], 'ago -> Past Simple.'),
        en('en_u9_3_q6', "Choose the correct form:", '— ______ you ever bought clothes online?', 'Have', ['Did', 'Are', 'Do'], "with ever — Have you ever ...?"),
        en('en_u9_3_q7', "Choose the correct form:", 'When ______ you buy this coat?', 'did', ['have', 'has', 'were'], "When + Past Simple question."),
        en('en_u9_3_q8', "Choose the difference:", "Which sentence means \"when\"?", 'I have visited Paris.', ['I visited Paris in 2020.', 'I was visiting Paris.', 'I visit Paris.'], "Experiencing without a definite tense -> Present Perfect.")
      ]
    },
    {
      id: 'e9-4',
      title: "Unit 9 Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u9_4_q1', "Choose a word:", 'I have had this phone ______ two years.', 'for', ['since', 'from', 'during'], "for + period."),
        en('en_u9_4_q2', "Choose the correct form:", 'She ______ her new dress yesterday.', 'wore', ['has worn', 'wear', 'worn'], 'yesterday -> Past Simple.'),
        en('en_u9_4_q3', "Choose a word:", 'The shop assistant gave me a ______ after I paid.', 'receipt', ['discount', 'size', 'sale'], "Payment check - receipt."),
        en('en_u9_4_q4', "Choose the correct form:", 'I ______ never ______ designer clothes.', 'have / bought', ['has / bought', 'have / buy', 'did / bought'], 'have never bought.'),
        en('en_u9_4_q5', "Choose a word:", 'These trousers are too tight. Do you have a bigger ______ ?', 'size', ['colour', 'price', 'discount'], "Size is yours."),
        en('en_u9_4_q6', "Choose the correct form:", 'We ______ shopping last Saturday.', 'went', ['have gone', 'has gone', 'go'], 'last Saturday -> Past Simple.'),
        en('en_u9_4_q7', "Choose a word:", 'She has been a shop assistant ______ last summer.', 'since', ['for', 'from', 'during'], "since + dot (last summer)."),
        en('en_u9_4_q8', "Choose the correct sentence:", "\"I've been wearing this jacket for three years.\"", 'I have worn this jacket for three years.', ['I wear this jacket for three years.', 'I have wore this jacket for three years.', 'I am wearing this jacket for three years.'], 'have + V3 (worn) + for.')
      ]
    }
  ]
};

export const enUnit10 = {
  id: 'e10',
  unitLabel: 'A2 • Unit 10',
  emoji: '🙂',
  title: 'Unit 10: The Inner World',
  titleUz: "Inner world: Character and feelings",
  desc: "Character qualities and feelings; -ed / -ing adjectives, asking questions about people (Book pages 124–139)",
  color: 'yellow',
  bannerBg: 'bg-gradient-to-r from-[#ffc800] to-[#e6a800]',
  lessons: [
    {
      id: 'e10-1',
      title: "Vocabulary: Behavior and feelings",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u10_1_q1', "Match the positive adjectives:", [
          { en: 'cheerful', uz: "cheerful" },
          { en: 'confident', uz: "confident" },
          { en: 'generous', uz: "generous" },
          { en: 'hard-working', uz: "hard worker" }
        ], "cheerful, generous."),
        enGl('en_u10_1_q2', "Pair the negative adjectives:", [
          { en: 'lazy', uz: "lazy" },
          { en: 'shy', uz: "shy" },
          { en: 'serious', uz: "serious" },
          { en: 'talkative', uz: "talkative" }
        ], "shy - shy, lazy - lazy."),
        enGl('en_u10_1_q3', "Pair the feelings:", [
          { en: 'angry', uz: "angry" },
          { en: 'bored', uz: "bored" },
          { en: 'excited', uz: "excited" },
          { en: 'worried', uz: "worried" }
        ], "bored - bored; excited — excited (positive)."),
        en('en_u10_1_q4', "Select quality:", 'My friend always helps other people and gives money to charity. He is very ______ .', 'generous', ['lazy', 'shy', 'boring'], "Sahiy - generous."),
        en('en_u10_1_q5', "Select quality:", 'She never talks in class because she is ______ .', 'shy', ['talkative', 'confident', 'rude'], "Shy - shy."),
        en('en_u10_1_q6', "Choose a feeling:", 'I have nothing to do. I am ______ .', 'bored', ['boring', 'excited', 'interested'], "I'm bored - bored."),
        en('en_u10_1_q7', "Choose a feeling:", "The exam is tomorrow and I don't know anything. I am ______.", 'worried', ['relaxed', 'cheerful', 'pleased'], "Worried - worried."),
        en('en_u10_1_q8', "Select quality:", 'He always tells the truth. He is very ______ .', 'honest', ['dishonest', 'lazy', 'noisy'], "Halal - honest.")
      ]
    },
    {
      id: 'e10-2',
      title: "-ed / -ing adjectives",
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u10_2_q1', "Select quality:", 'The film was ______ . I fell asleep.', 'boring', ['bored', 'bore', 'bores'], "Thing/event -ing; man -ed: The film is go."),
        en('en_u10_2_q2', "Select quality:", 'I was ______ during the film.', 'bored', ['boring', 'bore', 'bores'], "Human emotion is bored."),
        en('en_u10_2_q3', "Select quality:", 'The news was very ______ .', 'surprising', ['surprised', 'surprise', 'surprises'], "News is surprising — surprising."),
        en('en_u10_2_q4', "Select quality:", 'We were ______ by the news.', 'surprised', ['surprising', 'surprise', 'surprises'], "We were surprised — surprised."),
        en('en_u10_2_q5', "Select quality:", 'Maths is ______ for me.', 'interesting', ['interested', 'interest', 'interests'], "Something interesting — interesting."),
        en('en_u10_2_q6', "Select quality:", 'She is ______ in history.', 'interested', ['interesting', 'interest', 'interests'], "A person is interested — interested in."),
        en('en_u10_2_q7', "Select quality:", 'Walking in the rain is ______ .', 'tiring', ['tired', 'tire', 'tires'], "Movement is exhausting - wake up."),
        en('en_u10_2_q8', "Choose the correct sentence:", "\"I am tired because the day has been very tiring.\"", 'I am tired because the day was tiring.', ['I am tiring because the day was tired.', 'I am tired because the day was tired too.', 'I am boring because the day was bored.'], "-ed person, -ing thing/event.")
      ]
    },
    {
      id: 'e10-3',
      title: "Asking questions about people",
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u10_3_q1', "Choose a question:", "\"What kind of person is he?\" (character)", 'What is she like?', ['What does she like?', 'How is she like?', 'What is she look like?'], "What is she like? - character; What does she like? - What does he like?"),
        en('en_u10_3_q2', "Choose a question:", "\"What does he look like?\" (appearance)", 'What does she look like?', ['What is she like?', 'How does she look like?', 'What she looks like?'], "look like - appearance."),
        en('en_u10_3_q3', "Choose the answer:", '— What is your brother like? — ______ .', 'He is friendly and funny.', ['He likes football.', 'He is tall and thin.', 'He looks like his father.'], "Answer about character."),
        en('en_u10_3_q4', "Choose the answer:", '— What does your sister look like? — ______ .', 'She is tall with long dark hair.', ['She is kind and honest.', 'She likes music.', 'She is very talkative.'], "An answer about appearance."),
        en('en_u10_3_q5', "Choose the correct form:", 'My best friend is very ______ — she always makes me laugh.', 'funny', ['boring', 'shy', 'lazy'], "Funny - funny."),
        en('en_u10_3_q6', "Choose the correct form:", 'He is a ______ person — he never changes his plans.', 'reliable', ['lazy', 'noisy', 'rude'], "Reliable — reliable."),
        en('en_u10_3_q7', "Choose the correct sentence:", "\"He likes football.\"", 'He likes football.', ['He is like football.', 'He is liking football.', 'He like football.'], "like is a verb; be like."),
        en('en_u10_3_q8', "Select quality:", "My neighbor is ______ — he says hello to everyone and smiles.", 'friendly', ['unfriendly', 'serious', 'quiet'], "Friendly.")
      ]
    },
    {
      id: 'e10-4',
      title: "Unit 10 Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 40,
      questions: [
        en('en_u10_4_q1', "Select quality:", 'The lesson was ______ , so everybody listened carefully.', 'fascinating', ['fascinated', 'fascinate', 'fascinates'], "The thing is fascinating."),
        en('en_u10_4_q2', "Select quality:", 'I was ______ when I got my exam results.', 'disappointed', ['disappointing', 'disappoint', 'disappoints'], "Human emotion — disappointed."),
        en('en_u10_4_q3', "Choose a question:", "\"What is his character?\"", 'What is he like?', ['What does he like?', 'What does he look like?', 'How he is?'], "What is he like? - character."),
        en('en_u10_4_q4', "Select quality:", 'She is very ______ — she can speak in front of 500 people.', 'confident', ['shy', 'lazy', 'bored'], "Confident."),
        en('en_u10_4_q5', "Select quality:", 'My brother is ______ — he never does his homework.', 'lazy', ['hard-working', 'honest', 'polite'], "Lazy - lazy."),
        en('en_u10_4_q6', "Choose the correct sentence:", "\"I am worried about this situation.\"", 'I am worried about this situation.', ['I am worrying about this situation.', 'I am worried of this situation.', 'This situation is worried me.'], "be worried about"),
        en('en_u10_4_q7', "Choose a feeling:", 'He received a prize and he feels very ______ .', 'proud', ['bored', 'angry', 'shy'], "He is proud."),
        en('en_u10_4_q8', "Select quality:", 'It was an ______ book — I read it in two days.', 'exciting', ['excited', 'excite', 'excites'], "The book is exciting.")
      ]
    }
  ]
};
