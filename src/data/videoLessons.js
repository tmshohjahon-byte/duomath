import { EXERCISE_TYPES } from '../types.js';
import { mc, fb } from './questionHelpers.js';

const mcPlain = (id, question, math, correctText, distractors, explanation) => ({
  id,
  type: EXERCISE_TYPES.SAT_MC,
  question,
  math,
  options: [
    { id: 'opt_a', label: 'A', text: correctText, correct: true, isPlainText: true },
    { id: 'opt_b', label: 'B', text: distractors[0], isPlainText: true },
    { id: 'opt_c', label: 'C', text: distractors[1], isPlainText: true },
    { id: 'opt_d', label: 'D', text: distractors[2], isPlainText: true }
  ],
  explanation
});

export const VIDEO_DARSLIK_ITEMS = [
  {
    id: 'vid-linear-1',
    category: 'darslik',
    badge: 'SAT Math Asoslari',
    title: 'Linear Equations and Inequalities: SAT Math Foundations',
    titleUz: 'Chiziqli tenglamalar, tengsizliklar va algebraik o‘zgaruvchilar',
    durationLabel: 'Video Darslik #1',
    youtubeId: 'S_ChsDFgtaw',
    youtubeUrl: 'https://www.youtube.com/watch?v=S_ChsDFgtaw',
    embedUrl: 'https://www.youtube.com/embed/S_ChsDFgtaw?rel=0',
    description:
      'SAT Math / Algebra asoslari — chiziqli tenglamalarni yechish, chiziqli tengsizliklarda manfiy songa bo‘lganda ishora o‘zgarishi, algebraik o‘zgaruvchini ajratish va yechimlar sonini aniqlash (Linear Equations & Inequalities).',
    keyNotes: [
      {
        title: 'Chiziqli tenglama (ax + b = c)',
        tex: '3(2x - 4) = 18 \\implies 6x - 12 = 18 \\implies x = 5',
        note: 'Avval qavslarni oching, o‘xshash hadlarni yig‘ing va noma’lumni bir tomonga ajrating.'
      },
      {
        title: 'Tengsizlikda manfiy son qoidasi',
        tex: '-3x \\le 12 \\implies x \\ge -4',
        note: 'Manfiy songa ko‘paytirganda yoki bo‘lganda tengsizlik belgisi teskarisiga aylanadi!'
      },
      {
        title: 'O‘zgaruvchini ajratish (Isolating)',
        tex: 'P = 2l + 2w \\implies w = \\frac{P - 2l}{2}',
        note: 'SAT’da ko‘p uchraydi: formuladan bitta harfni boshqalari orqali ifodalang.'
      },
      {
        title: 'Yechimlar soni (0, 1 yoki cheksiz)',
        tex: 'ax + b = ax + c \\;(b \\ne c) \\implies \\text{Yechim yo‘q}',
        note: 'Ikki tomonda x koeffitsiyentlari teng, lekin ozod hadlar har xil bo‘lsa yechim bo‘lmaydi.'
      }
    ],
    lesson: {
      id: 'vid-linear-1',
      title: 'Darslik Testi: Chiziqli tenglama va tengsizliklar',
      subtitle: 'Video darslik testi',
      kind: 'lesson',
      sessionSize: 7,
      xp: 25,
      gemsEarned: 15,
      questions: [
        mc(
          'vid_lin_q1',
          'Chiziqli tenglamadan x ning qiymatini toping:',
          '3(2x - 4) + 5 = 4x + 11',
          'x = 9',
          ['x = 7', 'x = 6', 'x = 11'],
          'Qavsni ochamiz: 6x - 12 + 5 = 4x + 11 => 6x - 7 = 4x + 11 => 2x = 18 => x = 9.'
        ),
        mc(
          'vid_lin_q2',
          'Agar 4x - 7 = 13 bo‘lsa, 8x - 3 ifodaning qiymati nechaga teng?',
          '4x - 7 = 13 \\implies 8x - 3 = ?',
          '37',
          ['33', '40', '27'],
          '4x = 20 bo‘lgani uchun 8x = 2·(4x) = 40. Shunda 8x - 3 = 40 - 3 = 37.'
        ),
        mc(
          'vid_lin_q3',
          'Tengsizlikni yeching (ishora qoidasiga e’tibor bering!):',
          '-4x + 9 \\le 25',
          'x \\ge -4',
          ['x \\le -4', 'x \\ge 4', 'x \\le -8'],
          '-4x <= 16. Ikkala tomonni -4 ga bo‘lganda belgi <= dan >= ga o‘zgaradi: x >= -4.'
        ),
        mc(
          'vid_lin_q4',
          'Kasrli chiziqli tenglamani yeching:',
          '\\frac{2x - 1}{3} = \\frac{x + 5}{2}',
          'x = 17',
          ['x = 13', 'x = 11', 'x = 19'],
          'Krest-ko‘paytma: 2(2x - 1) = 3(x + 5) => 4x - 2 = 3x + 15 => x = 17.'
        ),
        mc(
          'vid_lin_q5',
          'Trapetsiya yuzasi formulasidan b_1 o‘zgaruvchisini ajratib yozing:',
          'A = \\frac{1}{2}(b_1 + b_2)h',
          'b_1 = \\frac{2A}{h} - b_2',
          ['b_1 = \\frac{A}{2h} - b_2', 'b_1 = \\frac{2A - b_2}{h}', 'b_1 = 2Ah - b_2'],
          'Avval 2 ga ko‘paytiramiz: 2A = (b_1 + b_2)h. So‘ng h ga bo‘lamiz: 2A/h = b_1 + b_2, demak b_1 = 2A/h - b_2.'
        ),
        mc(
          'vid_lin_q6',
          'Quyidagi tenglama yechimga ega bo‘lmasligi (no solution) uchun k nechaga teng bo‘lishi kerak?',
          '5x + 8 = kx + 3',
          'k = 5',
          ['k = 3', 'k = -5', 'k = 0'],
          'Yechim bo‘lmasligi uchun x oldidagi koeffitsiyentlar teng (k = 5), ozod hadlar har xil (8 != 3) bo‘lishi kerak.'
        ),
        mc(
          'vid_lin_q7',
          'Tenglama cheksiz ko‘p yechimga ega bo‘lsa, a + b yig‘indisini toping:',
          'a(x + 2) + 3 = 6x + b',
          '21',
          ['15', '18', '9'],
          'ax + (2a + 3) = 6x + b. Cheksiz ko‘p yechim uchun a = 6 va b = 2(6) + 3 = 15. Demak a + b = 6 + 15 = 21.'
        ),
        mc(
          'vid_lin_q8',
          'Taksi chiqish narxi $4 va har kilometr uchun $2.5 oladi. $29 byudjet bilan ko‘pi bilan necha km (x) yurish mumkin?',
          '2.5x + 4 \\le 29',
          'x \\le 10',
          ['x \\le 12', 'x \\le 9', 'x \\ge 10'],
          '2.5x <= 25 => x <= 10 km.'
        ),
        fb(
          'vid_lin_q9',
          'Tezlik formulasidan vaqt (t) ni ajratib yozishni yakunlang:',
          'v = v_0 + at \\implies t = ',
          '\\frac{v - v_0}{a}',
          '',
          ['\\frac{v - v_0}{a}', '\\frac{v + v_0}{a}', 'a(v - v_0)', '\\frac{v}{a} - v_0'],
          'v - v_0 = at => t = (v - v_0) / a.'
        )
      ]
    }
  }
];

