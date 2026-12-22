import { EXERCISE_TYPES } from '../types.js';

// 9-sinf testlari: algebra va geometriya — har biri alohida, aynan 50 savol.
// Savollar «Grade 9» test varaqalaridan olingan, javoblar kaliti bilan tekshirilgan.
// Har savol: q — savol matni, o — A, B, C, D variantlari, a — to‘g‘ri variant raqami (0 = A).

export const GRADE9_ALGEBRA = [
  { q: 'Expand (x + 7)².', o: ['x² - 14x + 49', 'x² + 7x + 49', 'x² + 49', 'x² + 14x + 49'], a: 3 },
  { q: 'Expand (3a - 2)².', o: ['9a² - 4', '9a² + 12a + 4', '3a² - 12a + 4', '9a² - 12a + 4'], a: 3 },
  { q: 'Simplify (m - 5)(m + 5).', o: ['m² - 10m + 25', 'm² - 25', 'm² + 10m + 25', 'm² + 25'], a: 1 },
  { q: 'Use a special product formula to calculate 99².', o: ['9802', '9801', '9901', '9701'], a: 1 },
  { q: 'If p + q = 10 and pq = 21, find p² + q².', o: ['79', '100', '42', '58'], a: 3 },
  { q: 'Simplify 4x + 3x - 5.', o: ['7x - 5', '7x + 5', 'x - 5', '7x'], a: 0 },
  { q: 'Solve the equation: 5x - 7 = 18.', o: ['x = 25', 'x = 4', 'x = 6', 'x = 5'], a: 3 },
  { q: 'Solve the equation: 2(x + 3) = x + 11.', o: ['x = 5', 'x = 8', 'x = 11', 'x = 17'], a: 0 },
  { q: 'Solve the equation: x/3 + x/6 = 9.', o: ['x = 12', 'x = 18', 'x = 27', 'x = 9'], a: 1 },
  { q: 'How many solutions does the equation 3(x - 2) = 3x - 6 have?', o: ['Infinitely many solutions', 'One solution', 'No solution', 'Two solutions'], a: 0 },
  { q: 'Factorise x² - 49.', o: ['(x - 7)²', '(x - 7)(x + 7)', '(x + 49)(x - 1)', '(x + 7)²'], a: 1 },
  { q: "Factorize completely: 6x² + 9x.", o: ['3x(2x + 3)', '3(2x² + 9x)', '6x(x + 9)', 'x(6x + 9x)'], a: 0 },
  { q: 'Factorise x² + 7x + 12.', o: ['(x + 3)(x + 4)', '(x + 2)(x + 6)', '(x + 1)(x + 12)', '(x - 3)(x - 4)'], a: 0 },
  { q: 'Factorise x² - 10x + 25.', o: ['(x - 25)(x + 1)', '(x - 5)(x + 5)', '(x - 5)²', '(x + 5)²'], a: 2 },
  { q: 'Factorise 2ab + 2ac + 5b + 5c by grouping.', o: ['(2a + b)(2c + 5)', '(a + 5)(2b + 2c)', '(2a + 5b)(c + 1)', '(2a + 5)(b + c)'], a: 3 },
  { q: 'Factorise 4y² - 20y + 25.', o: ['(2y + 5)²', '(2y - 25)(2y - 1)', '(4y - 5)²', '(2y - 5)²'], a: 3 },
  { q: 'Factorise x² - 16.', o: ['(x - 4)(x + 4)', '(x - 8)(x + 2)', '(x + 4)²', '(x - 4)²'], a: 0 },
  { q: 'Factorise completely: 3m² + 12m.', o: ['3(m² + 4m)', '3m(m + 12)', '3m(m + 4)', 'm(3m + 12m)'], a: 2 },
  { q: 'Factorise x² - x - 12.', o: ['(x - 4)(x + 3)', '(x - 6)(x + 2)', '(x - 12)(x + 1)', '(x + 4)(x - 3)'], a: 0 },
  { q: 'Factorise completely: 5x² + 15x + 10.', o: ['5(x + 5)(x + 2)', '5(x + 1)(x + 2)', '(5x + 1)(x + 10)', '5x(x + 3)'], a: 1 },
  { q: 'Solve the equation: 7x + 4 = 39.', o: ['x = 4', 'x = 7', 'x = 6', 'x = 5'], a: 3 },
  { q: 'Solve the equation: 4(x - 2) = 2x + 10.', o: ['x = 8', 'x = 10', 'x = 6', 'x = 9'], a: 3 },
  { q: 'Solve the equation: 3x/4 = 9.', o: ['x = 9', 'x = 12', 'x = 15', 'x = 27'], a: 1 },
  { q: 'Solve the equation: 5x - 2 = 3x + 14.', o: ['x = 8', 'x = 9', 'x = 7', 'x = 6'], a: 0 },
  { q: 'Solve the equation: 2(3x + 1) = 4x + 10.', o: ['x = 4', 'x = 5', 'x = 3', 'x = 6'], a: 0 },
  { q: 'Solve the equation: (x + 2)/5 = 3.', o: ['x = 13', 'x = 10', 'x = 15', 'x = 17'], a: 0 },
  { q: 'Solve the equation: 6x - (2x + 3) = 13.', o: ['x = 4', 'x = 5', 'x = 6', 'x = 3'], a: 0 },
  { q: 'Solve the equation: 0.5x + 4 = 10.', o: ['x = 8', 'x = 10', 'x = 12', 'x = 14'], a: 2 },
  { q: 'How many solutions does the equation 2x + 5 = 2x + 1 have?', o: ['Infinitely many solutions', 'One solution', 'Two solutions', 'No solution'], a: 3 },
  { q: 'What is the solution set of the equation 4(x + 1) = 4x + 4?', o: ['Only x = 4', 'Infinitely many solutions', 'No solution', 'Only x = 0'], a: 1 },
  { q: 'If a - b = 5 and ab = 6, find a² + b².', o: ['37', '25', '13', '31'], a: 0 },
  { q: 'Simplify (x + 4)² - (x - 4)².', o: ['8x', 'x² - 16', '16', '16x'], a: 3 },
  { q: 'Expand (2x + 3)².', o: ['4x² + 6x + 9', '2x² + 12x + 9', '4x² + 9', '4x² + 12x + 9'], a: 3 },
  { q: 'Simplify (3y - 1)(3y + 1).', o: ['9y² + 1', '9y² - 1', '9y² - 6y + 1', '3y² - 1'], a: 1 },
  { q: 'Use a special product formula to calculate 102².', o: ['10404', '10304', '10402', '10204'], a: 0 },
  { q: 'Simplify (x + 3)(x - 3) + 9.', o: ['x² + 18', 'x² - 9', 'x²', 'x² + 9'], a: 2 },
  { q: 'Factorise x² + 6x + 9.', o: ['(x + 3)(x - 3)', '(x + 3)²', '(x - 3)²', '(x + 9)²'], a: 1 },
  { q: "Factorize 3x + 3y + ax + ay by grouping.", o: ['(a + x)(3 + y)', '(a + 3)(x + y)', '(a + 3)(x - y)', '(a - 3)(x + y)'], a: 1 },
  { q: 'Factorise completely: 8a² - 18.', o: ['2(2a - 3)²', '2(4a - 9)', '2(2a - 3)(2a + 3)', '(4a - 9)(2a + 2)'], a: 2 },
  { q: 'Expand (2x + 5)(x - 1).', o: ['2x² + 7x - 5', '2x² + 3x - 5', '2x² + 5x - 1', '2x² - 3x + 5'], a: 1 },
  { q: 'Solve the equation: 4(x - 3) + 2 = 2x + 8.', o: ['x = 10', 'x = 9', 'x = 8', 'x = 7'], a: 1 },
  { q: 'Solve the equation: 7 - 2(x - 1) = 3.', o: ['x = 4', 'x = 5', 'x = 3', 'x = 2'], a: 2 },
  { q: 'If x + y = 9 and xy = 14, find x² + y².', o: ['95', '67', '81', '53'], a: 3 },
  { q: 'Expand (x - 3)².', o: ['x² - 9', 'x² - 6x + 9', 'x² + 6x + 9', 'x² - 3x + 9'], a: 1 },
  { q: 'Factorise 9x² - 24x + 16.', o: ['(3x + 4)²', '(3x - 4)²', '(3x - 2)²', '(9x - 4)(x - 4)'], a: 1 },
  { q: 'Solve the equation: 3(2x - 1) = 5x + 7.', o: ['x = 9', 'x = 11', 'x = 10', 'x = 8'], a: 2 },
  { q: 'Simplify 2(x + 5) - 3(x - 2).', o: ['16 + 5x', 'x - 16', '16 - x', 'x + 16'], a: 2 },
  { q: 'Factorise 2x² + 7x + 3.', o: ['(2x + 3)(x + 1)', '(x + 1)(x + 3)', '(2x + 1)(x + 3)', '(2x - 1)(x - 3)'], a: 2 },
  { q: 'Solve the equation: x/2 - x/4 = 6.', o: ['x = 20', 'x = 12', 'x = 24', 'x = 18'], a: 2 },
  { q: 'Expand (x - 2)(x + 2).', o: ['x² + 4', 'x² + 4x + 4', 'x² - 4', 'x² - 4x + 4'], a: 2 }
];

