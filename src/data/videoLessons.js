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
    badge: "SAT Math Basics",
    title: 'Linear Equations and Inequalities: SAT Math Foundations',
    titleUz: "Linear equations, inequalities and algebraic variables",
    durationLabel: "Video Tutorial #1",
    youtubeId: 'S_ChsDFgtaw',
    youtubeUrl: 'https://www.youtube.com/watch?v=S_ChsDFgtaw',
    embedUrl: 'https://www.youtube.com/embed/S_ChsDFgtaw?rel=0',
    description:
      "SAT Math / Algebra Basics - solving linear equations, changing the sign of linear inequalities to a negative number, separating algebraic variables and determining the number of solutions (Linear Equations & Inequalities).",
    keyNotes: [
      {
        title: "Linear equation (ax + b = c)",
        tex: '3(2x - 4) = 18 \\implies 6x - 12 = 18 \\implies x = 5',
        note: "First open the parentheses, add the like terms and separate the unknown."
      },
      {
        title: "Negative number rule in inequality",
        tex: '-3x \\le 12 \\implies x \\ge -4',
        note: "When multiplying by a negative number, the inequality sign is reversed!"
      },
      {
        title: "Isolate a variable",
        tex: 'P = 2l + 2w \\implies w = \\frac{P - 2l}{2}',
        note: "Common on the SAT: Represent one letter of the formula in terms of the others."
      },
      {
        title: "Number of solutions (0, 1 or infinite)",
        tex: "ax + b = ax + c \\;(b \\ne c) \\implies \\text{No solution}",
        note: "There is no solution if the coefficients of x are equal on both sides, but the free terms are different."
      }
    ],
    lesson: {
      id: 'vid-linear-1',
      title: "Textbook Test: Linear Equations and Inequalities",
      subtitle: "Video tutorial test",
      kind: 'lesson',
      sessionSize: 7,
      xp: 25,
      gemsEarned: 15,
      questions: [
        mc(
          'vid_lin_q1',
          "Find the value of x from the linear equation:",
          '3(2x - 4) + 5 = 4x + 11',
          'x = 9',
          ['x = 7', 'x = 6', 'x = 11'],
          "We open the bracket: 6x - 12 + 5 = 4x + 11 => 6x - 7 = 4x + 11 => 2x = 18 => x = 9."
        ),
        mc(
          'vid_lin_q2',
          "If 4x - 7 = 13, what is the value of the expression 8x - 3?",
          '4x - 7 = 13 \\implies 8x - 3 = ?',
          '37',
          ['33', '40', '27'],
          "Since 4x = 20, 8x = 2·(4x) = 40. Then 8x - 3 = 40 - 3 = 37."
        ),
        mc(
          'vid_lin_q3',
          "Solve the inequality (note the sign rule!):",
          '-4x + 9 \\le 25',
          'x \\ge -4',
          ['x \\le -4', 'x \\ge 4', 'x \\le -8'],
          "-4x <= 16. Dividing both sides by -4 changes the sign from <= to >=: x >= -4."
        ),
        mc(
          'vid_lin_q4',
          "Solve the linear equation with fractions:",
          '\\frac{2x - 1}{3} = \\frac{x + 5}{2}',
          'x = 17',
          ['x = 13', 'x = 11', 'x = 19'],
          "Cross-product: 2(2x - 1) = 3(x + 5) => 4x - 2 = 3x + 15 => x = 17."
        ),
        mc(
          'vid_lin_q5',
          "Separate the variable b_1 from the trapezoidal surface formula:",
          'A = \\frac{1}{2}(b_1 + b_2)h',
          'b_1 = \\frac{2A}{h} - b_2',
          ['b_1 = \\frac{A}{2h} - b_2', 'b_1 = \\frac{2A - b_2}{h}', 'b_1 = 2Ah - b_2'],
          "First we multiply by 2: 2A = (b_1 + b_2)h. Then we divide by h: 2A/h = b_1 + b_2, so b_1 = 2A/h - b_2."
        ),
        mc(
          'vid_lin_q6',
          "How much should k be for the following equation to have no solution?",
          '5x + 8 = kx + 3',
          'k = 5',
          ['k = 3', 'k = -5', 'k = 0'],
          "In order for there to be no solution, the coefficients in front of x must be equal (k = 5), and the free terms must be different (8 != 3)."
        ),
        mc(
          'vid_lin_q7',
          "If the equation has infinitely many solutions, find the sum of a + b:",
          'a(x + 2) + 3 = 6x + b',
          '21',
          ['15', '18', '9'],
          "ax + (2a + 3) = 6x + b. For an infinitely many solution, a = 6 and b = 2(6) + 3 = 15. So a + b = 6 + 15 = 21."
        ),
        mc(
          'vid_lin_q8',
          "Taxi fares are $4 and charge $2.5 per kilometer. How many km (x) can you walk on a budget of $29?",
          '2.5x + 4 \\le 29',
          'x \\le 10',
          ['x \\le 12', 'x \\le 9', 'x \\ge 10'],
          '2.5x <= 25 => x <= 10 km.'
        ),
        fb(
          'vid_lin_q9',
          "Complete the writing by extracting time (t) from the velocity formula:",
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
    titleUz: "Solve any equation using the Desmos graphing calculator",
    durationLabel: 'Desmos Tutorial #1',
    youtubeId: 'TFmt1VwZte8',
    youtubeUrl: 'https://www.youtube.com/watch?v=TFmt1VwZte8',
    embedUrl: 'https://www.youtube.com/embed/TFmt1VwZte8?rel=0',
    desmosCalculatorUrl: 'https://www.desmos.com/testing/cb-digital-sat/graphing',
    description:
      "The Digital SAT Math exam is about a quick and error-free way to solve any equation (x) using the graphing calculator Desmos.",
    keyNotes: [
      {
        title: "1-Golden rule: Two-line intersection method",
        tex: 'f(x) = g(x) \\implies \\begin{cases} y = f(x) \\\\ y = g(x) \\end{cases}',
        note: "Write the left side of the equation as y = ... and the right side as y = .... x-coordinate of the point of intersection = answer!"
      },
      {
        title: "2nd Golden Rule: Replace any letter with x",
        tex: '3t + 5 = 17 \\longrightarrow y = 3x + 5, \\; y = 17',
        note: "If the equation contains t, p, k, or n, enter the letter as x so that Desmos does not prompt for a slide bar."
      },
      {
        title: "3-Golden Rule: Even complex equations in a second",
        tex: "\\frac{x + 2}{x - 1} = 4 \\implies x_{\\text{intercept}} = 2",
        note: "Click the intersection point in Desmos without wasting time solving quadratic, root, modular, and fractional equations by hand."
      }
    ],
    lesson: {
      id: 'desmos-1',
      title: "Desmos Test: Solving by Graph Intersection",
      subtitle: "Desmos practice test",
      kind: 'lesson',
      sessionSize: 7,
      xp: 25,
      gemsEarned: 15,
      questions: [
        mc(
          'desmos_q1',
          "Which two equations must be entered to solve the equation 5x - 3 = 2x + 9 through the intersection point in Desmos?",
          '5x - 3 = 2x + 9',
          'y = 5x - 3 \\text{ va } y = 2x + 9',
          ['y = 5x - 3 \\text{ va } x = 2y + 9', 'y = 7x + 6 \\text{ va } y = 0', 'x = 5 - 3 \\text{ va } x = 2 + 9'],
          "Draw y = 5x - 3 for the left side, y = 2x + 9 for the right side; the x value at the intersection is the answer."
        ),
        mc(
          'desmos_q2',
          "In Desmos, the graphs of y = 3x - 4 and y = x + 6 intersect at the point (5, 11). What is the solution of the equation 3x - 4 = x + 6?",
          "\\text{Intersection point: } (5,\\; 11)",
          'x = 5',
          ['x = 11', 'x = 16', 'x = 6'],
          "At the point of intersection (x, y) = (5, 11), the first number (x = 5) is the solution of the equation, and the second number (y = 11) is the value of both sides!"
        ),
        mc(
          'desmos_q3',
          "The SAT test gives the equation 2(4p - 1) = 3p + 8. What do you enter to make Desmos draw the graph without error?",
          '2(4p - 1) = 3p + 8',
          'y = 2(4x - 1) \\text{ va } y = 3x + 8',
          ['y = 2(4p - 1) \\text{ va } p = 8', 'p = 2(4x - 1)', 'y = 8p - 2'],
          "Desmos understands x as the key variable for graphing; x should be written instead of p."
        ),
        mc(
          'desmos_q4',
          "When drawing y = x^2 - 4x and y = 5 in Desmos for the equation x^2 - 4x = 5, the intersection points (-1, 5) and (5, 5) were obtained. What is the positive solution of the equation (x > 0)?",
          'x^2 - 4x = 5, \\quad x > 0',
          '5',
          ['-1', '0', '4'],
          "The positive x-coordinate from the two intersection points is x = 5."
        ),
        mcPlain(
          'desmos_q5',
          "In Desmos, what does it mean when the graphs of two sides of an equation (for example, y = 3x + 7 and y = 3x - 2) are parallel and do not intersect at all?",
          'y = 3x + 7 \\quad \\text{va} \\quad y = 3x - 2',
          "The equation has no solution (0 solutions)",
          [
            "There are an infinite number of solutions",
            "The solution is x = 0",
            "Desmos miscalculated"
          ],
          "If the graphs do not intersect, there will be no solution in real numbers."
        ),
        mc(
          'desmos_q6',
          "Find the solution of the equation \\frac{12}{x - 1} = 3 by the Desmos intersection method (the intersection of y = \\frac{12}{x-1} and y = 3):",
          '\\frac{12}{x - 1} = 3',
          'x = 5',
          ['x = 3', 'x = 4', 'x = 1'],
          "12 / (x - 1) = 3 => x - 1 = 4 => x = 5. The graphs intersect at the point (5, 3)."
        ),
        mcPlain(
          'desmos_q7',
          "In Desmos, y = |2x - 6| and y = 4 graphs intersect at how many points and what is the sum of the solutions of x?",
          '|2x - 6| = 4',
          "At 2 points (x = 1 and x = 5), sum = 6",
          [
            "At 1 point (x = 5), sum = 5",
            "At 2 points (x = -1 and x = 5), sum = 4",
            "Does not intersect (0 solutions)"
          ],
          "2x - 6 = 4 => x = 5 and 2x - 6 = -4 => x = 1. They intersect in two points, 1 + 5 = 6."
        ),
        mcPlain(
          'desmos_q8',
          "For the equation \\sqrt{x + 7} = x - 5, if y = \\sqrt{x+7} and y = x - 5 are plotted in Desmos, how many points of intersection will be visible (will extraneous roots be automatically removed)?",
          '\\sqrt{x + 7} = x - 5',
          "Yes, only 1 point of intersection (x = 9)",
          [
            "2 points of intersection (x = 2 and x = 9)",
            "There is no intersection point",
            "3 intersection points"
          ],
          "Desmos avoids the squaring error (x = 2 extraneous roots) — the actual graph only intersects at (9, 4)!"
        ),
        fb(
          'desmos_q9',
          "If the graphs of y = f(x) and y = g(x) intersect at the point (a, b), the solution of the equation f(x) = g(x):",
          'x = ',
          'a',
          '',
          ['a', 'b', 'a + b', '0'],
          "The first coordinate of the point of intersection (a, b) (x = a) is the solution of the equation!"
        )
      ]
    }
  }
];

export const ALL_VIDEO_QUIZ_UNITS = [
  {
    id: 'video_darslik',
    title: "Video Tutorials",
    lessons: VIDEO_DARSLIK_ITEMS.map(item => item.lesson)
  },
  {
    id: 'video_desmos',
    title: 'Desmos Tutorials',
    lessons: DESMOS_TUTORIAL_ITEMS.map(item => item.lesson)
  }
];
