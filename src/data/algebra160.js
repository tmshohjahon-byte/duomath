import { EXERCISE_TYPES } from '../types.js';

// Algebra160 — the quarter exam bank: 160 questions from 16 algebra topics.
// Every item: t — topic number, q — question, o — options A–D, a — index of the correct option (0 = A).

export const ALGEBRA160_TOPICS = {
  1: "Transformation of algebraic expressions",
  2: "Linear equations with one variable",
  3: "Properties of expressions",
  4: "Monomials",
  5: "Adding and subtracting polynomials",
  6: "Multiplying a polynomial by a monomial",
  7: "Factoring polynomials",
  8: "Multiplying polynomials",
  9: "Square of sum and difference",
  10: "Cube of sum and difference",
  11: "Difference of squares",
  12: "Sum and difference of cubes",
  13: "Simplifying expressions",
  14: "Operations with algebraic expressions",
  15: "Systems of linear equations",
  16: "Linear functions",
};

export const ALGEBRA160 = [
  // 1. Transformation of algebraic expressions
  { t: 1, q: "Simplify: 4a + 7b − 2a + 3b.", o: ["6a + 4b", "2a + 4b", "2a + 10b", "6a + 10b"], a: 2 },
  { t: 1, q: "Simplify: 5m − 3n + 2m + 8n.", o: ["3m + 5n", "7m + 5n", "7m + 11n", "7m − 5n"], a: 1 },
  { t: 1, q: "Transform the expression: 3(2x − 5) + 4x.", o: ["10x + 15", "6x − 15", "10x − 15", "2x − 15"], a: 2 },
  { t: 1, q: "Simplify: 2(a + 3) − 3(a − 1).", o: ["5a + 3", "−a + 9", "a + 9", "−a + 3"], a: 1 },
  { t: 1, q: "Expand the brackets: 4p − 2(3p − 5).", o: ["−2p − 10", "10p − 10", "−2p + 10", "2p + 10"], a: 2 },
  { t: 1, q: "Simplify: 7x + 2(3 − x) − 4.", o: ["5x + 10", "9x − 2", "9x + 2", "5x + 2"], a: 3 },
  { t: 1, q: "Expand the brackets and collect like terms: 3(2y + 1) − 2(y − 4).", o: ["8y + 11", "4y + 11", "4y − 5", "8y − 5"], a: 1 },
  { t: 1, q: "Simplify: 5(a − 2b) + 2(3a + b).", o: ["11a − 12b", "11a + 8b", "8a − 8b", "11a − 8b"], a: 3 },
  { t: 1, q: "Simplify: 2x − [3x − (4 − x)].", o: ["−2x + 4", "2x − 4", "−4x + 4", "−2x − 4"], a: 0 },
  { t: 1, q: "Simplify: 6r − 2(2r + 3) + 5.", o: ["2r + 11", "2r − 1", "2r + 1", "4r − 1"], a: 1 },
  // 2. Linear equations with one variable
  { t: 2, q: "Solve the equation: 3x + 7 = 28.", o: ["x = 5", "x = 11", "x = 9", "x = 7"], a: 3 },
  { t: 2, q: "Solve the equation: 5(x − 2) = 3x + 8.", o: ["x = 7", "x = 6", "x = 12", "x = 9"], a: 3 },
  { t: 2, q: "Solve the equation: 4(2x − 1) = 3x + 16.", o: ["x = 3", "x = 6", "x = 5", "x = 4"], a: 3 },
  { t: 2, q: "Solve the equation: (x − 3)/2 + 4 = 9.", o: ["x = 15", "x = 10", "x = 11", "x = 13"], a: 3 },
  { t: 2, q: "Solve the equation: 7 − 2(x + 1) = −5.", o: ["x = 4", "x = 5", "x = 6", "x = −5"], a: 1 },
  { t: 2, q: "Solve the equation: 3(x + 4) − 2 = 4x + 9.", o: ["x = 2", "x = −1", "x = 1", "x = 7"], a: 2 },
  { t: 2, q: "Solve the equation: 5 − (2x − 3)/4 = 3.", o: ["x = 4", "x = 5", "x = 7", "x = 11/2"], a: 3 },
  { t: 2, q: "Solve the equation: 0.4x + 3 = 7.", o: ["x = 15", "x = 12", "x = 10", "x = 8"], a: 2 },
  { t: 2, q: "Solve the equation: 2(3x − 5) − 4(x + 1) = 12.", o: ["x = 14", "x = 10", "x = 13", "x = 12"], a: 2 },
  { t: 2, q: "Solve the equation: (3/5)x − 2 = 7.", o: ["x = 10", "x = 12", "x = 15", "x = 18"], a: 2 },
  // 3. Properties of expressions
  { t: 3, q: "Which property is used in the equality 7 + (a + 3) = (7 + a) + 3?", o: ["Commutative property of addition", "Identity property of multiplication", "Distributive property of multiplication", "Associative property of addition"], a: 3 },
  { t: 3, q: "Which property does the equality 8(x + y) = 8x + 8y show?", o: ["Commutative property of multiplication", "Associative property of addition", "Distributive property", "Subtraction property"], a: 2 },
  { t: 3, q: "Which property is the equality a + b = b + a?", o: ["Identity property of multiplication", "Commutative property of addition", "Associative property of addition", "Distributive property"], a: 1 },
  { t: 3, q: "Which property is the equality (x · 4) · 5 = x · (4 · 5)?", o: ["Distributive property", "Identity property of addition", "Commutative property of multiplication", "Associative property of multiplication"], a: 3 },
  { t: 3, q: "Which property is the equality 9 · 1 = 9 based on?", o: ["Zero property of multiplication", "Identity property of addition", "Identity property of multiplication", "Distributive property"], a: 2 },
  { t: 3, q: "Which property does the equality t + 0 = t express?", o: ["Commutative property of addition", "Distributive property", "Identity property of multiplication", "Identity property of addition"], a: 3 },
  { t: 3, q: "What operation is done in the equality 3(x + 2) = 3x + 6?", o: ["Identity property of multiplication is used", "Multiplication is distributed over addition", "The terms are swapped", "The terms inside the brackets are subtracted"], a: 1 },
  { t: 3, q: "Which property does the equality ab = ba show?", o: ["Associative property of addition", "Distributive property", "Associative property of multiplication", "Commutative property of multiplication"], a: 3 },
  { t: 3, q: "Which idea does the equality −5 + 5 = 0 show?", o: ["Identity element of multiplication", "The sum of opposite numbers is zero", "Distributive property", "Number grouping"], a: 1 },
  { t: 3, q: "Which property is the equality 2 · (3 · x) = (2 · 3) · x?", o: ["Associative property of subtraction", "Distributive property of multiplication", "Associative property of multiplication", "Commutative property of addition"], a: 2 },
  // 4. Monomials
  { t: 4, q: "What is the degree of the monomial −7x³y²?", o: ["5", "3", "2", "6"], a: 0 },
  { t: 4, q: "Find the product (3a²b)(−4ab³).", o: ["12a³b⁴", "−12a²b³", "−7a³b⁴", "−12a³b⁴"], a: 3 },
  { t: 4, q: "Simplify the expression 5x² · 2x³.", o: ["10x⁵", "10x", "10x⁶", "7x⁵"], a: 0 },
  { t: 4, q: "Calculate (−2m³n)².", o: ["−2m⁶n", "−4m⁶n²", "4m⁶n²", "4m⁹n²"], a: 2 },
  { t: 4, q: "What is the degree of the monomial 8p²q⁴?", o: ["8", "6", "2", "4"], a: 1 },
  { t: 4, q: "Simplify the expression 18x⁵y³ : 6x²y.", o: ["3x³y²", "12x³y²", "3x⁷y⁴", "3x²y³"], a: 0 },
  { t: 4, q: "What is the coefficient of the monomial (2/3)a³b?", o: ["2", "3", "2/3", "1/3"], a: 2 },
  { t: 4, q: "Which monomials are like terms?", o: ["3ab and 3a²b", "−4x²y and 7x²y", "x³y and xy³", "−4x²y and 7xy²"], a: 1 },
  { t: 4, q: "If a = −2 and b = 3, find the value of 3a²b.", o: ["−18", "−36", "18", "36"], a: 3 },
  { t: 4, q: "Find the product (−3x²y)(5xy²).", o: ["15x³y³", "−8x³y³", "−15x²y²", "−15x³y³"], a: 3 },
  // 5. Adding and subtracting polynomials
  { t: 5, q: "Simplify (3x² + 5x − 2) + (2x² − 7x + 6).", o: ["5x² + 12x + 4", "5x² − 2x − 8", "x² − 2x + 4", "5x² − 2x + 4"], a: 3 },
  { t: 5, q: "Simplify (6a² − 3a + 8) − (2a² + 4a − 5).", o: ["4a² − 7a + 13", "4a² − 7a + 3", "8a² − 7a + 13", "4a² + a + 3"], a: 0 },
  { t: 5, q: "Find (7y² + 2y − 9) + (y² − 5y + 4).", o: ["8y² − 3y + 13", "6y² − 3y − 5", "8y² − 3y − 5", "8y² + 7y − 5"], a: 2 },
  { t: 5, q: "Find (5m² − 4m + 1) − (3m² − 6m − 2).", o: ["2m² − 10m − 1", "2m² + 2m + 3", "2m² + 2m − 1", "8m² + 2m + 3"], a: 1 },
  { t: 5, q: "Simplify (2x³ + x² − 4x) + (−x³ + 3x² + 6x).", o: ["x³ + 4x² + 2x", "x³ + 4x² − 10x", "x³ − 2x² + 2x", "3x³ + 4x² + 2x"], a: 0 },
  { t: 5, q: "Simplify (4p² − 3p + 7) − (p² + 2p − 5).", o: ["3p² − p + 2", "3p² − 5p + 12", "5p² − 5p + 12", "3p² − 5p + 2"], a: 1 },
  { t: 5, q: "Find (a² + 2ab + b²) + (3a² − ab − 4b²).", o: ["4a² + ab − 3b²", "4a² + 3ab − 3b²", "4a² + ab + 5b²", "2a² + ab − 3b²"], a: 0 },
  { t: 5, q: "Simplify (8x² − 5x + 3) − (3x² + x + 9).", o: ["11x² − 6x − 6", "5x² − 4x + 12", "5x² − 6x + 12", "5x² − 6x − 6"], a: 3 },
  { t: 5, q: "Find (2t³ − 3t² + t) + (5t³ + t² − 4t).", o: ["3t³ − 2t² − 3t", "7t³ − 2t² + 5t", "7t³ − 2t² − 3t", "7t³ − 4t² + 5t"], a: 2 },
  { t: 5, q: "Simplify (9z² + 4z − 6) − (2z² − 7z + 1).", o: ["7z² − 3z − 5", "7z² + 11z − 7", "7z² + 11z − 5", "11z² + 11z − 7"], a: 1 },
  // 6. Multiplying a polynomial by a monomial
  { t: 6, q: "Expand 3x(2x² − 5x + 4).", o: ["6x³ − 5x² + 4x", "5x³ − 15x² + 12x", "6x³ + 15x² + 12x", "6x³ − 15x² + 12x"], a: 3 },
  { t: 6, q: "Expand −2a(3a² + 4a − 5).", o: ["−6a³ − 8a² − 10a", "−6a³ − 8a² + 10a", "−6a³ + 8a² − 10a", "−6a² − 8a + 10"], a: 1 },
  { t: 6, q: "Expand 5y²(2y³ − y + 6).", o: ["10y⁶ − 5y³ + 30y²", "10y⁵ − 5y + 30y²", "7y⁵ − 5y³ + 30y²", "10y⁵ − 5y³ + 30y²"], a: 3 },
  { t: 6, q: "Expand 4m(3m² − 2m + 7).", o: ["12m³ + 8m² + 28m", "12m³ − 8m + 28", "7m³ − 8m² + 28m", "12m³ − 8m² + 28m"], a: 3 },
  { t: 6, q: "Expand −3p²(2p² − 5p + 1).", o: ["−6p⁴ + 15p³ − 3p²", "−6p⁴ − 15p³ − 3p²", "−6p³ + 15p² − 3p", "−5p⁴ + 15p³ − 3p²"], a: 0 },
  { t: 6, q: "Expand 2ab(3a² − 4ab + b²).", o: ["6a²b − 8ab² + 2b³", "6a³b − 8a²b + 2ab³", "6a³b + 8a²b² + 2ab³", "6a³b − 8a²b² + 2ab³"], a: 3 },
  { t: 6, q: "Expand −5x²y(2x − 3y + 4).", o: ["−10x³y + 15x²y² − 20x²y", "−7x³y + 15x²y² − 20x²y", "−10x²y + 15xy² − 20xy", "−10x³y − 15x²y² − 20x²y"], a: 0 },
  { t: 6, q: "Expand 7r(2r² + r − 3).", o: ["14r³ + 7r² − 21r", "14r³ + 7r − 21", "9r³ + 7r² − 21r", "14r³ − 7r² − 21r"], a: 0 },
  { t: 6, q: "Expand −2x³(4x² − 3x + 8).", o: ["−6x⁵ + 6x⁴ − 16x³", "−8x⁵ − 6x⁴ − 16x³", "−8x⁶ + 6x⁴ − 16x³", "−8x⁵ + 6x⁴ − 16x³"], a: 3 },
  { t: 6, q: "Expand 3mn²(2m² − 5mn + 4n²).", o: ["6m²n² − 15mn³ + 12n⁴", "6m³n³ − 15m²n³ + 12mn⁴", "6m³n² + 15m²n³ + 12mn⁴", "6m³n² − 15m²n³ + 12mn⁴"], a: 3 },
  // 7. Factoring polynomials
  { t: 7, q: "Factorise: 6x² + 9x.", o: ["3x(2x + 3)", "3(2x² + 3x)", "3x(2x − 3)", "x(6x + 9)"], a: 0 },
  { t: 7, q: "Factorise: x² + 7x + 12.", o: ["(x + 3)(x + 4)", "(x − 3)(x − 4)", "(x + 2)(x + 6)", "(x + 1)(x + 12)"], a: 0 },
  { t: 7, q: "Factorise: 4a² − 12a.", o: ["4a(a − 3)", "4(a² − 3)", "2a(2a − 3)", "4a(a + 3)"], a: 0 },
  { t: 7, q: "Factorise: 2x² + 10x + 12.", o: ["2(x + 2)(x + 3)", "(2x + 3)(x + 4)", "2(x + 1)(x + 6)", "2(x − 2)(x − 3)"], a: 0 },
  { t: 7, q: "Factorise: 3y² − 27.", o: ["3(y − 9)(y + 9)", "3(y − 3)(y + 3)", "3(y − 3)²", "(3y − 3)(y + 3)"], a: 1 },
  { t: 7, q: "Factorise: x² − 5x + 6.", o: ["(x − 2)(x − 3)", "(x − 2)(x + 3)", "(x + 2)(x + 3)", "(x − 1)(x − 6)"], a: 0 },
  { t: 7, q: "Factorise: 6m² + 15m + 9.", o: ["3(2m + 3)(m + 1)", "3(2m + 1)(m + 3)", "(6m + 3)(m + 3)", "3(2m − 3)(m − 1)"], a: 0 },
  { t: 7, q: "Factorise: x² + 2x − 15.", o: ["(x + 5)(x − 3)", "(x − 1)(x + 15)", "(x − 5)(x + 3)", "(x + 1)(x − 15)"], a: 0 },
  { t: 7, q: "Factorise: 4p² − 25.", o: ["(2p − 5)²", "(2p + 5)²", "(2p − 5)(2p + 5)", "(4p − 5)(p + 5)"], a: 2 },
  { t: 7, q: "Factorise: 3x² − 12x + 12.", o: ["3(x − 2)²", "3(x − 2)(x + 2)", "3(x + 2)²", "(3x − 6)(x − 2)"], a: 0 },
  // 8. Multiplying polynomials
  { t: 8, q: "Expand the product (x + 3)(x + 5).", o: ["x² + 8x + 15", "x² + 8x − 15", "x² + 15x + 8", "x² + 2x + 15"], a: 0 },
  { t: 8, q: "Expand (2x − 1)(x + 4).", o: ["2x² + 7x − 4", "2x² + 8x − 1", "2x² + 7x + 4", "2x² − 7x − 4"], a: 0 },
  { t: 8, q: "Expand (x − 2)(x − 6).", o: ["x² + 8x + 12", "x² − 8x + 12", "x² − 8x − 12", "x² − 4x + 12"], a: 1 },
  { t: 8, q: "Expand (3a + 2)(a − 5).", o: ["3a² − 13a − 10", "3a² − 15a + 2", "3a² − 13a + 10", "3a² + 13a − 10"], a: 0 },
  { t: 8, q: "Expand (2y + 3)(2y − 3).", o: ["4y² − 9", "4y² − 12y + 9", "4y² + 9", "2y² − 9"], a: 0 },
  { t: 8, q: "Expand (x² + x + 1)(x + 2).", o: ["x³ + 2x² + 3x + 2", "x³ + 3x² + x + 2", "x³ + 3x² + 3x + 2", "x³ + x² + 3x + 2"], a: 2 },
  { t: 8, q: "Expand (x + 1)(x² − 2x + 3).", o: ["x³ − x² + x + 3", "x³ − x² + 5x + 3", "x³ − 2x² + 3x + 1", "x³ + x² + x + 3"], a: 0 },
  { t: 8, q: "Expand (2x + 3)(x² − x + 4).", o: ["2x³ − x² + 5x + 12", "2x³ + 5x² + 4x + 12", "2x³ + x² + 11x + 12", "2x³ + x² + 5x + 12"], a: 3 },
  { t: 8, q: "Expand (a − 2b)(a + 3b).", o: ["a² + ab − 6b²", "a² + ab + 6b²", "a² + 5ab + 6b²", "a² − ab − 6b²"], a: 0 },
  { t: 8, q: "Expand (3m − 2n)(m + 4n).", o: ["3m² + 10mn + 8n²", "3m² + 12mn − 8n²", "3m² + 10mn − 8n²", "3m² − 10mn − 8n²"], a: 2 },
  // 9. Square of sum and difference
  { t: 9, q: "Expand (x + 4)².", o: ["x² − 8x + 16", "x² + 16", "x² + 8x + 16", "x² + 4x + 16"], a: 2 },
  { t: 9, q: "Expand (x − 7)².", o: ["x² − 14x + 49", "x² − 7x + 49", "x² − 49", "x² + 14x + 49"], a: 0 },
  { t: 9, q: "Expand (2x + 3)².", o: ["2x² + 12x + 9", "4x² + 12x + 9", "4x² − 12x + 9", "4x² + 6x + 9"], a: 1 },
  { t: 9, q: "Expand (3a − 2)².", o: ["9a² − 6a + 4", "3a² − 12a + 4", "9a² − 12a + 4", "9a² + 12a + 4"], a: 2 },
  { t: 9, q: "Expand (m + 5n)².", o: ["m² + 5mn + 25n²", "m² + 10mn + 25n²", "m² − 10mn + 25n²", "m² + 25n²"], a: 1 },
  { t: 9, q: "Expand (2p − 3q)².", o: ["2p² − 12pq + 9q²", "4p² − 12pq + 9q²", "4p² − 6pq + 9q²", "4p² + 12pq + 9q²"], a: 1 },
  { t: 9, q: "Expand (4x + y)².", o: ["16x² − 8xy + y²", "16x² + 4xy + y²", "16x² + 8xy + y²", "4x² + 8xy + y²"], a: 2 },
  { t: 9, q: "Expand (a − 6b)².", o: ["a² − 36b²", "a² + 12ab + 36b²", "a² − 6ab + 36b²", "a² − 12ab + 36b²"], a: 3 },
  { t: 9, q: "Expand (5r + 2s)².", o: ["25r² + 20rs + 4s²", "25r² − 20rs + 4s²", "5r² + 20rs + 4s²", "25r² + 10rs + 4s²"], a: 0 },
  { t: 9, q: "Expand (3u − 4v)².", o: ["9u² − 12uv + 16v²", "9u² + 24uv + 16v²", "9u² − 24uv + 16v²", "3u² − 24uv + 16v²"], a: 2 },
  // 10. Cube of sum and difference
  { t: 10, q: "Expand (x + 2)³.", o: ["x³ + 4x² + 8x + 8", "x³ + 6x² + 8x + 8", "x³ + 6x² + 12x + 8", "x³ − 6x² + 12x − 8"], a: 2 },
  { t: 10, q: "Expand (x − 3)³.", o: ["x³ − 9x² + 9x − 27", "x³ − 9x² + 27x − 27", "x³ − 3x² + 9x − 27", "x³ + 9x² + 27x + 27"], a: 1 },
  { t: 10, q: "Expand (2x + 1)³.", o: ["8x³ − 12x² + 6x − 1", "8x³ + 6x² + 6x + 1", "8x³ + 12x² + 6x + 1", "8x³ + 12x² + 1"], a: 2 },
  { t: 10, q: "Expand (a − 2b)³.", o: ["a³ − 6a²b + 8ab² − 8b³", "a³ − 6a²b + 12ab² − 8b³", "a³ + 6a²b + 12ab² + 8b³", "a³ − 2a²b + 4ab² − 8b³"], a: 1 },
  { t: 10, q: "Expand (3m + n)³.", o: ["27m³ − 27m²n + 9mn² − n³", "9m³ + 27m²n + 9mn² + n³", "27m³ + 9m²n + 9mn² + n³", "27m³ + 27m²n + 9mn² + n³"], a: 3 },
  { t: 10, q: "Expand (2p − 3q)³.", o: ["8p³ − 36p²q + 27pq² − 27q³", "8p³ − 12p²q + 18pq² − 27q³", "8p³ + 36p²q + 54pq² + 27q³", "8p³ − 36p²q + 54pq² − 27q³"], a: 3 },
  { t: 10, q: "Expand (y + 4)³.", o: ["y³ + 4y² + 16y + 64", "y³ + 12y² + 16y + 64", "y³ − 12y² + 48y − 64", "y³ + 12y² + 48y + 64"], a: 3 },
  { t: 10, q: "Expand (r − 5)³.", o: ["r³ + 15r² + 75r + 125", "r³ − 15r² + 75r − 125", "r³ − 5r² + 25r − 125", "r³ − 15r² + 25r − 125"], a: 1 },
  { t: 10, q: "Expand (2a + 3b)³.", o: ["8a³ − 36a²b + 54ab² − 27b³", "8a³ + 36a²b + 27ab² + 27b³", "8a³ + 36a²b + 54ab² + 27b³", "8a³ + 18a²b + 27ab² + 27b³"], a: 2 },
  { t: 10, q: "Expand (x − 2y)³.", o: ["x³ + 6x²y + 12xy² + 8y³", "x³ − 6x²y + 12xy² − 8y³", "x³ − 2x²y + 4xy² − 8y³", "x³ − 6x²y + 8xy² − 8y³"], a: 1 },
  // 11. Difference of squares
  { t: 11, q: "Factorise: x² − 49.", o: ["(x + 7)²", "(x − 7)(x + 7)", "(x − 7)²", "(x − 49)(x + 1)"], a: 1 },
  { t: 11, q: "Factorise: 9a² − 16b².", o: ["(3a − 4b)²", "(3a + 4b)²", "(9a − 4b)(a + 4b)", "(3a − 4b)(3a + 4b)"], a: 3 },
  { t: 11, q: "Factorise: 25m² − n².", o: ["(5m − n)(5m + n)", "(5m + n)²", "(25m − n)(m + n)", "(5m − n)²"], a: 0 },
  { t: 11, q: "Factorise: 4x² − 81.", o: ["(2x − 9)(2x + 9)", "(2x − 9)²", "(4x − 9)(x + 9)", "(2x + 9)²"], a: 0 },
  { t: 11, q: "Factorise: 49p² − 64q².", o: ["(49p − 8q)(p + 8q)", "(7p − 8q)²", "(7p − 8q)(7p + 8q)", "(7p + 8q)²"], a: 2 },
  { t: 11, q: "Factorise: 100r² − 9s².", o: ["(10r − 3s)²", "(10r + 3s)²", "(10r − 3s)(10r + 3s)", "(10r − 9s)(10r + s)"], a: 2 },
  { t: 11, q: "Factorise: 36a² − 121b².", o: ["(6a − 11b)²", "(36a − 11b)(a + 11b)", "(6a − 11b)(6a + 11b)", "(6a + 11b)²"], a: 2 },
  { t: 11, q: "Factorise: 81x² − 100y².", o: ["(9x − 10y)²", "(81x − 10y)(x + 10y)", "(9x + 10y)²", "(9x − 10y)(9x + 10y)"], a: 3 },
  { t: 11, q: "Factorise: 16u² − 25v².", o: ["(4u − 5v)(4u + 5v)", "(16u − 5v)(u + 5v)", "(4u − 5v)²", "(4u + 5v)²"], a: 0 },
  { t: 11, q: "Factorise: 121c² − 4d².", o: ["(121c − 2d)(c + 2d)", "(11c − 2d)(11c + 2d)", "(11c − 2d)²", "(11c + 2d)²"], a: 1 },
  // 12. Sum and difference of cubes
  { t: 12, q: "Factorise: x³ + 27.", o: ["(x + 3)(x² − 9)", "(x + 3)(x² + 3x + 9)", "(x + 3)(x² − 3x + 9)", "(x − 3)(x² + 3x + 9)"], a: 2 },
  { t: 12, q: "Factorise: 8a³ − b³.", o: ["(2a − b)(4a² + 2ab + b²)", "(2a − b)(4a² + b²)", "(2a + b)(4a² − 2ab + b²)", "(2a − b)(4a² − 2ab + b²)"], a: 0 },
  { t: 12, q: "Factorise: 27m³ + 8n³.", o: ["(3m + 2n)(9m² − 6mn + 4n²)", "(3m − 2n)(9m² + 6mn + 4n²)", "(3m + 2n)(9m² − 4n²)", "(3m + 2n)(9m² + 6mn + 4n²)"], a: 0 },
  { t: 12, q: "Factorise: y³ − 125.", o: ["(y − 5)(y² + 5y + 25)", "(y − 5)(y² + 25)", "(y − 5)(y² − 5y + 25)", "(y + 5)(y² − 5y + 25)"], a: 0 },
  { t: 12, q: "Factorise: 64p³ − q³.", o: ["(4p − q)(16p² − 4pq + q²)", "(4p − q)(16p² + q²)", "(4p − q)(16p² + 4pq + q²)", "(4p + q)(16p² − 4pq + q²)"], a: 2 },
  { t: 12, q: "Factorise: a³ + 8b³.", o: ["(a − 2b)(a² + 2ab + 4b²)", "(a + 2b)(a² − 2ab + 4b²)", "(a + 2b)(a² − 4b²)", "(a + 2b)(a² + 2ab + 4b²)"], a: 1 },
  { t: 12, q: "Factorise: x³ − 1.", o: ["(x + 1)(x² − x + 1)", "(x − 1)(x² + 1)", "(x − 1)(x² − x + 1)", "(x − 1)(x² + x + 1)"], a: 3 },
  { t: 12, q: "Factorise: 8x³ + 27y³.", o: ["(2x − 3y)(4x² + 6xy + 9y²)", "(2x + 3y)(4x² − 9y²)", "(2x + 3y)(4x² + 6xy + 9y²)", "(2x + 3y)(4x² − 6xy + 9y²)"], a: 3 },
  { t: 12, q: "Factorise: 125a³ − 8b³.", o: ["(5a + 2b)(25a² − 10ab + 4b²)", "(5a − 2b)(25a² − 10ab + 4b²)", "(5a − 2b)(25a² + 4b²)", "(5a − 2b)(25a² + 10ab + 4b²)"], a: 3 },
  { t: 12, q: "Factorise: x³ + 64.", o: ["(x + 4)(x² − 16)", "(x + 4)(x² − 4x + 16)", "(x + 4)(x² + 4x + 16)", "(x − 4)(x² + 4x + 16)"], a: 1 },
  // 13. Simplifying expressions
  { t: 13, q: "Simplify: 4x − (2x − 7) + 3.", o: ["6x − 4", "6x + 10", "2x − 4", "2x + 10"], a: 3 },
  { t: 13, q: "Simplify: 5a − [2a − (3 − a)].", o: ["2a − 3", "4a + 3", "2a + 3", "8a − 3"], a: 2 },
  { t: 13, q: "Simplify: 3(2x − 1) − (x + 4).", o: ["6x − 5", "5x + 1", "7x − 7", "5x − 7"], a: 3 },
  { t: 13, q: "Simplify: 2[3y − (y − 5)].", o: ["8y + 10", "4y − 10", "2y + 10", "4y + 10"], a: 3 },
  { t: 13, q: "Simplify: 7m − 2[3m − (m + 4)].", o: ["11m − 8", "3m − 8", "5m + 8", "3m + 8"], a: 3 },
  { t: 13, q: "Simplify: 4(2p + 1) − 3(p − 2).", o: ["11p + 10", "5p − 2", "5p + 4", "5p + 10"], a: 3 },
  { t: 13, q: "Simplify: 6 − {2x − [3 − (x + 1)]}.", o: ["4 − 3x", "2x + 8", "8 − x", "8 − 3x"], a: 3 },
  { t: 13, q: "Simplify: 2(a − 3b) − 3(2a + b).", o: ["−4a − 9b", "−4a − 3b", "−4a + 9b", "8a − 9b"], a: 0 },
  { t: 13, q: "Simplify: 5x − 2[3 − (2x − 1)].", o: ["9x − 4", "9x − 8", "9x + 8", "x − 8"], a: 1 },
  { t: 13, q: "Simplify: 3[2r − (r − 4)] − 2r.", o: ["r − 12", "r + 12", "5r + 12", "3r + 12"], a: 1 },
  // 14. Operations with algebraic expressions
  { t: 14, q: "If x = 2 and y = −1, find the value of the expression 3x² − 2y.", o: ["10", "12", "16", "14"], a: 3 },
  { t: 14, q: "If a = 3 and b = 2, what is the value of the expression (a² − b²)/(a − b)?", o: ["1", "13", "9", "5"], a: 3 },
  { t: 14, q: "If x = 3, find the value of (x + 2)/(x − 1).", o: ["3/2", "2", "5", "5/2"], a: 3 },
  { t: 14, q: "P = 2x + y and Q = x − 3y. Find P + Q.", o: ["3x + 4y", "3x − 2y", "x − 2y", "2x − 2y"], a: 1 },
  { t: 14, q: "A = 3a − 2b and B = a + 4b. Find A − B.", o: ["4a + 2b", "4a − 6b", "2a + 2b", "2a − 6b"], a: 3 },
  { t: 14, q: "If m = −2 and n = 3, calculate 2m² + 3mn − n².", o: ["−19", "17", "−5", "11"], a: 0 },
  { t: 14, q: "If x = 4, what is the value of the expression (x² − 16)/(x − 4)?", o: ["Undefined", "0", "4", "8"], a: 0 },
  { t: 14, q: "If a = 2, find the value of (a + 1)² − (a² + 1).", o: ["6", "8", "4", "2"], a: 2 },
  { t: 14, q: "If x = −1 and y = 2, find the value of 2x³ − xy + y².", o: ["4", "0", "6", "2"], a: 0 },
  { t: 14, q: "P = x² − 3x + 1 and Q = 2x² + x − 4. Find P + Q.", o: ["3x² − 2x − 3", "3x² + 4x − 3", "x² − 2x − 3", "3x² − 2x + 5"], a: 0 },
  // 15. Systems of linear equations
  { t: 15, q: "Solve the system: x + y = 7; x − y = 1.", o: ["x = 5, y = 2", "x = 3, y = 4", "x = 4, y = 3", "x = 2, y = 5"], a: 2 },
  { t: 15, q: "Solve the system: 2x + y = 11; x + 2y = 10.", o: ["x = 2, y = 7", "x = 5, y = 1", "x = 3, y = 4", "x = 4, y = 3"], a: 3 },
  { t: 15, q: "Solve the system: x + 2y = 8; 3x − y = 3.", o: ["x = 3, y = 2", "x = 4, y = 2", "x = 1, y = 4", "x = 2, y = 3"], a: 3 },
  { t: 15, q: "Solve the system: 3x + y = 11; x − y = 1.", o: ["x = 2, y = 3", "x = 3, y = 2", "x = 4, y = 1", "x = 1, y = 4"], a: 1 },
  { t: 15, q: "Solve the system: 2x − y = 1; x + y = 8.", o: ["x = 4, y = 4", "x = 2, y = 6", "x = 5, y = 3", "x = 3, y = 5"], a: 3 },
  { t: 15, q: "Solve the system: 4x + y = 14; x + y = 5.", o: ["x = 1, y = 4", "x = 3, y = 2", "x = 4, y = 1", "x = 2, y = 3"], a: 1 },
  { t: 15, q: "Solve the system: 2x + 3y = 12; x − y = 1.", o: ["x = 4, y = 1", "x = 3, y = 2", "x = 2, y = 3", "x = 1, y = 4"], a: 1 },
  { t: 15, q: "Solve the system: 5x − 2y = −4; x + y = 2.", o: ["x = −1, y = 3", "x = 1, y = 1", "x = 0, y = 2", "x = 2, y = 0"], a: 2 },
  { t: 15, q: "Solve the system: 3x + 2y = 16; x + y = 6.", o: ["x = 5, y = 1", "x = 2, y = 4", "x = 4, y = 2", "x = 3, y = 3"], a: 2 },
  { t: 15, q: "Solve the system: 2x − 3y = −8; x + y = 6.", o: ["x = 3, y = 3", "x = 1, y = 5", "x = 2, y = 4", "x = 4, y = 2"], a: 2 },
  // 16. Linear functions
  { t: 16, q: "If f(x) = 3x − 2, find f(4).", o: ["14", "8", "12", "10"], a: 3 },
  { t: 16, q: "What is the slope of the function y = −2x + 5?", o: ["−2", "2", "5", "−5"], a: 0 },
  { t: 16, q: "What is the y-intercept of the line y = 4x − 7?", o: ["7", "−7", "4", "−4"], a: 1 },
  { t: 16, q: "If f(x) = 2x + 1, find x from the equation f(x) = 9.", o: ["5", "8", "3", "4"], a: 3 },
  { t: 16, q: "Find the slope of the line through the points (0, 3) and (2, 7).", o: ["−2", "2", "4", "7"], a: 1 },
  { t: 16, q: "Choose the function with slope −3 and y-intercept 4.", o: ["y = 3x + 4", "y = −3x − 4", "y = −3x + 4", "y = 4x − 3"], a: 2 },
  { t: 16, q: "If f(x) = −x + 6, find f(−2).", o: ["6", "4", "8", "−8"], a: 2 },
  { t: 16, q: "At what point does the graph of y = 5x + 2 cross the x-axis?", o: ["x = 5/2", "x = −5/2", "x = −2/5", "x = 2/5"], a: 2 },
  { t: 16, q: "Which function is parallel to y = 2x + 1?", o: ["y = −2x + 5", "y = x + 2", "y = 5x + 2", "y = 2x − 5"], a: 3 },
  { t: 16, q: "If f(x) = ax + 3 and f(2) = 11, find a.", o: ["7", "5", "3", "4"], a: 3 },
];

