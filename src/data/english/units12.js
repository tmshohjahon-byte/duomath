import { en, enGl } from './enHelpers.js';

// ============================================================
// Registon A2 — Starter Unit + Unit 1 + Unit 2
// ============================================================

export const enStarterUnit = {
  id: 'es',
  unitLabel: 'Starter',
  emoji: '📖',
  title: 'Starter Unit: First Steps',
  titleUz: "Getting Started: First Steps",
  desc: "Classroom equipment, states and nations, family, verb to be, have got (Book pages 6–13)",
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'es-1',
      title: "Vocabulary: Class and world",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_es_1_q1', "Match the classroom words with their meaning:", [
          { en: 'whiteboard', uz: "white board" },
          { en: 'desk', uz: "desk" },
          { en: 'rubber', uz: "switch off" },
          { en: 'ruler', uz: "ruler" }
        ], "whiteboard — white board, desk — table, rubber — eraser, ruler — ruler."),
        enGl('en_es_1_q2', "Match the states:", [
          { en: 'the UK', uz: "Great Britain" },
          { en: 'Canada', uz: "Canada" },
          { en: 'Australia', uz: "Australia" },
          { en: 'Japan', uz: "Japan" }
        ], "the UK — United Kingdom. Country names are capitalized in English."),
        enGl('en_es_1_q3', "Pair the family members:", [
          { en: 'cousin', uz: "cousin" },
          { en: 'aunt', uz: "but / aunt" },
          { en: 'grandmother', uz: "grandmother" },
          { en: 'parents', uz: "parents" }
        ], "parents - parents (plural), aunt - aunt."),
        en('en_es_1_q4', "What is the English word for \"switch\"?", "I erased the error on the board: I need a ______ .", 'rubber', ['ruler', 'notebook', 'sharpener'], "rubber (American: eraser) - eraser."),
        en('en_es_1_q5', "Select the correct country:", 'Anna is from Canada. She is ______ .', 'Canadian', ['Canadan', 'Canada', 'Canadese'], "Country + -ian/-an: Canada -> Canadian."),
        en('en_es_1_q6', "Find a family member:", 'My mother’s brother is my ______ .', 'uncle', ['aunt', 'cousin', 'grandfather'], "Mother's brother is uncle."),
        en('en_es_1_q7', "Find a school subject:", "______ is my favorite subject. I love numbers and problems.", 'Maths', ['Art', 'PE', 'Geography'], "Maths — numbers and problems. PE is physical education."),
        en('en_es_1_q8', "Fill in the description:", 'My sister has got long ______ hair.', 'curly', ['curls', 'curling', 'curled'], "The adjective does not change before the noun: long curly hair.")
      ]
    },
    {
      id: 'es-2',
      title: "To be and possessive pronouns",
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_es_2_q1', "Choose the correct form:", 'I ______ a student at School No. 12.', 'am', ['is', 'are', 'be'], 'I + am, he/she/it + is, we/you/they + are.'),
        en('en_es_2_q2', "Choose the correct form:", 'My brother ______ ten years old.', 'is', ['am', 'are', 'be'], 'My brother = he -> is.'),
        en('en_es_2_q3', "Choose the correct form:", 'We ______ from Uzbekistan.', 'are', ['is', 'am', 'be'], 'We + are.'),
        en('en_es_2_q4', "Choose a pronoun:", '______ is my teacher. She is very kind.', 'She', ['He', 'It', 'They'], "About a woman - she."),
        en('en_es_2_q5', "Choose a pronoun:", 'Tom and I are friends. ______ are in Class 8.', 'We', ['They', 'You', 'He'], 'Tom and I = we.'),
        en('en_es_2_q6', "Choose a pronoun:", 'This is my bag. ______ is blue.', 'It', ['He', 'She', 'They'], "A thing (bag) is a dog."),
        en('en_es_2_q7', "Complete the short answer:", '— Are you from Tashkent? — Yes, I ______ .', 'am', ['is', 'are', 'be'], "Are you...? - Yes, I am. (pronoun + to be in short answer)"),
        en('en_es_2_q8', "Choose the correct form:", 'My parents ______ teachers.', 'are', ['is', 'am', 'be'], "parents is plural, so are.")
      ]
    },
    {
      id: 'es-3',
      title: "Have got & demonstrative pronouns",
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_es_3_q1', "The correct form of have got is:", 'I ______ got two sisters.', 'have', ['has', 'am', 'is'], 'I/you/we/they + have got; he/she/it + has got.'),
        en('en_es_3_q2', "The correct form of have got is:", 'She ______ got a new bike.', 'has', ['have', 'is', 'are'], "She (3rd person singular) + has got."),
        en('en_es_3_q3', "Choose a demonstrative pronoun:", "______ books are mine. (nearby, plural)", 'These', ['This', 'That', 'Those'], "This/these is close; that/those is long. Plural: these / those."),
        en('en_es_3_q4', "Choose a demonstrative pronoun:", "______ is my pen. (distant, singular)", 'That', ['This', 'These', 'Those'], "Unit + long = that."),
        en('en_es_3_q5', "Complete the negative sentence:", "We haven't ______ a car.", 'got', ['get', 'have', 'has'], "negation of have got: haven't got."),
        en('en_es_3_q6', "Choose a command:", '______ your books on the desk, please!', 'Put', ['To put', 'Putting', 'Puts'], "The imperative begins with the initial form of the verb: Put!"),
        en('en_es_3_q7', "Tell the time correctly:", "It's 7:15. How do you say it in English?", 'It’s quarter past seven.', ['It’s quarter to seven.', 'It’s half past seven.', 'It’s half to seven.'], "quarter past — past 15 minutes; quarter to — 15 minutes remaining."),
        en('en_es_3_q8', "Choose a possessive pronoun:", "My father's car is new. ______ color is black.", 'Its', ['It’s', 'It', 'Their'], "Possessive: dog (without apostrophe). It's = it is.")
      ]
    },
    {
      id: 'es-4',
      title: "Starter Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 30,
      questions: [
        en('en_es_4_q1', "Choose a possessive pronoun:", "______ name is Aziza. (mine)", 'My', ['I', 'Me', 'Mine'], "Possessive adjective before a noun: my name."),
        en('en_es_4_q2', "Choose a possessive pronoun:", 'This is my friend. ______ name is Bekzod.', 'His', ['Her', 'Him', 'He'], "Bekzod is a boy, that's why."),
        en('en_es_4_q3', "Choose a possessive pronoun:", "Are these ______ pence? (yours)", 'your', ['you', 'yours', 'your’s'], "Before a noun: your pence."),
        en('en_es_4_q4', "Choose the correct translation:", "\"This is my book.\"", 'This is my book.', ['This is book my.', 'This my is book.', 'This is mine book.'], "Order in English: possessive + verb + possessive + noun."),
        en('en_es_4_q5', "Choose the form to be:", 'The children ______ in the classroom.', 'are', ['is', 'am', 'be'], "children — plural -> are."),
        en('en_es_4_q6', "Choose a possessive pronoun:", 'I have got a cat. ______ name is Tom.', 'Its', ['It’s', 'His', 'Hers'], "For an animal — dog."),
        en('en_es_4_q7', "Choose the correct translation:", "\"There are twenty students in the class.\"", 'There are twenty students in the classroom.', ['There is twenty students in the classroom.', 'It has twenty students in classroom.', 'The classroom are twenty students.'], "In plural: There are + plural noun."),
        en('en_es_4_q8', "Choose the correct translation:", "\"My name is Brave.\"", 'My name is Jasur.', ["My name is Jasur.", "My name is Jasur.", "My name is Jasur."], "My name is ... — «my name is ...».")
      ]
    }
  ]
};