export const GRADE9_GEOMETRY = [
  { q: 'Two angles are supplementary. One angle is 64 degrees. What is the other angle?', o: ['116 degrees', '26 degrees', '124 degrees', '64 degrees'], a: 0 },
  { q: 'Two angles are complementary. One angle is 37 degrees. Find the other angle.', o: ['143 degrees', '53 degrees', '63 degrees', '37 degrees'], a: 1 },
  { q: 'Angles 5x degrees and 4x degrees are complementary. Find x.', o: ['10', '5', '15', '20'], a: 0 },
  { q: 'Angles 3x degrees and 6x degrees are supplementary. Find x.', o: ['10', '15', '20', '30'], a: 2 },
  { q: 'Two vertically opposite angles are formed. If one angle is 72 degrees, the opposite angle is:', o: ['108 degrees', '72 degrees', '36 degrees', '180 degrees'], a: 1 },
  { q: 'Two adjacent angles on a straight line are 128 degrees and x degrees. Find x.', o: ['128', '62', '52', '42'], a: 2 },
  { q: 'Angles around a point add up to 360 degrees. Three of them are 90, 85 and 95 degrees. Find the fourth angle.', o: ['80 degrees', '90 degrees', '95 degrees', '100 degrees'], a: 1 },
  { q: 'Two complementary angles are in the ratio 2:3. What is the larger angle?', o: ['36 degrees', '45 degrees', '54 degrees', '60 degrees'], a: 2 },
  { q: 'Two supplementary angles are in the ratio 4:5. What is the smaller angle?', o: ['70 degrees', '80 degrees', '90 degrees', '100 degrees'], a: 1 },
  { q: 'An angle and its adjacent angle on a straight line are equal. What is each angle?', o: ['45 degrees', '60 degrees', '90 degrees', '180 degrees'], a: 2 },
  { q: 'Two angles of a triangle are 48 degrees and 67 degrees. Find the third angle.', o: ['55 degrees', '65 degrees', '75 degrees', '115 degrees'], a: 1 },
  { q: 'A triangle has angles 2x, 3x and 4x. Find x.', o: ['15', '20', '25', '30'], a: 1 },
  { q: 'A triangle has angles 35 degrees and 80 degrees. The third angle is:', o: ['55 degrees', '65 degrees', '75 degrees', '115 degrees'], a: 1 },
  { q: 'Which set of lengths can form a triangle?', o: ['2, 3, 5', '4, 5, 10', '3, 4, 5', '1, 2, 4'], a: 2 },
  { q: 'A triangle has sides 5 cm and 11 cm. Which could be the third side?', o: ['6 cm', '16 cm', '4 cm', '12 cm'], a: 3 },
  { q: 'Two sides of a triangle are 7 cm and 9 cm. Which length could be the third side?', o: ['2 cm', '16 cm', '10 cm', '20 cm'], a: 2 },
  { q: 'The perimeter of a triangle is 24 cm. Two sides are 7 cm and 9 cm. Find the third side.', o: ['6 cm', '7 cm', '8 cm', '9 cm'], a: 2 },
  { q: 'An equilateral triangle has:', o: ['Three equal sides and three 60-degree angles', 'Two equal sides only', 'One 90-degree angle', 'Three different sides'], a: 0 },
  { q: 'A triangle has angles 90 degrees, 45 degrees and 45 degrees. It is:', o: ['Equilateral', 'Obtuse', 'Right isosceles', 'Acute'], a: 2 },
  { q: 'A triangle has one angle of 110 degrees. What type of triangle is it by angles?', o: ['Acute', 'Right', 'Obtuse', 'Equilateral'], a: 2 },
  { q: 'A triangle has three angles smaller than 90 degrees. It is:', o: ['Acute', 'Right', 'Obtuse', 'Isosceles'], a: 0 },
  { q: 'A triangle has sides 6 cm, 6 cm and 9 cm. It is:', o: ['Equilateral', 'Isosceles', 'Scalene', 'Right'], a: 1 },
  { q: 'A triangle has sides 4 cm, 5 cm and 6 cm. It is:', o: ['Equilateral', 'Isosceles', 'Scalene', 'Right'], a: 2 },
  { q: 'A triangle has a 90-degree angle. The other two angles add up to:', o: ['45 degrees', '60 degrees', '90 degrees', '180 degrees'], a: 2 },
  { q: 'The exterior angle of a triangle is 130 degrees. One remote interior angle is 50 degrees. Find the other remote interior angle.', o: ['60 degrees', '70 degrees', '80 degrees', '90 degrees'], a: 2 },
  { q: 'An exterior angle of a triangle is 120 degrees. What is the adjacent interior angle?', o: ['120 degrees', '90 degrees', '60 degrees', '30 degrees'], a: 2 },
  { q: 'The angles of a triangle are in the ratio 5:6:7. Find the largest angle.', o: ['50 degrees', '60 degrees', '70 degrees', '80 degrees'], a: 2 },
  { q: 'The angles of a triangle are in the ratio 2:3:4. Find the smallest angle.', o: ['20 degrees', '30 degrees', '40 degrees', '60 degrees'], a: 2 },
  { q: 'The angles of a triangle are in the ratio 1:1:2. What kind of triangle is it?', o: ['Equilateral', 'Right isosceles', 'Obtuse scalene', 'Acute scalene'], a: 1 },
  { q: 'An isosceles triangle has a vertex angle of 80 degrees. Find each base angle.', o: ['40 degrees', '50 degrees', '80 degrees', '100 degrees'], a: 1 },
  { q: 'An isosceles triangle has a base angle of 70 degrees. Find the vertex angle.', o: ['20 degrees', '40 degrees', '70 degrees', '80 degrees'], a: 1 },
  { q: 'The vertex angle of an isosceles triangle is d degrees. Which expression gives each base angle?', o: ['(180 - d) / 2', '180 - 2d', 'd / 2', '180 + d'], a: 0 },
  { q: 'An isosceles triangle has equal sides of 8 cm and a base of 5 cm. Find its perimeter.', o: ['13 cm', '16 cm', '21 cm', '24 cm'], a: 2 },
  { q: 'The perimeter of an isosceles triangle is 26 cm. Its base is 8 cm. Find the length of each equal side.', o: ['8 cm', '9 cm', '10 cm', '18 cm'], a: 1 },
  { q: 'An isosceles triangle has sides 3 cm, 8 cm and 8 cm. Its perimeter is:', o: ['14 cm', '19 cm', '11 cm', '24 cm'], a: 1 },
  { q: 'An isosceles triangle has sides 3 cm, 3 cm and 8 cm. Why is this not a possible triangle?', o: ['The angles are too large', '3 + 3 is not greater than 8', 'All sides must be different', 'The perimeter is too small'], a: 1 },
  { q: 'An equilateral triangle has a perimeter of 36 cm. Find the length of one side.', o: ['9 cm', '10 cm', '12 cm', '18 cm'], a: 2 },
  { q: 'A triangle has perimeter 31 cm. Two sides are 10 cm and 12 cm. Find the third side.', o: ['7 cm', '8 cm', '9 cm', '11 cm'], a: 2 },
  { q: 'The sides of a triangle are in the ratio 3:4:5. If the shortest side is 6 cm, what is the perimeter?', o: ['18 cm', '20 cm', '24 cm', '30 cm'], a: 2 },
  { q: 'The sides of a triangle are in the ratio 2:2:3. The perimeter is 21 cm. What is the longest side?', o: ['6 cm', '7 cm', '9 cm', '12 cm'], a: 2 },
  { q: 'Which statement about the angles of every triangle is true?', o: ['They add up to 90 degrees', 'They add up to 180 degrees', 'They add up to 270 degrees', 'They are always equal'], a: 1 },
  { q: 'Which statement about the sides of a triangle is always true?', o: ['The two shorter sides add to more than the longest side', 'The two shorter sides add to the longest side', 'Every side is longer than the perimeter', 'All sides must be equal'], a: 0 },
  { q: 'A triangle has angles 60 degrees, 60 degrees and 60 degrees. What can you conclude about its sides?', o: ['All sides are equal', 'Exactly two sides are equal', 'No sides are equal', 'It must be right-angled'], a: 0 },
  { q: 'A triangle has two equal angles. What can you conclude about its sides?', o: ['All three sides are equal', 'The sides opposite those angles are equal', 'The longest side is opposite the smallest angle', 'It cannot be a triangle'], a: 1 },
  { q: 'In a triangle, the largest angle is opposite:', o: ['The shortest side', 'The longest side', 'An equal side', 'The perimeter'], a: 1 },
  { q: 'In a triangle, the shortest side is opposite:', o: ['The largest angle', 'The right angle only', 'The smallest angle', 'An angle of 90 degrees'], a: 2 },
  { q: 'A triangle has sides 9 cm, 12 cm and 15 cm. What is its perimeter?', o: ['27 cm', '30 cm', '36 cm', '40 cm'], a: 2 },
  { q: 'A triangle has sides 10 cm, 10 cm and 12 cm. What is its perimeter?', o: ['22 cm', '30 cm', '32 cm', '34 cm'], a: 2 },
  { q: 'A triangle has angles x degrees, x degrees and 40 degrees. Find x.', o: ['60', '70', '80', '100'], a: 1 },
  { q: 'A triangle has angles x degrees, 2x degrees and 3x degrees. Find the largest angle.', o: ['30 degrees', '60 degrees', '90 degrees', '120 degrees'], a: 2 }
];