export const DESMOS_TUTORIAL_ITEMS = [
  {
    id: 'desmos-1',
    category: 'desmos',
    badge: 'Digital SAT Desmos #1',
    title: 'Digital SAT Math — Desmos Lesson #1: Solve any Equation!',
    titleUz: 'Desmos grafik kalkulyatori yordamida har qanday tenglamani yechish',
    durationLabel: 'Desmos Tutorial #1',
    youtubeId: 'TFmt1VwZte8',
    youtubeUrl: 'https://www.youtube.com/watch?v=TFmt1VwZte8',
    embedUrl: 'https://www.youtube.com/embed/TFmt1VwZte8?rel=0',
    desmosCalculatorUrl: 'https://www.desmos.com/testing/cb-digital-sat/graphing',
    description:
      'Digital SAT Math imtihonida Desmos grafik kalkulyatori yordamida har qanday tenglamani (x ni) grafiklar kesishish nuqtalari orqali tez va xatosiz yechish usuli haqida.',
    keyNotes: [
      {
        title: '1-Oltin qoida: Ikki qatorli kesishish usuli',
        tex: 'f(x) = g(x) \\implies \\begin{cases} y = f(x) \\\\ y = g(x) \\end{cases}',
        note: 'Tenglamaning chap tomonini y = ..., o‘ng tomonini y = ... qilib yozing. Kesishgan nuqtaning x-koordinatasi = javob!'
      },
      {
        title: '2-Oltin qoida: Har qanday harfni x ga almashtiring',
        tex: '3t + 5 = 17 \\longrightarrow y = 3x + 5, \\; y = 17',
        note: 'Agar tenglamada t, p, k yoki n bo‘lsa, Desmos slayd-bar so‘ramasligi uchun harfni x deb kiriting.'
      },
      {
        title: '3-Oltin qoida: Murakkab tenglamalar ham bir soniyada',
        tex: '\\frac{x + 2}{x - 1} = 4 \\implies x_{\\text{kesishish}} = 2',
        note: 'Kvadrat, ildizli, modul va kasrli tenglamalarni qo‘lda yechib vaqt yo‘qotmasdan Desmos’da kesishish nuqtasini bosing.'
      }
    ],
    lesson: {
      id: 'desmos-1',
      title: 'Desmos Testi: Grafik Kesishish Orqali Yechish',
      subtitle: 'Desmos amaliyot testi',
      kind: 'lesson',
      sessionSize: 7,
      xp: 25,
      gemsEarned: 15,
      questions: [
        mc(
          'desmos_q1',
          'Desmos’da 5x - 3 = 2x + 9 tenglamani kesishish nuqtasi orqali yechish uchun qaysi ikkita tenglamani kiritish kerak?',
          '5x - 3 = 2x + 9',
          'y = 5x - 3 \\text{ va } y = 2x + 9',
          ['y = 5x - 3 \\text{ va } x = 2y + 9', 'y = 7x + 6 \\text{ va } y = 0', 'x = 5 - 3 \\text{ va } x = 2 + 9'],
          'Chap tomon uchun y = 5x - 3, o‘ng tomon uchun y = 2x + 9 chiziladi; kesishish nuqtasidagi x qiymat javob bo‘ladi.'
        ),
        mc(
          'desmos_q2',
          'Desmos’da y = 3x - 4 va y = x + 6 grafiklari (5, 11) nuqtada kesishdi. 3x - 4 = x + 6 tenglamaning yechimi nechaga teng?',
          '\\text{Kesishish nuqtasi: } (5,\\; 11)',
          'x = 5',
          ['x = 11', 'x = 16', 'x = 6'],
          'Kesishish nuqtasi (x, y) = (5, 11) da birinchi son (x = 5) tenglama yechimi, ikkinchi son (y = 11) esa ikkala tomonning qiymati!'
        ),
        mc(
          'desmos_q3',
          'SAT testida 2(4p - 1) = 3p + 8 tenglama berilgan. Desmos grafikni xatosiz chizishi uchun nima deb kiritasiz?',
          '2(4p - 1) = 3p + 8',
          'y = 2(4x - 1) \\text{ va } y = 3x + 8',
          ['y = 2(4p - 1) \\text{ va } p = 8', 'p = 2(4x - 1)', 'y = 8p - 2'],
          'Desmos grafik chizish uchun asosiy o‘zgaruvchi sifatida x ni tushunadi; p o‘rniga x yozish kerak.'
        ),
        mc(
          'desmos_q4',
          'x^2 - 4x = 5 tenglama uchun Desmos’da y = x^2 - 4x va y = 5 chizilganda (-1, 5) va (5, 5) kesishish nuqtalari chiqdi. Tenglamaning musbat yechimi (x > 0) nechaga teng?',
          'x^2 - 4x = 5, \\quad x > 0',
          '5',
          ['-1', '0', '4'],
          'Ikkita kesishish nuqtasidan x-koordinatasi musbat bo‘lgani x = 5.'
        ),
        mcPlain(
          'desmos_q5',
          'Desmos’da tenglama ikki tomonining grafiklari (masalan, y = 3x + 7 va y = 3x - 2) parallel bo‘lib, umuman kesishmasa, bu nimani bildiradi?',
          'y = 3x + 7 \\quad \\text{va} \\quad y = 3x - 2',
          'Tenglamaning yechimi yo‘q (0 ta yechim)',
          [
            'Cheksiz ko‘p yechim bor',
            'Yechim x = 0 ga teng',
            'Desmos noto‘g‘ri hisobladi'
          ],
          'Grafiklarning kesishish nuqtasi bo‘lmasa, haqiqiy sonlarda yechim ham bo‘lmaydi.'
        ),
        mc(
          'desmos_q6',
          'Desmos kesishish usuli bilan \\frac{12}{x - 1} = 3 tenglamaning yechimini toping (y = \\frac{12}{x-1} va y = 3 kesishishi):',
          '\\frac{12}{x - 1} = 3',
          'x = 5',
          ['x = 3', 'x = 4', 'x = 1'],
          '12 / (x - 1) = 3 => x - 1 = 4 => x = 5. Grafiklar (5, 3) nuqtada kesishadi.'
        ),
        mcPlain(
          'desmos_q7',
          'Desmos’da y = |2x - 6| va y = 4 grafiklari chizilganda nechta nuqtada kesishadi va x yechimlarining yig‘indisi necha?',
          '|2x - 6| = 4',
          '2 ta nuqtada (x = 1 va x = 5), yig‘indi = 6',
          [
            '1 ta nuqtada (x = 5), yig‘indi = 5',
            '2 ta nuqtada (x = -1 va x = 5), yig‘indi = 4',
            'Kesishmaydi (0 ta yechim)'
          ],
          '2x - 6 = 4 => x = 5 va 2x - 6 = -4 => x = 1. Ikkita nuqtada kesishadi, 1 + 5 = 6.'
        ),
        mcPlain(
          'desmos_q8',
          '\\sqrt{x + 7} = x - 5 tenglamasi uchun Desmos’da y = \\sqrt{x+7} va y = x - 5 chizilsa, nechta kesishish nuqtasi ko‘rinadi (begona ildiz avtomatik chiqib ketadimi)?',
          '\\sqrt{x + 7} = x - 5',
          'Ha, faqat 1 ta kesishish nuqtasi (x = 9)',
          [
            '2 ta kesishish nuqtasi (x = 2 va x = 9)',
            'Kesishish nuqtasi yo‘q',
            '3 ta kesishish nuqtasi'
          ],
          'Desmos kvadratga ko‘tarishdagi xatodan (x = 2 begona ildizdan) qochadi — haqiqiy grafik faqat (9, 4) nuqtada kesishadi!'
        ),
        fb(
          'desmos_q9',
          'y = f(x) va y = g(x) grafiklari (a, b) nuqtada kesishsa, f(x) = g(x) tenglamaning yechimi:',
          'x = ',
          'a',
          '',
          ['a', 'b', 'a + b', '0'],
          'Kesishish nuqtasi (a, b) ning birinchi koordinatasi (x = a) tenglamaning yechimidir!'
        )
      ]
    }
  }
];

export const ALL_VIDEO_QUIZ_UNITS = [
  {
    id: 'video_darslik',
    title: 'Video Darsliklar',
    lessons: VIDEO_DARSLIK_ITEMS.map(item => item.lesson)
  },
  {
    id: 'video_desmos',
    title: 'Desmos Tutorials',
    lessons: DESMOS_TUTORIAL_ITEMS.map(item => item.lesson)
  }
];
