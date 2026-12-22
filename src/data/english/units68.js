import { en, enGl } from './enHelpers.js';

// ============================================================
// Registon A2 — Unit 6, Unit 7, Unit 8
// ============================================================

export const enUnit6 = {
  id: 'e6',
  unitLabel: 'A2 • Unit 6',
  emoji: '🍎',
  title: 'Unit 6: Fabulous Food!',
  titleUz: "Delicious food: Food and drink",
  desc: "Dictionary of food and drink; countable/uncountable nouns, some/any, how much/how many, should/shouldn’t (Book pages 94–109)",
  color: 'purple',
  bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#8b3fd1]',
  lessons: [
    {
      id: 'e6-1',
      title: "Vocabulary: Food and drink",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u6_1_q1', "Pair the fruits and vegetables:", [
          { en: 'apple', uz: "apple" },
          { en: 'carrot', uz: "carrot" },
          { en: 'onion', uz: "onion" },
          { en: 'strawberry', uz: "strawberry" }
        ], "carrot, onion."),
        enGl('en_u6_1_q2', "Pair foods:", [
          { en: 'bread', uz: 'non' },
          { en: 'butter', uz: "butter" },
          { en: 'cheese', uz: "cheese" },
          { en: 'honey', uz: "honey" }
        ], "butter — butter, honey — honey."),
        enGl('en_u6_1_q3', "Drink and food pairing:", [
          { en: 'fizzy drink', uz: "carbonated drink" },
          { en: 'yoghurt', uz: "yogurt, yogurt" },
          { en: 'pasta', uz: "pasta" },
          { en: 'chips', uz: "french fries" }
        ], "fizzy drink — carbonated drink."),
        en('en_u6_1_q4', "Choose a word:", "We need some ______ for the salad. (cucumber)", 'cucumber', ['cabbage', 'pepper', 'pear'], "Cucumber - cucumber."),
        en('en_u6_1_q5', "Choose a word:", 'I would like a glass of ______ water.', 'mineral', ['meal', 'dish', 'plate'], 'Mineral suv — mineral water.'),
        en('en_u6_1_q6', "Choose a word:", 'For breakfast I usually eat ______ with milk.', 'cereal', ['oil', 'salt', 'pepper'], "Cereal with milk for breakfast."),
        en('en_u6_1_q7', "Choose a word:", 'Fish, chicken and eggs are good sources of ______ .', 'protein', ['sugar', 'salt', 'fat'], "Protein is protein."),
        en('en_u6_1_q8', "Choose a word:", 'This soup is too ______ — please add some salt.', 'tasteless', ['tasty', 'sweet', 'spicy'], "Saltless — tasteless.")
      ]
    },
    {
      id: 'e6-2',
      title: "Countable and uncountable nouns",
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u6_2_q1', "Choose the correct form:", 'I would like ______ apple, please.', 'an', ['a', 'some', 'any'], "Starts with a vowel sound: an apple."),
        en('en_u6_2_q2', "Choose the correct form:", 'There is ______ bread on the table.', 'some', ['a', 'an', 'many'], "With an uncountable noun — some bread."),
        en('en_u6_2_q3', "Choose the correct form:", 'How ______ sugar do you want?', 'much', ['many', 'a', 'few'], "Uncountable noun: how much."),
        en('en_u6_2_q4', "Choose the correct form:", 'How ______ eggs are there in the fridge?', 'many', ['much', 'a', 'some'], "Countable plural: how many."),
        en('en_u6_2_q5', "Choose the correct form:", "We haven't got ______ milk.", 'any', ['some', 'a', 'many'], "In the negative sentence - any."),
        en('en_u6_2_q6', "Which word doesn't count?", "Which of the following words is an uncountable noun?", 'rice', ['egg', 'tomato', 'banana'], "rice — rice (not counted): some rice."),
        en('en_u6_2_q7', "Choose the correct form:", 'I have got ______ oranges and ______ cheese.', 'some / some', ['some / a', 'a / some', 'many / much'], "With plural and uncountable noun — some."),
        en('en_u6_2_q8', "Choose the correct sentence:", "\"I drank a glass of water.\"", 'I drank a glass of water.', ['I drank a water.', 'I drank some waters.', 'I drank a glass of a water.'], "Measure for an uncountable noun: a glass of water.")
      ]
    },
    {
      id: 'e6-3',
      title: 'a lot of, much, many',
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u6_3_q1', "Choose the correct form:", 'There are ______ tomatoes in the garden.', 'a lot of', ['much', 'a', 'any'], "A lot of is used with a plural noun."),
        en('en_u6_3_q2', "Choose the correct form:", "I don't drink ______ coffee.", 'much', ['many', 'a', 'few'], "Uncountable noun in negative - much."),
        en('en_u6_3_q3', "Choose the correct form:", "She doesn't have ______ friends at school.", 'many', ['much', 'a', 'some'], "The plural noun is negative - many."),
        en('en_u6_3_q4', "Choose the correct form:", 'There is ______ milk in the fridge.', 'a lot of', ['many', 'a', 'an'], "a lot of also works with uncountable nouns."),
        en('en_u6_3_q5', "Choose the correct form:", 'How ______ water should I drink every day?', 'much', ['many', 'a', 'few'], "water — uncountable -> much."),
        en('en_u6_3_q6', "Choose the correct form:", 'I have ______ homework today.', 'a lot of', ['many', 'a', 'an'], "homework is not counted, a lot of is used."),
        en('en_u6_3_q7', "Choose the correct form:", "There aren't ______ chairs in the kitchen.", 'many', ['much', 'a', 'some'], "chairs — plural, negative -> many."),
        en('en_u6_3_q8', "Choose the correct sentence:", "\"There is some milk in the fridge.\"", 'There is a little milk in the fridge.', ['There is a few milk in the fridge.', 'There are a little milk in the fridge.', 'There is many milk in the fridge.'], "a little - \"a little\" with an uncountable noun.")
      ]
    },
    {
      id: 'e6-4',
      title: "should / shouldn't + Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u6_4_q1', "Choose a tip:", 'You look tired. You ______ go to bed.', 'should', ['shouldn’t', 'mustn’t', 'aren’t'], "For advice — should."),
        en('en_u6_4_q2', "Choose a tip:", 'You ______ eat too much sugar.', 'shouldn’t', ['should', 'must', "don't should"], "For a bad habit — shouldn't."),
        en('en_u6_4_q3', "Choose the correct form:", 'How ______ bananas do we need?', 'many', ['much', 'a', 'some'], "bananas — plural -> many."),
        en('en_u6_4_q4', "Choose the correct form:", 'There is ______ sugar in my tea.', 'some', ['many', 'a', 'an'], "sugar — not counted -> some."),
        en('en_u6_4_q5', "Choose a word:", 'A ______ is a small meal you eat between meals.', 'snack', ['dish', 'menu', 'recipe'], "Light food - snack."),
        en('en_u6_4_q6', "Choose the correct form:", "We haven't got ______ bread for sandwiches.", 'any', ['some', 'many', 'a'], "Denial: haven't got any."),
        en('en_u6_4_q7', "Choose a tip:", 'You ______ drink more water in summer.', 'should', ['shouldn’t', 'mustn’t', 'don’t'], "Helpful advice — should."),
        en('en_u6_4_q8', "Choose the correct sentence:", "\"I must eat fruit every day.\"", 'I should eat fruit every day.', ['I should to eat fruit every day.', 'I should eating fruit every day.', 'I should eats fruit every day.'], "should + the initial form of the verb.")
      ]
    }
  ]
};

