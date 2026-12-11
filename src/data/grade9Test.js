import { mc } from './questionHelpers.js';

// 9-sinf Matematika sinovi — 50 savol (25 algebra + 25 geometriya).
// Savollar 9-sinf «Mathematics Test — Variant 2» mavzularidan tuzilgan.

export const GRADE9_TEST_WINDOW = {
  opensAt: '2026-12-11T00:00:00+05:00',
  closesAt: '2026-12-12T23:59:59+05:00',
  windowLabel: '11-dekabr 00:00 — 12-dekabr 23:59 (Toshkent)'
};

const algebraQuestions = [
  mc('g9_alg_1', 'Qavsni oching:', '(x + 6)^{2}', 'x^{2} + 12x + 36',
    ['x^{2} + 36', 'x^{2} + 6x + 36', 'x^{2} - 12x + 36'],
    '(a + b)² = a² + 2ab + b²: x² + 2·x·6 + 6² = x² + 12x + 36.'),
  mc('g9_alg_2', 'Qavsni oching:', '(2a - 5)^{2}', '4a^{2} - 20a + 25',
    ['4a^{2} - 10a + 25', '4a^{2} - 25', '4a^{2} + 20a + 25'],
    '(a - b)² = a² - 2ab + b²: 4a² - 20a + 25.'),
  mc('g9_alg_3', 'Soddalashtiring:', '(y - 9)(y + 9)', 'y^{2} - 81',
    ['y^{2} - 18y + 81', 'y^{2} + 81', 'y^{2} - 18'],
    'Kvadratlar ayirmasi: (a - b)(a + b) = a² - b² = y² - 81.'),
  mc('g9_alg_4', 'Formuladan foydalanib hisoblang:', '101^{2}', '10201',
    ['10101', '10001', '10211'],
    '101² = (100 + 1)² = 10000 + 200 + 1 = 10201.'),
  mc('g9_alg_5', 'a + b = 8 va ab = 15 bo‘lsa, a² + b² ni toping.', null, '34',
    ['49', '23', '38'],
    'a² + b² = (a + b)² - 2ab = 64 - 30 = 34.'),
  mc('g9_alg_6', 'Tenglamani yeching:', '4x + 5 = 29', 'x = 6',
    ['x = 8.5', 'x = 24', 'x = 4'],
    '4x = 24, shuning uchun x = 6.'),
  mc('g9_alg_7', 'Tenglamani yeching:', '3(x + 4) = x + 20', 'x = 4',
    ['x = 2', 'x = 8', 'x = 16/3'],
    '3x + 12 = x + 20 → 2x = 8 → x = 4.'),
  mc('g9_alg_8', 'Tenglamani yeching:', '\\frac{x}{2} + \\frac{x}{4} = 12', 'x = 16',
    ['x = 8', 'x = 24', 'x = 18'],
    'Umumiy maxraj 4: 2x/4 + x/4 = 12 → 3x = 48 → x = 16.'),
  mc('g9_alg_9', '3x - 4 = 3x - 4 tenglama nechta yechimga ega?', null, 'Cheksiz ko‘p',
    ['Bitta yechim', 'Yechim yo‘q', 'Ikkita yechim'],
    'Ikkala tomon bir xil, shuning uchun har qanday x yechim bo‘ladi.'),
  mc('g9_alg_10', 'Tenglamani yeching:', '5x - 8 = 2x + 7', 'x = 5',
    ['x = -5', 'x = 15/7', 'x = 1'],
    '3x = 15, shuning uchun x = 5.'),
  mc('g9_alg_11', 'Ko‘paytuvchilarga ajrating:', 'y^{2} - 25', '(y - 5)(y + 5)',
    ['(y - 5)^{2}', '(y + 5)^{2}', '(y - 25)(y + 1)'],
    'Kvadratlar ayirmasi: y² - 5² = (y - 5)(y + 5).'),
  mc('g9_alg_12', 'To‘liq ko‘paytuvchilarga ajrating:', '8x^{2} + 12x', '4x(2x + 3)',
    ['4x(2x + 3x)', '2x(4x + 6)', '4(2x^{2} + 3x)'],
    'Umumiy 4x ni chiqaramiz: 8x² + 12x = 4x(2x + 3).'),
  mc('g9_alg_13', 'Ko‘paytuvchilarga ajrating:', 'x^{2} + 8x + 15', '(x + 3)(x + 5)',
    ['(x + 1)(x + 15)', '(x + 2)(x + 6)', '(x - 3)(x - 5)'],
    '3 + 5 = 8 va 3·5 = 15, shuning uchun (x + 3)(x + 5).'),
  mc('g9_alg_14', 'Ko‘paytuvchilarga ajrating:', '9a^{2} + 12a + 4', '(3a + 2)^{2}',
    ['(3a - 2)^{2}', '(9a + 2)^{2}', '(3a + 2)(3a - 2)'],
    'To‘liq kvadrat: (3a)² + 2·3a·2 + 2² = (3a + 2)².'),
  mc('g9_alg_15', 'Guruhlab ko‘paytuvchilarga ajrating:', 'bx + by + 3x + 3y', '(b + 3)(x + y)',
    ['(b + x)(3 + y)', '(b - 3)(x - y)', 'b(x + y) + 3'],
    'bx + by + 3x + 3y = b(x + y) + 3(x + y) = (b + 3)(x + y).'),
  mc('g9_alg_16', 'Qavsni oching:', '(x - 4)^{2}', 'x^{2} - 8x + 16',
    ['x^{2} + 8x + 16', 'x^{2} - 16', 'x^{2} - 4x + 16'],
    '(a - b)² = a² - 2ab + b²: x² - 8x + 16.'),
  mc('g9_alg_17', 'Qavsni oching:', '(3m + 2n)^{2}', '9m^{2} + 12mn + 4n^{2}',
    ['9m^{2} + 6mn + 4n^{2}', '9m^{2} + 4n^{2}', '6m^{2} + 12mn + 4n^{2}'],
    '(3m)² + 2·3m·2n + (2n)² = 9m² + 12mn + 4n².'),
  mc('g9_alg_18', 'Soddalashtiring:', '(a - 7)(a + 7)', 'a^{2} - 49',
    ['a^{2} + 49', 'a^{2} - 14a + 49', 'a^{2} - 14'],
    'Kvadratlar ayirmasi: a² - 7² = a² - 49.'),
  mc('g9_alg_19', 'Formuladan foydalanib hisoblang:', '99^{2}', '9801',
    ['9999', '9800', '10001'],
    '99² = (100 - 1)² = 10000 - 200 + 1 = 9801.'),
  mc('g9_alg_20', 'a + b = 10 va ab = 21 bo‘lsa, a² + b² ni toping.', null, '58',
    ['100', '42', '79'],
    'a² + b² = (a + b)² - 2ab = 100 - 42 = 58.'),
  mc('g9_alg_21', 'Tenglamani yeching:', '7x - 3 = 25', 'x = 4',
    ['x = 3', 'x = 22/7', 'x = 28'],
    '7x = 28, shuning uchun x = 4.'),
  mc('g9_alg_22', 'Tenglamani yeching:', '5(x - 2) = 2x + 8', 'x = 6',
    ['x = 2', 'x = 18', 'x = 4'],
    '5x - 10 = 2x + 8 → 3x = 18 → x = 6.'),
  mc('g9_alg_23', 'Tenglamani yeching:', '\\frac{x}{3} - \\frac{x}{6} = 4', 'x = 24',
    ['x = 2', 'x = 12', 'x = 8'],
    'Umumiy maxraj 6: 2x/6 - x/6 = 4 → x/6 = 4 → x = 24.'),
  mc('g9_alg_24', 'Ko‘paytuvchilarga ajrating:', 'x^{2} - 10x + 25', '(x - 5)^{2}',
    ['(x + 5)^{2}', '(x - 5)(x + 5)', '(x - 25)(x - 1)'],
    'To‘liq kvadrat: (x - 5)² = x² - 10x + 25.'),
  mc('g9_alg_25', 'Umumiy ko‘paytuvchini chiqaring:', '6x^{2} - 9x', '3x(2x - 3)',
    ['3(2x^{2} - 3x)', '3x(2x - 9)', '6x(x - 3)'],
    'Umumiy 3x ni chiqaramiz: 6x² - 9x = 3x(2x - 3).')
];