export const enUnit1 = {
  id: 'e1',
  unitLabel: 'A2 • Unit 1',
  emoji: '⏰',
  title: 'Unit 1: From Day to Day',
  titleUz: "Day by day: Everyday life",
  desc: "Daily activities, leisure activities, places in the city; Present Simple, frequency patterns, and time prepositions (Book pages 14–29)",
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]',
  lessons: [
    {
      id: 'e1-1',
      title: "Vocabulary: Everyday affairs",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u1_1_q1', "Pair daily activities:", [
          { en: 'get up', uz: "get up" },
          { en: 'have breakfast', uz: "have breakfast" },
          { en: 'do homework', uz: "do homework" },
          { en: 'go to bed', uz: "go to sleep" }
        ], "get up - get up. Attention: go to bed, go to sleep."),
        enGl('en_u1_1_q2', "Pair leisure activities:", [
          { en: 'play football', uz: "to play football" },
          { en: 'go swimming', uz: "go swimming" },
          { en: 'ride a bike', uz: "ride a bike" },
          { en: 'listen to music', uz: "listen to music" }
        ], 'go + -ing: go swimming, go shopping, go fishing.'),
        enGl('en_u1_1_q3', "Match the places in the city:", [
          { en: 'library', uz: "library" },
          { en: 'cinema', uz: "cinema" },
          { en: 'shopping centre', uz: "the mall" },
          { en: 'museum', uz: "museum" }
        ], "library — library, shopping center — shopping center."),
        en('en_u1_1_q4', "Choose the correct verb:", "I ______ up at seven o'clock every morning.", 'get', ['gets', 'getting', 'got'], "Verbs with I do not take -s: I get up."),
        en('en_u1_1_q5', "Choose the correct verb:", 'She ______ her homework in the evening.', 'does', ['do', 'doing', 'did'], "do homework — she does homework (3rd person: does)."),
        en('en_u1_1_q6', "Choose a template:", "We go to the sports center ______ Saturday.", 'on', ['in', 'at', 'by'], "With days of the week — on: on Saturday."),
        en('en_u1_1_q7', "How do you say \"have lunch\"?", "We usually ______ at one o'clock.", 'have lunch', ['have breakfast', 'have dinner', 'have a shower'], "have breakfast / lunch / dinner — breakfast / lunch / dinner."),
        en('en_u1_1_q8', "Choose a word:", "My favorite place is the ______ — I love reading books there.", 'library', ['cinema', 'museum', 'café'], "A place to read a book is a library.")
      ]
    },
    {
      id: 'e1-2',
      title: 'Present Simple: +, –, ?',
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u1_2_q1', "Choose the correct form of the verb:", 'She ______ to school by bus.', 'goes', ['go', 'going', 'goed'], "he/she/it + verb + -s: she goes."),
        en('en_u1_2_q2', "Choose the correct form of the verb:", 'They ______ football every Sunday.', 'play', ['plays', 'playing', 'is play'], "they is plural, the verb does not take -s."),
        en('en_u1_2_q3', "Choose the negative form:", 'He ______ like fish.', 'doesn’t', ['don’t', 'isn’t', 'not'], "Negative for he/she/it: doesn't + verb."),
        en('en_u1_2_q4', "Choose a question form:", '— ______ you live in Tashkent? — Yes, I do.', 'Do', ['Does', 'Are', 'Is'], "question with you: Do you ...?"),
        en('en_u1_2_q5', "Choose the correct form of the verb:", 'My sister ______ TV in the evening.', 'watches', ['watch', 'watching', 'watchs'], "If it ends with -ch, -sh, -s, -x, -o: -es: watch -> watches."),
        en('en_u1_2_q6', "Choose the negative form:", 'We ______ get up early on Sundays.', 'don’t', ['doesn’t', 'aren’t', 'not'], "negative with we: don't + verb."),
        en('en_u1_2_q7', "Choose a question form:", '______ your brother play tennis?', 'Does', ['Do', 'Is', 'Are'], 'your brother = he -> Does ...?'),
        en('en_u1_2_q8', "Choose the correct form of the verb:", 'I ______ breakfast at 7:00.', 'have', ['has', 'having', 'haves'], 'I have; he/she has.')
      ]
    },
    {
      id: 'e1-3',
      title: "Frequency patterns & time prepositions",
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u1_3_q1', "Choose the correct sentence:", "always (always) is correctly located in which sentence?", 'I usually go to bed at ten.', ['I go usually to bed at ten.', 'I go to bed usually at ten.', 'Usually I go at ten to bed.'], "The adverb of frequency precedes the main verb: I usually go ..."),
        en('en_u1_3_q2', "Choose the correct form:", "She ______ late for school. (never)", 'is never', ['never is', 'never', 'is not never'], "after the verb to be: is never."),
        en('en_u1_3_q3', "English for \"always\":", 'I ______ do my homework after school.', 'always', ['usually', 'sometimes', 'never'], "always, usually, sometimes, never."),
        en('en_u1_3_q4', "Choose a template:", 'My birthday is ______ May.', 'in', ['on', 'at', 'by'], "By month and year — in: in May, in 2026."),
        en('en_u1_3_q5', "Choose a template:", "The lesson starts ______ 9 o'clock.", 'at', ['in', 'on', 'by'], "With exact time — at: at 9 o'clock."),
        en('en_u1_3_q6', "Choose a template:", 'We play football ______ Friday.', 'on', ['in', 'at', 'by'], "With the day of the week — on: on Friday."),
        en('en_u1_3_q7', "Complete the question:", '— ______ do you get up? — At half past six.', 'What time', ['How time', 'When time', 'What hour'], "When asking the time: What time ...?"),
        en('en_u1_3_q8', "Choose a template:", 'I go to the swimming pool ______ the afternoon.', 'in', ['on', 'at', 'by'], "in the morning / in the afternoon / in the evening, but at night.")
      ]
    },
    {
      id: 'e1-4',
      title: "Unit 1 Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u1_4_q1', "Choose the correct form of the verb:", "My mother ______ up at five o'clock.", 'gets', ['get', 'getting', 'getted'], 'my mother = she -> gets.'),
        en('en_u1_4_q2', "Choose the short answer:", '— Do you like tea? — No, I ______ .', 'don’t', ['doesn’t', 'am not', 'not'], "Do ...? short answer to the question: Yes, I do / No, I don't."),
        en('en_u1_4_q3', "Choose the correct form of the verb:", 'He ______ his homework after dinner.', 'does', ['do', 'doing', 'dos'], 'he -> does.'),
        en('en_u1_4_q4', "Choose the correct form of the verb:", 'We ______ to the cinema on Sundays.', 'go', ['goes', 'going', 'are go'], 'we -> go.'),
        en('en_u1_4_q5', "Choose the correct translation:", "\"I'm never late.\"", 'I am never late.', ['I never am late.', 'I am not never late.', 'Never I am late.'], "after the verb never to be: am never."),
        en('en_u1_4_q6', "Choose a template:", 'The film starts ______ 8 p.m.', 'at', ['in', 'on', 'of'], "By the clock — at."),
        en('en_u1_4_q7', "Choose the correct form of the verb:", 'She ______ English very well.', 'speaks', ['speak', 'speaking', 'is speak'], 'she -> speaks.'),
        en('en_u1_4_q8', "Choose a question form:", '______ your parents work in an office?', 'Do', ['Does', 'Are', 'Is'], 'your parents = they -> Do ...?')
      ]
    }
  ]
};