const A160_LABELS = ['A', 'B', 'C', 'D'];

function a160ToQuestion(item, index) {
  return {
    id: `a160_${index + 1}`,
    type: EXERCISE_TYPES.SAT_MC,
    question: item.q,
    math: null,
    topicId: `algebra160-t${item.t}`,
    topicLabel: ALGEBRA160_TOPICS[item.t],
    topicSection: 'algebra',
    options: item.o.map((text, optIndex) => ({
      id: `opt_${A160_LABELS[optIndex].toLowerCase()}`,
      label: A160_LABELS[optIndex],
      text,
      correct: optIndex === item.a
    })),
    explanation: `Correct answer: ${A160_LABELS[item.a]}.`
  };
}

function a160Shuffle(items, seed) {
  let state = (seed >>> 0) || 1;
  const rng = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Number of questions in the algebra quarter exam bank.
export function countAlgebra160Pool() {
  return ALGEBRA160.length;
}

// Algebra quarter exam lesson: 50 random questions from the 160-question bank.
export function buildAlgebra160Lesson(seed = Date.now(), count = 50) {
  const all = ALGEBRA160.map(a160ToQuestion);
  const picked = a160Shuffle(all, seed).slice(0, Math.min(count, all.length));
  return {
    id: 'quarter_test',
    title: 'Quarter test',
    subtitle: `${picked.length} question • Algebra160 (16 topics)`,
    kind: 'chest',
    isTest: true,
    forgiving: true,
    sessionSize: picked.length,
    xp: 100,
    questions: picked
  };
}