export const enUnit7 = {
  id: 'e7',
  unitLabel: 'A2 • Unit 7',
  emoji: '🗓️',
  title: 'Unit 7: Making Plans',
  titleUz: "Plans: Future",
  desc: "Free time plans and offers; be going to, will/won't, Present Continuous (Book pages 100-107)",
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'e7-1',
      title: "Vocabulary: Plans and proposals",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u7_1_q1', "Pair leisure activities:", [
          { en: 'go bowling', uz: "to play bowling" },
          { en: 'have a barbecue', uz: "to have a barbecue" },
          { en: 'go sightseeing', uz: "sightseeing" },
          { en: 'go camping', uz: "to rest in a tent" }
        ], "go sightseeing - see the sights of the city."),
        enGl('en_u7_1_q2', "Pair nature and sports activities:", [
          { en: 'go mountain biking', uz: "mountain biking" },
          { en: 'play beach volleyball', uz: "to play beach volleyball" },
          { en: 'go fishing', uz: "go fishing" },
          { en: 'stay at home', uz: "stay at home" }
        ], 'go + -ing: go fishing, go camping, go sightseeing.'),
        enGl('en_u7_1_q3', "Match the prepositional phrases:", [
          { en: 'How about ...?', uz: '...-chi?' },
          { en: 'Do you want to ...?', uz: "do you want ..." },
          { en: 'Sure, that sounds great!', uz: "Definitely a great idea!" },
          { en: 'Sorry, I can’t.', uz: "I'm sorry, I can't come." }
        ], "How about + verb: How about going bowling?"),
        en('en_u7_1_q4', "Complete the offer:", 'How about ______ to the cinema tonight?', 'going', ['go', 'to go', 'goes'], "How about + verb-ing."),
        en('en_u7_1_q5', "Choose the answer:", '— Do you want to come with us? — ______ , I’d love to!', 'Sure', ['Sorry', 'No', 'Not'], "Consent: Sure! / That sounds great!"),
        en('en_u7_1_q6', "Choose a word:", 'We are going to ______ a barbecue on Sunday.', 'have', ['do', 'make', 'take'], "have a barbecue"),
        en('en_u7_1_q7', "Choose a word:", 'I’m ______ at home this weekend — I have a lot of homework.', 'staying', ['going', 'playing', 'having'], "stay at home"),
        en('en_u7_1_q8', "Choose an offer:", "\"How about going to the movies?\"", 'How about going to the cinema?', ['How about go to the cinema?', 'How about to go to the cinema?', 'What about go cinema?'], 'How about + -ing.')
      ]
    },
    {
      id: 'e7-2',
      title: 'be going to',
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u7_2_q1', "Choose the correct form:", 'I ______ visit my grandmother tomorrow.', 'am going to', ['is going to', 'going to', 'am go to'], "Plan: am/is/are + going to + verb."),
        en('en_u7_2_q2', "Choose the correct form:", 'She ______ study medicine next year.', 'is going to', ['am going to', 'are going to', 'going to'], 'she -> is going to.'),
        en('en_u7_2_q3', "Choose the correct form:", 'They ______ play football on Saturday.', 'are going to', ['is going to', 'am going to', 'goes to'], 'they -> are going to.'),
        en('en_u7_2_q4', "Choose the negative form:", 'We ______ travel this summer.', "aren't going to", ["don't go to", "isn't going to", 'not going to'], "Negation: aren't going to."),
        en('en_u7_2_q5', "Choose a question form:", '______ you going to buy a new phone?', 'Are', ['Do', 'Is', 'Will'], 'Are you going to ...?'),
        en('en_u7_2_q6', "Choose the correct form:", 'Look at those clouds! It ______ rain.', 'is going to', ['is raining', 'goes to', 'are going to'], "Prophecy based on evidence — be going to."),
        en('en_u7_2_q7', "Choose the correct sentence:", "\"I want to read a book tomorrow.\"", 'I am going to read a book tomorrow.', ['I am going read a book tomorrow.', 'I going to read a book tomorrow.', 'I am go to read a book tomorrow.'], "going to + verb."),
        en('en_u7_2_q8', "Choose the correct form:", '— What ______ you going to do? — I’m going to rest.', 'are', ['is', 'do', 'will'], 'you -> are.')
      ]
    },
    {
      id: 'e7-3',
      title: "will / won't & present for future",
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u7_3_q1', "Choose the correct form:", 'I think it ______ rain tomorrow.', 'will', ['is going to', 'will to', 'wills'], "Will is usually used with \"I think...\"."),
        en('en_u7_3_q2', "Choose the correct form:", "Don't worry, I ______ help you.", 'will', ['am', 'going', 'wills'], "Decision/proposal — will."),
        en('en_u7_3_q3', "Choose the negative form:", 'She ______ come to the party. She is ill.', 'won’t', ['don’t', 'isn’t', 'not will'], "negation of will — won't."),
        en('en_u7_3_q4', "Choose the correct form:", "We ______ meet at the café at six. (agreed plan)", 'are meeting', ['meet', 'will meet', 'meeting'], "A definite plan is Present Continuous."),
        en('en_u7_3_q5', "Choose the correct form:", "The train ______ at 7:15 tomorrow. (table)", 'leaves', ['is leaving', 'will leaving', 'leave'], "According to the schedule — Present Simple."),
        en('en_u7_3_q6', "Choose the correct form:", '— I can’t open the door. — I ______ help you!', 'will', ['am going to be', 'going to', 'am'], "The decision made now is will."),
        en('en_u7_3_q7', "Choose the difference:", "Which sentence refers to an agreed upon plan?", 'I’m seeing the dentist at 10 tomorrow.', ['I will see the dentist one day.', 'I think I will see the dentist.', 'I should see the dentist.'], "Present Continuous is a plan agreed upon at a specific time."),
        en('en_u7_3_q8', "Choose the correct sentence:", "\"I won't go to school tomorrow.\"", 'I won’t go to school tomorrow.', ["I don't go to school tomorrow.", 'I won’t to go to school tomorrow.', 'I not will go to school tomorrow.'], "won't + verb.")
      ]
    },
    {
      id: 'e7-4',
      title: "Unit 7 Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u7_4_q1', "Choose the correct form:", 'Next weekend we ______ go camping.', 'are going to', ['is going to', 'am going to', 'going to'], 'we -> are going to.'),
        en('en_u7_4_q2', "Choose the answer:", '— How about playing tennis? — ______ .', 'That sounds great!', ['Not at all.', "I don't play.", 'You are welcome.'], "Agree to the offer: That sounds great!"),
        en('en_u7_4_q3', "Choose the correct form:", 'I promise I ______ call you tonight.', 'will', ['am', 'going', 'wills'], "Promise - will."),
        en('en_u7_4_q4', "Choose the correct form:", 'She ______ have a party on her birthday.', 'is going to', ['are going to', 'going to', 'is go to'], 'she -> is going to.'),
        en('en_u7_4_q5', "Choose the correct form:", 'Hurry up! The film ______ at 8:00.', 'starts', ['is starting', 'start', 'will starts'], "Table — Present Simple."),
        en('en_u7_4_q6', "Choose the correct form:", '— ______ you going to join us? — Yes, I am.', 'Are', ['Do', 'Is', 'Will'], 'Are you going to ...?'),
        en('en_u7_4_q7', "Choose a word:", 'We are going ______ in the mountains this summer.', 'mountain biking', ['bowling', 'shopping', 'sightseeing'], "Mountain biking is mountain biking."),
        en('en_u7_4_q8', "Choose the correct sentence:", "\"He will work tomorrow.\" (prediction)", 'I think she will work tomorrow.', ['I think she is work tomorrow.', 'I think she wills work tomorrow.', 'I think she working tomorrow.'], "will + verb.")
      ]
    }
  ]
};