export const enUnit2 = {
  id: 'e2',
  unitLabel: 'A2 • Unit 2',
  emoji: '🏠',
  title: 'Unit 2: Welcome Home',
  titleUz: "Welcome Home: Home and Furnishings",
  desc: "House rooms, furniture and housework; there is/are, prepositions of place, Present Continuous (Book pages 30–45)",
  color: 'purple',
  bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#8b3fd1]',
  lessons: [
    {
      id: 'e2-1',
      title: "Vocabulary: Rooms and furniture",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u2_1_q1', "Pair house rooms:", [
          { en: 'living room', uz: "hotel" },
          { en: 'bedroom', uz: "bedroom" },
          { en: 'kitchen', uz: "kitchen" },
          { en: 'bathroom', uz: "bathroom" }
        ], "living room — hotel, kitchen — kitchen."),
        enGl('en_u2_1_q2', "Pair furniture and appliances:", [
          { en: 'sofa', uz: 'divan' },
          { en: 'wardrobe', uz: "wardrobe" },
          { en: 'fridge', uz: "refrigerator" },
          { en: 'carpet', uz: "carpet" }
        ], "wardrobe — wardrobe, cupboard — kitchen shelf."),
        enGl('en_u2_1_q3', "Pair the chores:", [
          { en: 'do the washing-up', uz: "wash the dishes" },
          { en: 'make the bed', uz: "to make the bed" },
          { en: 'sweep the floor', uz: "sweep the floor" },
          { en: 'take out the rubbish', uz: "take out the trash" }
        ], "washing-up — dishes; rubbish - garbage."),
        en('en_u2_1_q4', "Choose a word:", 'We cook and eat in the ______ .', 'kitchen', ['bedroom', 'bathroom', 'garage'], "The place where food is cooked is the kitchen."),
        en('en_u2_1_q5', "Choose a word:", 'I keep my clothes in the ______ .', 'wardrobe', ['fridge', 'sink', 'mirror'], "Clothes — wardrobe."),
        en('en_u2_1_q6', "Choose a word:", 'The plates are dirty. Let’s do the ______ .', 'washing-up', ['shopping', 'beds', 'floor'], "Do the washing-up."),
        en('en_u2_1_q7', "Choose a word:", 'There is a big ______ on the floor in the living room.', 'carpet', ['curtain', 'cupboard', 'cooker'], "The carpet on the floor is carpet."),
        en('en_u2_1_q8', "How do you say \"do the laundry\"?", 'On Saturdays my mother ______ .', 'does the washing', ['does the washing-up', 'makes the bed', 'tidies up'], "do the washing do the washing-up")
      ]
    },
    {
      id: 'e2-2',
      title: "There is / There are + prepositions of place",
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u2_2_q1', "Choose the correct form:", '______ a book on the table.', 'There is', ['There are', 'It is', 'There have'], "Singular noun: There is."),
        en('en_u2_2_q2', "Choose the correct form:", '______ four chairs in the kitchen.', 'There are', ['There is', 'It is', 'There have'], "With a plural noun: There are."),
        en('en_u2_2_q3', "Choose a word:", "There aren't ______ pictures on the wall.", 'any', ['some', 'a', 'much'], "In negative and question - any."),
        en('en_u2_2_q4', "Choose a template:", "The cat is ______ the table. (under the table)", 'under', ['on', 'in', 'between'], "under — under."),
        en('en_u2_2_q5', "Choose a template:", 'The bank is ______ the shop and the café.', 'between', ['next', 'opposite', 'behind'], "between A and B — between A and B."),
        en('en_u2_2_q6', "Choose the correct form:", 'There ______ some milk in the fridge.', 'is', ['are', 'have', 'be'], "milk is an uncountable noun, so is."),
        en('en_u2_2_q7', "Choose a template:", "The lamp is ______ the bed. (by the bed)", 'next to', ['between', 'under', 'on'], "next to — next to."),
        en('en_u2_2_q8', "Choose a question form:", '______ there a TV in your room?', 'Is', ['Are', 'Have', 'Do'], "a TV — unit -> Is there ...?")
      ]
    },
    {
      id: 'e2-3',
      title: 'Present Continuous',
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u2_3_q1', "Choose the correct form:", 'Look! The baby ______ .', 'is sleeping', ['sleeps', 'sleep', 'are sleeping'], "Current action: am/is/are + verb."),
        en('en_u2_3_q2', "Choose the correct form:", 'I ______ TV now.', 'am watching', ['watch', 'watches', 'is watching'], 'I + am + watching.'),
        en('en_u2_3_q3', "Choose the correct form:", 'They ______ football at the moment.', 'are playing', ['play', 'is playing', 'plays'], 'they + are + playing.'),
        en('en_u2_3_q4', "Choose the correct form:", 'She ______ a shower right now.', 'is having', ['has', 'have', 'are having'], 'she + is + having.'),
        en('en_u2_3_q5', "Choose the negative form:", 'We ______ dinner now — we are waiting for dad.', "aren't having", ["don't have", 'not having', "isn't having"], "Present Continuous negation: aren't + verb-ing."),
        en('en_u2_3_q6', "Complete the answer:", '— What are you doing? — I ______ my homework.', 'am doing', ['do', 'does', 'are doing'], 'you -> I am doing.'),
        en('en_u2_3_q7', "Choose the correct form:", 'The children ______ in the garden now.', 'are playing', ['is playing', 'play', 'plays'], "children — plural -> are."),
        en('en_u2_3_q8', "Choose the correct form:", 'It ______ outside. Take an umbrella!', 'is raining', ['rains', 'rain', 'are raining'], "Present tense: It is raining.")
      ]
    },
    {
      id: 'e2-4',
      title: "Simple vs Continuous + Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u2_4_q1', "Fill in both blanks correctly:", 'I usually ______ tea, but today I ______ coffee.', 'drink / am drinking', ['am drinking / drink', 'drinks / am drinking', 'drink / drink'], "Habit — Present Simple, Present Time — Continuous."),
        en('en_u2_4_q2', "Choose the correct form:", 'She ______ to school every day.', 'walks', ['is walking', 'walk', 'walking'], "every day — habit, Present Simple."),
        en('en_u2_4_q3', "Choose the correct form:", 'Be quiet! The baby ______ .', 'is sleeping', ['sleeps', 'sleep', 'are sleeping'], "Now — Continuous."),
        en('en_u2_4_q4', "Choose the correct form:", "My father ______ work at 8 o'clock every morning.", 'starts', ['is starting', 'start', 'starting'], "every morning is a habit."),
        en('en_u2_4_q5', "Choose the correct form:", 'They ______ TV at the moment.', 'are watching', ['watch', 'watches', 'is watching'], 'at the moment — Continuous.'),
        en('en_u2_4_q6', "Choose the correct form:", 'We ______ to the park on Sundays.', 'go', ['are going', 'goes', 'going'], "on Sundays — custom, Present Simple."),
        en('en_u2_4_q7', "Choose the correct form:", 'Look! It ______ .', 'is snowing', ['snows', 'snow', 'are snowing'], "Look! — the present time."),
        en('en_u2_4_q8', "Choose the correct form:", 'He never ______ meat.', 'eats', ['is eating', 'eat', 'eating'], "never — habit, Present Simple; he -> eats.")
      ]
    }
  ]
};
