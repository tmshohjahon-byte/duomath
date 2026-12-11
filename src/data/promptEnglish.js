// Algebra misollarining o‘zbekcha topshiriq matnini inglizcha buyruq fe’liga aylantiradi.
// Masalan: «Soddalashtiring» -> «Simplify», «Tenglamani yeching» -> «Solve the equation».
// Mos keladigan ibora topilmasa, matn o‘zgartirilmaydi.

const PHRASES = [
  ["Qavslarni ochib soddalashtiring", "Expand the brackets and simplify"],
  ["Qavs oldidagi minus ishorasi qoidasini to‘ldiring", "Fill in the rule for the minus sign before a bracket"],
  ["Qavs ochish qoidasini to‘ldiring", "Fill in the bracket expansion rule"],
  ["O‘xshash hadlarni ixchamlang", "Combine like terms"],
  ["O‘xshash hadlarni ixchamlash", "Combine like terms"],
  ["O‘xshash hadlarni qo‘shing", "Add like terms"],
  ["O‘xshash hadlar yig‘indisini yozing", "Write the sum of like terms"],
  ["O‘nlik koeffitsiyentli qavslarni oching", "Expand the brackets with decimal coefficients"],
  ["O‘nlik hadlarni ixchamlang", "Combine the decimal terms"],
  ["O‘nlik hadlarni soddalashtiring", "Simplify the decimal terms"],
  ["Qavslarni oching", "Expand the brackets"],
  ["Qavsni oching", "Expand the brackets"],
  ["Ichki qavslarni oching", "Expand the inner brackets"],
  ["Tenglamani ajratib yeching", "Solve by factoring"],
  ["Tenglamaning barcha ildizlarini toping", "Find all roots of the equation"],
  ["Tenglamani yeching", "Solve the equation"],
  ["Ko‘paytuvchilarga ajratib yeching", "Solve by factoring"],
  ["To‘liq kvadrat bo‘lishi uchun bo‘sh hadni toping", "Find the term that completes the square"],
  ["To‘liq kvadratga ajrating", "Write as a perfect square"],
  ["To‘liq ajrating", "Factor completely"],
  ["Ko‘paytuvchilarga ajrating", "Factor"],
  ["Ifodani ko‘paytuvchilarga ajrating", "Factor the expression"],
  ["Umumiy ko‘paytuvchini qavsdan chiqaring", "Factor out the common factor"],
  ["Umumiy ko‘paytuvchini chiqaring", "Factor out the common factor"],
  ["Umumiy ko‘paytuvchini toping", "Find the common factor"],
  ["Umumiy qavsni chiqaring", "Factor out the common bracket"],
  ["Kvadratlar ayirmasini ajrating", "Factor the difference of squares"],
  ["Kublar ayirmasini ajrating", "Factor the difference of cubes"],
  ["Kublar yig‘indisini hisoblang", "Calculate the sum of cubes"],
  ["Kublar yig‘indisini toping", "Find the sum of cubes"],
  ["Guruhlash usuli bilan ajrating", "Factor by grouping"],
  ["Guruhlash orqali ajrating", "Factor by grouping"],
  ["Kublar yig‘indisi formulasidagi ishorani qo‘ying", "Put the correct sign in the sum of cubes formula"],
  ["Kublar ayirmasi formulasini to‘ldiring", "Fill in the difference of cubes formula"],
  ["Yig‘indining kubi formulasini to‘ldiring", "Fill in the sum of cubes formula"],
  ["Ayirmaning kubi formulasini to‘ldiring", "Fill in the difference of cubes formula"],
  ["Ayirma kvadrati formulasini to‘ldiring", "Fill in the difference of squares formula"],
  ["Kvadratlar ayirmasi formulasini to‘ldiring", "Fill in the difference of squares formula"],
  ["Taqsimot qonuni formulasini to‘ldiring", "Fill in the distributive law"],
  ["Ikkihad kubi ko‘rinishida yozing", "Write as a cube of a binomial"],
  ["Yig‘indining kubini yoying", "Expand the cube of the sum"],
  ["Ayirmaning kubini yoying", "Expand the cube of the difference"],
  ["Ko‘phad shaklida yozing", "Write as a polynomial"],
  ["Ko‘phadga aylantiring", "Write as a polynomial"],
  ["Bo‘sh birhadni qo‘ying", "Fill in the missing monomial"],
  ["Bo‘sh joyni to‘ldiring", "Fill in the blank"],
  ["Atamalarni o‘zbekcha tarjimasi bilan juftlang", "Match each term with its Uzbek meaning"],
  ["Amallarni tarjimasi bilan juftlang", "Match the operations with their translations"],
  ["Tushunchalarni juftlang", "Match the concepts"],
  ["Atamalarni juftlang", "Match the terms"],
  ["Formula bilan hisoblang", "Use the formula to calculate"],
  ["Kasrni qisqartiring", "Reduce the fraction"],
  ["Kasrni soddalashtiring", "Simplify the fraction"],
  ["Ayirmani hisoblang", "Calculate the difference"],
  ["Qiymatini toping", "Evaluate"],
  ["Ixchamlang", "Simplify"],
  ["Soddalashtiring", "Simplify"],
  ["Ifodani yoying", "Expand the expression"],
  ["Yig‘indini hisoblang", "Calculate the sum"],
  ["Quyidagi yig‘indi qaysi songa qoldiqsiz bo‘linadi?", "Which number divides this sum without a remainder?"],
  ["Quyidagi ayirma qaysi songa bo‘linadi?", "Which number divides this difference?"],
  ["Quyidagi ifoda qaysi songa bo‘linadi?", "Which number divides this expression?"],
  ["Isbot masalasi", "Prove"],
  ["Guruhlang", "Factor by grouping"],
  ["Yeching", "Solve"],
  ["Ajrating", "Factor"],
  ["Yoying", "Expand"],
  ["Hisoblang", "Calculate"],
  ["Toping", "Find"],
  ["Juftlang", "Match"],
  ["Isbotlang", "Prove"]
];

export function toEnglishPrompt(text) {
  if (!text || typeof text !== 'string') return '';
  let out = text;
  PHRASES.forEach(([uz, en]) => {
    if (out.includes(uz)) out = out.split(uz).join(en);
  });
  return out === text ? '' : out;
}

// Sessiya savollariga inglizcha topshiriq qo‘shadi (faqat matematika uchun).
export function withEnglishPrompts(questions = []) {
  return (questions || []).map((q) => {
    const promptEn = toEnglishPrompt(q?.question);
    return promptEn ? { ...q, promptEn } : q;
  });
}