export const enUnit8 = {
  id: 'e8',
  unitLabel: 'A2 • Unit 8',
  emoji: '🤝',
  title: 'Unit 8: Making a Difference',
  titleUz: "Making a difference: Support and community",
  desc: "Glossary of charity, volunteerism and community; Present Perfect (have/has + V3), ever/never, just/already/yet (Book pages 108–123)",
  color: 'purple',
  bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#8b3fd1]',
  lessons: [
    {
      id: 'e8-1',
      title: "Vocabulary: Charity and community",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u8_1_q1', "Match the team words:", [
          { en: 'volunteer', uz: "volunteer" },
          { en: 'donation', uz: "donation, gift" },
          { en: 'community', uz: "community, neighborhood" },
          { en: 'neighbourhood', uz: "neighborhood, street" }
        ], "volunteer — volunteer assistant, donation — charity."),
        enGl('en_u8_1_q2', "Match the problem words:", [
          { en: 'homeless', uz: "homeless" },
          { en: 'hungry', uz: "hungry" },
          { en: 'rubbish', uz: "garbage" },
          { en: 'waste', uz: "wastage, waste" }
        ], "homeless — homeless; food waste"),
        enGl('en_u8_1_q3', "Pair the verbs:", [
          { en: 'recycle', uz: "to recycle" },
          { en: 'share', uz: "to be" },
          { en: 'raise money', uz: "to collect funds" },
          { en: 'support', uz: "to support" }
        ], "raise money — to collect money (for charity)."),
        en('en_u8_1_q4', "Choose a word:", 'A ______ helps other people without money.', 'volunteer', ['customer', 'director', 'passenger'], "Volunteer assistant - volunteer."),
        en('en_u8_1_q5', "Choose a word:", 'We should ______ plastic bottles and paper.', 'recycle', ['throw', 'waste', 'buy'], "Recycling — recycle."),
        en('en_u8_1_q6', "Choose a word:", "The school organized a charity ______ to help poor families.", 'event', ['exam', 'lesson', 'ticket'], "Charity event."),
        en('en_u8_1_q7', "Choose a word:", 'People who have no home are ______ .', 'homeless', ['hopeless', 'careless', 'useless'], "Homeless."),
        en('en_u8_1_q8', "Choose a word:", "Don't ______ food — give it to people who need it.", 'waste', ['cook', 'taste', 'share'], "To waste — waste.")
      ]
    },
    {
      id: 'e8-2',
      title: 'Present Perfect: have/has + V3',
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u8_2_q1', "Choose the correct form:", 'I ______ my homework already.', 'have finished', ['has finished', 'finished', 'am finishing'], 'I/you/we/they + have + V3.'),
        en('en_u8_2_q2', "Choose the correct form:", 'She ______ her keys.', 'has lost', ['have lost', 'lost', 'is losing'], 'she -> has + V3.'),
        en('en_u8_2_q3', "Choose the correct form:", 'They ______ in Tashkent since 2019.', 'have lived', ['has lived', 'live', 'lived'], "since + starting point -> Present Perfect."),
        en('en_u8_2_q4', "Choose the negative form:", 'He ______ his room yet.', "hasn't tidied", ["haven't tidied", "didn't tidied", "isn't tidying"], "he + hasn't + V3."),
        en('en_u8_2_q5', "Choose a question form:", '______ you ever been to London?', 'Have', ['Has', 'Did', 'Are'], 'you -> Have you ever ...?'),
        en('en_u8_2_q6', "Choose the correct form:", 'We ______ just ______ our project.', 'have / started', ['has / started', 'have / start', 'are / starting'], 'just + Present Perfect: have just started.'),
        en('en_u8_2_q7', "Choose the correct form:", 'My mother ______ dinner. It’s ready!', 'has cooked', ['have cooked', 'cooked', 'is cook'], "The result is present -> Present Perfect."),
        en('en_u8_2_q8', "Choose the correct sentence:", "\"I have read this book.\"", 'I have read this book.', ['I has read this book.', 'I have readed this book.', 'I am read this book.'], 'read — read — read (V3 = read).')
      ]
    },
    {
      id: 'e8-3',
      title: 'ever / never, just / already / yet',
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u8_3_q1', "Choose a word:", 'Have you ______ eaten Uzbek plov?', 'ever', ['never', 'yet', 'already'], "Asking for experience in a question is never."),
        en('en_u8_3_q2', "Choose a word:", "I have ______ been to Japan. (never)", 'never', ['ever', 'just', 'yet'], "never"),
        en('en_u8_3_q3', "Choose a word:", 'She has ______ arrived — she is here now.', 'just', ['yet', 'ever', 'never'], "just — just now."),
        en('en_u8_3_q4', "Choose a word:", 'I have ______ done my homework, so I can play.', 'already', ['yet', 'ever', 'never'], "already — already."),
        en('en_u8_3_q5', "Choose a word:", "He hasn't called me ______.", 'yet', ['already', 'just', 'ever'], "At the end of the negative sentence - enough."),
        en('en_u8_3_q6', "Choose the correct sentence:", "\"I have never participated in a charity event.\"", 'I have never taken part in a charity event.', ['I never have taken part in a charity event.', 'I have ever taken part in a charity event.', "I never took part in a charity event."], 'never + V3.'),
        en('en_u8_3_q7', "Choose a word:", '— Has she finished? — Yes, she has ______ finished.', 'already', ['yet', 'ever', 'never'], "In the answer of consent - already."),
        en('en_u8_3_q8', "Choose the correct sentence:", "\"Have you been to London?\"", 'Have you ever been to London?', ['Did you ever been to London?', 'Have you ever gone in London?', 'Do you ever be in London?'], "have been to — about the place.")
      ]
    },
    {
      id: 'e8-4',
      title: "Unit 8 Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u8_4_q1', "Choose the correct form:", 'We ______ already ______ money for the food bank.', 'have / raised', ['has / raised', 'have / raise', 'are / raising'], 'have + already + V3.'),
        en('en_u8_4_q2', "Choose a word:", 'A ______ is a place where free food is given to people in need.', 'food bank', ['food shop', 'book shop', 'food waste'], "Food bank is a food bank."),
        en('en_u8_4_q3', "Choose the correct form:", 'She ______ never ______ a volunteer.', 'has / been', ['have / been', 'has / be', 'is / been'], 'she + has never been.'),
        en('en_u8_4_q4', "Choose a word:", 'We should ______ old clothes to poor families.', 'donate', ['throw', 'sell', 'waste'], "Donate."),
        en('en_u8_4_q5', "Choose the correct form:", '— Have you finished the project? — No, not ______ .', 'yet', ['already', 'just', 'ever'], "No, not yet — \"not yet.\""),
        en('en_u8_4_q6', "Choose a word:", 'Our ______ cleaned the park last Saturday.', 'community', ['customer', 'company', 'country'], "Community — community."),
        en('en_u8_4_q7', "Choose the correct sentence:", "\"He has been a volunteer for two years.\"", 'He has been a volunteer for two years.', ['He is a volunteer for two years.', 'He has been a volunteer since two years.', 'He was a volunteer for two years.'], "for + timeperiod; since + dot."),
        en('en_u8_4_q8', "Choose the correct form:", 'I ______ this film three times.', 'have watched', ['has watched', 'watched', 'am watching'], "Experience/Result — Present Perfect.")
      ]
    }
  ]
};