const geometryQuestions = [
  mc('g9_geo_1', 'Ikki burchak qo‘shni (supplementary). Biri 72° bo‘lsa, ikkinchisi necha gradus?', null, '108^\\circ',
    ['18^\\circ', '98^\\circ', '288^\\circ'],
    'Qo‘shni burchaklar yig‘indisi 180°: 180° - 72° = 108°.'),
  mc('g9_geo_2', '7x° va 2x° burchaklar to‘ldiruvchi (complementary). x ni toping.', null, '10',
    ['5', '9', '20'],
    'To‘ldiruvchi burchaklar yig‘indisi 90°: 9x = 90 → x = 10.'),
  mc('g9_geo_3', 'Uchburchakning ikki burchagi 35° va 80°. Uchinchi burchak necha gradus?', null, '65^\\circ',
    ['55^\\circ', '75^\\circ', '115^\\circ'],
    '180° - 35° - 80° = 65°.'),
  mc('g9_geo_4', 'Uchburchakning tashqi burchagi 130°. Unga qo‘shni bo‘lmagan ichki burchaklardan biri 50°. Ikkinchisi necha gradus?', null, '80^\\circ',
    ['70^\\circ', '180^\\circ', '100^\\circ'],
    'Tashqi burchak qo‘shni bo‘lmagan ikki ichki burchak yig‘indisiga teng: 130° - 50° = 80°.'),
  mc('g9_geo_5', 'Uchburchak burchaklari 5 : 6 : 7 nisbatda. Eng katta burchak necha gradus?', null, '70^\\circ',
    ['60^\\circ', '65^\\circ', '75^\\circ'],
    '5 + 6 + 7 = 18 qism. 180° / 18 = 10°, eng katta = 7 · 10° = 70°.'),
  mc('g9_geo_6', 'Uchburchak burchaklari 90°, 45° va 45°. Bu qanday uchburchak?', null, 'To‘g‘ri burchakli teng yonli',
    ['Teng tomonli', 'O‘tmas burchakli', 'O‘tkir burchakli'],
    '90° burchak bor — to‘g‘ri burchakli; ikki burchak teng — teng yonli.'),
  mc('g9_geo_7', 'Teng yonli uchburchakning uchidagi burchagi 80°. Har bir asosidagi burchak necha gradus?', null, '50^\\circ',
    ['80^\\circ', '100^\\circ', '40^\\circ'],
    'Asosidagi burchaklar teng: (180° - 80°) / 2 = 50°.'),
  mc('g9_geo_8', 'Qaysi uchta uzunlik uchburchak tomonlari bo‘la oladi?', null, '3, 4, 5',
    ['2, 3, 5', '4, 5, 10', '1, 2, 4'],
    'Har ikki tomon yig‘indisi uchinchisidan katta bo‘lishi kerak: 3 + 4 > 5.'),
  mc('g9_geo_9', 'Uchburchakning ikki tomoni 5 cm va 11 cm. Uchinchi tomon qaysi qiymatga ega bo‘lishi mumkin?', null, '12 cm',
    ['6 cm', '16 cm', '4 cm'],
    '6 < x < 16. 12 sm shu oraliqda. 6 va 16 chegara qiymatlar, ular tomon bo‘la olmaydi.'),
  mc('g9_geo_10', 'Teng yonli uchburchakning tomonlari 3 cm va 8 cm. Perimetri necha sm?', null, '19 cm',
    ['14 cm', '11 cm', '24 cm'],
    '3, 3, 8 bo‘la olmaydi (3 + 3 < 8). Demak 8, 8, 3: P = 19 sm.'),
  mc('g9_geo_11', 'Ikki burchak to‘ldiruvchi. Biri 35° bo‘lsa, ikkinchisi necha gradus?', null, '55^\\circ',
    ['45^\\circ', '65^\\circ', '145^\\circ'],
    '90° - 35° = 55°.'),
  mc('g9_geo_12', 'Qo‘shni burchaklar 2 : 3 nisbatda. Kichik burchak necha gradus?', null, '72^\\circ',
    ['36^\\circ', '108^\\circ', '60^\\circ'],
    '2 + 3 = 5 qism. 180° / 5 = 36°, kichik = 2 · 36° = 72°.'),
  mc('g9_geo_13', 'Uchburchakning ikki burchagi 50° va 60°. Uchinchi burchak necha gradus?', null, '70^\\circ',
    ['60^\\circ', '80^\\circ', '110^\\circ'],
    '180° - 50° - 60° = 70°.'),
  mc('g9_geo_14', 'Tashqi burchak 110°. Qo‘shni bo‘lmagan ichki burchaklardan biri 45°. Ikkinchisi necha gradus?', null, '65^\\circ',
    ['55^\\circ', '70^\\circ', '135^\\circ'],
    '110° - 45° = 65°.'),
  mc('g9_geo_15', 'Uchburchak burchaklari 2 : 3 : 4 nisbatda. Eng katta burchak necha gradus?', null, '80^\\circ',
    ['60^\\circ', '70^\\circ', '90^\\circ'],
    '2 + 3 + 4 = 9 qism. 180° / 9 = 20°, eng katta = 4 · 20° = 80°.'),
  mc('g9_geo_16', 'Uchburchakning barcha burchaklari 60°. Bu qanday uchburchak?', null, 'Teng tomonli',
    ['Teng yonli', 'To‘g‘ri burchakli', 'Turli tomonli'],
    'Barcha burchaklar teng bo‘lsa, barcha tomonlar ham teng — teng tomonli.'),
  mc('g9_geo_17', 'Teng yonli uchburchakning uchidagi burchagi 40°. Asosidagi burchak necha gradus?', null, '70^\\circ',
    ['40^\\circ', '140^\\circ', '50^\\circ'],
    '(180° - 40°) / 2 = 70°.'),
  mc('g9_geo_18', 'Qaysi uchta uzunlik uchburchak tomonlari bo‘la oladi?', null, '5, 6, 10',
    ['2, 3, 6', '1, 2, 3', '4, 5, 10'],
    '5 + 6 > 10, 5 + 10 > 6, 6 + 10 > 5 — shart bajariladi.'),
  mc('g9_geo_19', 'Uchburchakning ikki tomoni 7 cm va 10 cm. Uchinchi tomon qaysi qiymatga ega bo‘lishi mumkin?', null, '5 cm',
    ['3 cm', '17 cm', '18 cm'],
    '3 < x < 17. 5 sm shu oraliqda.'),
  mc('g9_geo_20', 'Teng yonli uchburchakning tomonlari 5 cm va 11 cm. Perimetri necha sm?', null, '27 cm',
    ['21 cm', '16 cm', '22 cm'],
    '5, 5, 11 bo‘la olmaydi (5 + 5 < 11). Demak 11, 11, 5: P = 27 sm.'),
  mc('g9_geo_21', 'Qo‘shni burchaklardan biri 125°. Ikkinchisi necha gradus?', null, '55^\\circ',
    ['65^\\circ', '75^\\circ', '235^\\circ'],
    '180° - 125° = 55°.'),
  mc('g9_geo_22', '4x° va 5x° burchaklar to‘ldiruvchi. x ni toping.', null, '10',
    ['9', '20', '18'],
    '4x + 5x = 90 → 9x = 90 → x = 10.'),
  mc('g9_geo_23', 'Uchburchakning ikki burchagi 40° va 75°. Uchinchi burchak necha gradus?', null, '65^\\circ',
    ['55^\\circ', '75^\\circ', '115^\\circ'],
    '180° - 40° - 75° = 65°.'),
  mc('g9_geo_24', 'Tashqi burchak 120°. Qo‘shni bo‘lmagan ichki burchaklardan biri 70°. Ikkinchisi necha gradus?', null, '50^\\circ',
    ['60^\\circ', '70^\\circ', '110^\\circ'],
    '120° - 70° = 50°.'),
  mc('g9_geo_25', 'Tomonlari 6 cm, 8 cm va 10 cm bo‘lgan uchburchak qanday uchburchak?', null, 'To‘g‘ri burchakli',
    ['Teng tomonli', 'O‘tmas burchakli', 'Teng yonli'],
    '6² + 8² = 36 + 64 = 100 = 10² — Pifagor teoremasi bajariladi.')
];