const LABELS = ['A', 'B', 'C', 'D'];

function toQuestion(item, index, prefix, section) {
  return {
    id: `${prefix}_${index + 1}`,
    type: EXERCISE_TYPES.SAT_MC,
    question: item.q,
    math: null,
    topicId: `${section}-grade9`,
    topicLabel: section === 'geometry' ? 'Geometry' : 'Algebra',
    topicSection: section,
    options: item.o.map((text, optIndex) => ({
      id: `opt_${LABELS[optIndex].toLowerCase()}`,
      label: LABELS[optIndex],
      text,
      correct: optIndex === item.a
    })),
    explanation: `Correct answer: ${LABELS[item.a]}.`
  };
}

// Algebra yoki geometriya testi — 50 ta savol, tayyor varaqdan.
export function buildGrade9TestLesson(section = 'algebra') {
  const isGeometry = section === 'geometry';
  const items = isGeometry ? GRADE9_GEOMETRY : GRADE9_ALGEBRA;
  const questions = items.map((item, index) =>
    toQuestion(item, index, isGeometry ? 'geo9' : 'alg9', isGeometry ? 'geometry' : 'algebra')
  );
  return {
    id: isGeometry ? 'g9-weekly-geometry' : 'g9-weekly-algebra',
    title: isGeometry ? "9th grade. Geometry test" : "9th grade. Algebra test",
    subtitle: "50 questions • only " + (isGeometry ? "geometry" : 'algebra'),
    kind: 'chest',
    isTest: true,
    forgiving: true,
    sessionSize: questions.length,
    xp: 100,
    questions
  };
}