const questions = [
  ...algebraQuestions.map(q => ({ ...q, section: 'algebra' })),
  ...geometryQuestions.map(q => ({ ...q, section: 'geometry' }))
];

export const GRADE9_TEST_LESSON = {
  id: 'g9-exam-50',
  title: 'Registon 9-sinf Sinovi',
  subtitle: '25 algebra + 25 geometriya • 50 savol',
  kind: 'chest',
  fixedOrder: true,
  sessionSize: 50,
  xp: 100,
  forgiving: true,
  isGrade9Test: true,
  questions
};

export function formatTestRemaining(ms) {
  if (!Number.isFinite(ms) || ms <= 0) return '0 daqiqa';
  const totalMinutes = Math.ceil(ms / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;
  const parts = [];
  if (days > 0) parts.push(`${days} kun`);
  if (hours > 0) parts.push(`${hours} soat`);
  if (days === 0 && minutes > 0) parts.push(`${minutes} daqiqa`);
  return parts.join(' ') || '1 daqiqadan kam';
}

export function getGrade9TestStatus(now = new Date()) {
  const opens = new Date(GRADE9_TEST_WINDOW.opensAt).getTime();
  const closes = new Date(GRADE9_TEST_WINDOW.closesAt).getTime();
  const time = new Date(now).getTime();

  if (time < opens) {
    return {
      isOpen: false,
      state: 'soon',
      windowLabel: GRADE9_TEST_WINDOW.windowLabel,
      opensAt: GRADE9_TEST_WINDOW.opensAt,
      closesAt: GRADE9_TEST_WINDOW.closesAt,
      remainingText: formatTestRemaining(opens - time),
      message: `Test ${formatTestRemaining(opens - time)}dan keyin ochiladi.`
    };
  }
  if (time > closes) {
    return {
      isOpen: false,
      state: 'ended',
      windowLabel: GRADE9_TEST_WINDOW.windowLabel,
      opensAt: GRADE9_TEST_WINDOW.opensAt,
      closesAt: GRADE9_TEST_WINDOW.closesAt,
      remainingText: '0 daqiqa',
      message: 'Test yakunlandi. Natijalar e’lon qilindi.'
    };
  }
  return {
    isOpen: true,
    state: 'open',
    windowLabel: GRADE9_TEST_WINDOW.windowLabel,
    opensAt: GRADE9_TEST_WINDOW.opensAt,
    closesAt: GRADE9_TEST_WINDOW.closesAt,
    remainingText: formatTestRemaining(closes - time),
    message: `Test ochiq — tugashiga ${formatTestRemaining(closes - time)} qoldi.`
  };
}
