// =========================================================================
// SITE DATA — Mrs. Nield's Math Classes
// This is the ONLY file that needs to change for day-to-day updates:
// progress status, bellringers, board work photos, videos, practice.
// index.html reads everything from SITE_DATA below.
// =========================================================================

const SITE_DATA = {

  // ---- Top-level course toggle ----
  courses: [
    { id: "honors", label: "Honors Precalculus", ready: true },
    { id: "precalc", label: "Precalculus", ready: false },
    { id: "apcalc", label: "AP Calculus AB", ready: false }
  ],

  honors: {
    // Short-lived notice at the top of the Honors page (see apcalc.announcement).
    announcement: {
      text: "Band students: if you are out for State (Tuesday 11/3 through Thursday 11/5), complete the Function of the Day for each day you miss. They are on the Bellringers tab.",
      showUntil: "2026-11-06"
    },

    units: [
      {
        id: "unit1",
        name: "Unit 1: Parent Functions",
        objectives: [
          {
            id: "1-1", target: "Identify parent functions", teks: "P.2.F",
            status: "covered", dates: "Aug 26",
            basic: "Identify the parent function family (match equation to graph) for the Algebra II functions: exponential, logarithmic, rational, polynomial, and power.",
            intermediate: "Identify and sketch, from its equation, every parent function required in Precalculus, including trigonometric, inverse trigonometric, and piecewise-defined functions (including step functions).",
            advanced: ""
          },
          {
            id: "1-2", target: "Determine and analyze key features", teks: "P.2.I",
            status: "covered", dates: "Sep 2–3",
            basic: "Identify at least 5 of the 7 key features (domain, range, symmetry, relative maximum, relative minimum, zeros, asymptotes) from a graph.",
            intermediate: "Identify all 7 key features from a graph, table, or equation for exponential, logarithmic, rational, polynomial, power, trigonometric, inverse trigonometric, and piecewise-defined functions.",
            advanced: "Identify all 7 key features and express domain, range, and other features using proper interval, set, and inequality notation; justify zeros and asymptotes algebraically from the equation."
          },
          {
            id: "1-3", target: "Identify increasing / decreasing intervals", teks: "P.2.I",
            status: "covered", dates: "Sep 2–3",
            basic: "Given a graph, state where the function is increasing or decreasing using informal, verbal language (e.g., \"goes up,\" \"goes down\").",
            intermediate: "Given a graph or equation, determine and state the intervals where the function is increasing or decreasing.",
            advanced: "State increasing/decreasing intervals using proper interval notation (e.g., (–1, 3]) and set notation (e.g., {x | x ∈ ℜ, –1 < x ≤ 3}) directly from the equation, without graphing technology."
          },
          {
            id: "1-4", target: "Describe end behavior", teks: "P.2.J",
            status: "covered", dates: "Sep 2–3",
            basic: "Using a table or graph, describe the end behavior of a function in words (e.g., \"as x gets larger, y gets larger\").",
            intermediate: "Describe the end behavior of exponential, logarithmic, rational, polynomial, and power functions from a graph or table using infinity notation (x → ∞, f(x) → ∞).",
            advanced: ""
          },
          {
            id: "1-5", target: "Classify even and odd functions", teks: "P.2.D",
            status: "covered", dates: "Aug 27–28",
            basic: "Visually identify the symmetry of a graph (y-axis, origin, or neither).",
            intermediate: "Classify a function as even, odd, or neither from its graph, and explain the classification using the definitions f(–x) = f(x) (even) or f(–x) = –f(x) (odd).",
            advanced: "Algebraically test f(–x) to prove whether a function given in equation form is even, odd, or neither, and connect the algebraic result to the graph's symmetry."
          },
          {
            id: "1-6", target: "Analyze discontinuities", teks: "P.2.L, P.2.M",
            status: "covered", dates: "Sep 2–3",
            basic: "Determine whether a graph is continuous or discontinuous and identify the x-value(s) where a discontinuity occurs.",
            intermediate: "Classify each discontinuity as removable (hole), jump, or infinite (vertical asymptote) from a graph or table.",
            advanced: "Describe the left-sided and right-sided behavior of a function around a discontinuity using proper notation (x → c⁻, x → c⁺) and determine the type of discontinuity algebraically from a rational or piecewise equation."
          },
          {
            id: "1-7", target: "Graph function transformations", teks: "P.2.G",
            status: "covered", dates: "Sep 11",
            basic: "Identify 2 of the 4 transformation parameters (a, b, c, or d) applied to a parent function — af(x), f(x) + d, f(x – c), f(bx) — from its equation or graph.",
            intermediate: "Identify all 4 transformation parameters and describe their effect on the graph (vertical/horizontal stretch, compression, reflection, or shift).",
            advanced: "Identify all 4 transformation parameters using proper function notation and graph combined transformations of a parent function without technology."
          }
        ]
      },
      {
        id: "unit2",
        name: "Unit 2: Composition of Functions",
        objectives: [
          {
            id: "2-1", target: "Compose functions to model and solve problems", teks: "P.2.A",
            status: "covered", dates: "Sep 28–30",
            basic: "Given two functions, substitute one into the other using proper composition notation: g(f(x)) or (g ∘ f)(x).",
            intermediate: "Represent the composition of two functions numerically, tabularly, graphically, and algebraically.",
            advanced: "Solve composition of functions and check for extraneous solutions."
          },
          {
            id: "2-2", target: "Determine whether function composition is commutative", teks: "P.2.B",
            status: "covered", dates: "Oct 1",
            basic: "Show that g(f(x)) ≠ f(g(x)) for a given pair of functions to demonstrate composition is not commutative.",
            intermediate: "",
            advanced: ""
          },
          {
            id: "2-3", target: "Determine and represent inverse functions", teks: "P.2.E",
            status: "covered", dates: "Sep 30, Oct 8, Oct 20–22",
            basic: "Determine the inverse of a linear function. For f(x) = ½x + 3, the inverse is f⁻¹(x) = 2x – 6.",
            intermediate: "Determine inverse functions for given trigonometric or exponential functions.",
            advanced: "Solve for an inverse function using proper notation and check for extraneous solutions."
          },
          {
            id: "2-4", target: "Decompose functions into component functions", teks: "P.2.C",
            status: "covered", dates: "Oct 5",
            basic: "Given a composite function, identify two functions f(x) and g(x) whose composition creates it (e.g., decompose h(x) = (x + 3)² into f(x) = x² and g(x) = x + 3).",
            intermediate: "Decompose a function in more than one valid way, including recognizing it as a sequence of transformations of a parent function, not just a sequence of arithmetic operations.",
            advanced: "Decompose a function algebraically and verify the decomposition by composing the pieces back together to confirm they produce the original function."
          }
        ]
      },
      {
        id: "unit3",
        name: "Unit 3: Polynomials and Factoring",
        objectives: [
          {
            id: "3-1", target: "Factor out the greatest common factor", teks: "P.5.J",
            status: "covered", dates: "Oct 27",
            basic: "Factor out the greatest common factor (GCF) from a polynomial, e.g. 12x + 6 = ___( ___ ).",
            intermediate: "",
            advanced: ""
          },
          {
            id: "3-2", target: "Factor quadratic expressions", teks: "P.5.J",
            status: "covered", dates: "Oct 29",
            basic: "Factor a quadratic with a leading coefficient of 1.",
            intermediate: "Factor a quadratic with a leading coefficient greater than 1.",
            advanced: ""
          },
          {
            id: "3-3", target: "Complete the square and derive the quadratic formula", teks: "P.5.J",
            status: "covered", dates: "Nov 2, 11–12, 16",
            basic: "Understand and apply the process of completing the square for simple quadratics, rewriting a quadratic equation in the form (x – p)² = q that has the same solutions.",
            intermediate: "Complete the square when the leading coefficient is greater than 1 and solve the resulting equation.",
            advanced: "Derive the quadratic formula by completing the square on the general quadratic equation."
          },
          {
            id: "3-4", target: "Understand the Fundamental Theorem of Algebra and write a polynomial from its roots", teks: "P.5.J, P.2.I",
            status: "covered", dates: "Oct 26",
            basic: "Identify the relationship between the roots and the factors of a polynomial. Recognize the structure of a polynomial based on its real and complex roots.",
            intermediate: "Construct a polynomial function in standard form from its real and complex roots (the lowest-degree polynomial with real coefficients).",
            advanced: "Analyze and explain the behavior of polynomial functions using the Fundamental Theorem of Algebra and the properties of roots."
          },
          {
            id: "3-5", target: "Factor a difference of squares", teks: "P.5.J",
            status: "covered", dates: "Oct 28",
            basic: "Recognize and factor a difference of squares correctly.",
            intermediate: "",
            advanced: ""
          },
          {
            id: "3-6", target: "Factor a sum and difference of cubes", teks: "P.5.J",
            status: "covered", dates: "Oct 28",
            basic: "Recognize a sum or difference of cubes.",
            intermediate: "Recognize and factor a sum or difference of cubes correctly.",
            advanced: ""
          }
        ]
      },
      {
        id: "unit4",
        name: "Unit 4: Rational Functions",
        objectives: [
          {
            id: "4-1", target: "Graph rational functions and describe their features", teks: "P.2.F, P.2.I, P.2.K",
            status: "not-started", dates: "",
            basic: "Understand the structure and components of rational functions and identify key features from equations.",
            intermediate: "Analyze and sketch the graph of a rational function using features such as asymptotes and end behavior.",
            advanced: "Graph and interpret more complex rational functions with transformations, including using technology and comparing structure."
          },
          {
            id: "4-2", target: "Identify holes", teks: "P.2.L",
            status: "covered", dates: "Nov 18",
            basic: "Given the equation of a rational function (instead of looking at its graph), identify the holes.",
            intermediate: "",
            advanced: ""
          },
          {
            id: "4-3", target: "Identify asymptotes", teks: "P.2.K",
            status: "covered", dates: "Nov 18–19",
            basic: "Given the equation of a rational function (instead of looking at its graph), identify the asymptotes.",
            intermediate: "",
            advanced: ""
          },
          {
            id: "4-4", target: "Identify intercepts", teks: "P.2.I",
            status: "covered", dates: "Nov 19",
            basic: "Given the equation of a rational function (instead of looking at its graph), identify the intercepts.",
            intermediate: "",
            advanced: ""
          },
          {
            id: "4-5", target: "Identify the domain", teks: "P.2.I",
            status: "covered", dates: "Nov 19",
            basic: "Given the equation of a rational function (instead of looking at its graph), identify the domain.",
            intermediate: "",
            advanced: ""
          }
        ]
      },
      {
        id: "unit5",
        name: "Unit 5: Exponential and Logarithmic Functions",
        objectives: [
          {
            id: "5-1", target: "Convert between logarithm bases and prove simple laws of logarithms", teks: "P.5.G",
            status: "covered", dates: "Dec 2",
            basic: "Understand the definition of logarithms and evaluate basic expressions.",
            intermediate: "Apply the change of base formula and use the laws of logarithms for simplification.",
            advanced: "Prove logarithmic identities and apply the log laws to solve more abstract problems."
          },
          {
            id: "5-2", target: "Use the laws of logarithms to simplify, approximate, and solve", teks: "P.5.G, P.5.H",
            status: "covered", dates: "Dec 2–3",
            basic: "Understand the definition of logarithms and evaluate basic logarithmic expressions.",
            intermediate: "Apply the laws of logarithms to simplify expressions and solve equations with a single logarithmic term.",
            advanced: "Solve more complex logarithmic equations, including those that require combining and condensing logarithms and using exponential form."
          },
          {
            id: "5-3", target: "Graph and solve real-world problems modeled by exponential and logarithmic functions", teks: "P.2.N, P.5.H, P.5.I",
            status: "covered", dates: "Dec 3",
            basic: "Recognize, evaluate, and identify characteristics of exponential and logarithmic functions from equations and graphs.",
            intermediate: "Graph and solve basic and applied exponential and logarithmic equations, and identify and interpret real-world contexts.",
            advanced: "Analyze and interpret complex real-world exponential and logarithmic models, paying attention to reasonableness and context."
          }
        ]
      },
      {
        id: "unit6",
        name: "Unit 6: Sequences, Series, and Binomial Expansion",
        objectives: [
          {
            id: "6-1", target: "Represent arithmetic and geometric sequences with recursive formulas", teks: "P.5.B",
            status: "not-started", dates: "",
            basic: "Tell whether a sequence is arithmetic or geometric and find the next terms.",
            intermediate: "Write a recursive formula for an arithmetic or geometric sequence and use it to list terms.",
            advanced: "Write recursive and explicit formulas for a sequence from a real-world situation, and move between the two forms."
          },
          {
            id: "6-2", target: "Find the nth term and nth partial sum of an arithmetic series", teks: "P.5.C",
            status: "not-started", dates: "",
            basic: "Find the nth term of an arithmetic sequence using the formula.",
            intermediate: "Find the nth partial sum of an arithmetic series.",
            advanced: "Solve real-world problems with arithmetic series, including finding n or the first term from given information."
          },
          {
            id: "6-3", target: "Find the nth term, nth partial sum, and infinite sum of a geometric series", teks: "P.5.E",
            status: "not-started", dates: "",
            basic: "Find the nth term of a geometric sequence using the formula.",
            intermediate: "Find the nth partial sum of a geometric series and decide whether an infinite geometric series has a sum.",
            advanced: "Calculate the sum of an infinite geometric series when it exists and solve real-world problems with it."
          },
          {
            id: "6-4", target: "Read and write series in sigma notation", teks: "P.5.A, P.5.D",
            status: "not-started", dates: "",
            basic: "Evaluate a finite sum written in sigma notation by expanding it.",
            intermediate: "Evaluate arithmetic and geometric series written in sigma notation using the series formulas, and write a given series in sigma notation.",
            advanced: "Write a series in sigma notation from a pattern given in words, and evaluate it when a sum exists."
          },
          {
            id: "6-5", target: "Expand binomials with the Binomial Theorem", teks: "P.5.F",
            status: "not-started", dates: "",
            basic: "Use Pascal's Triangle to expand (a + b)ⁿ for small n.",
            intermediate: "Use the Binomial Theorem to expand (a + b)ⁿ for a positive integer n.",
            advanced: "Expand binomials with coefficients, like (2x − 3)⁵, and find a specific term without expanding the whole thing."
          }
        ]
      }
    ],

    // Downloadable rubric file (see files/ folder)
    rubricFile: "files/Unit1_Parent_Functions_Rubric.pdf",

    // ---- Rough year-at-a-glance outline, pulled from the district's TEKS RS
    // pacing guide. One placeholder row per unit for now — each will be broken
    // out into day-by-day lessons (like the Precalc calendar) as the year goes on. ----
    courseCalendar: [
      { id: "cal-unit1", name: "Unit 1: Graphs, Attributes, and Applications of Functions", schedule: [
        { date: "2026-08-14", type: "lesson", label: "Graphs, Attributes, and Applications of Functions — runs through Sep 3" }
      ]},
      { id: "cal-unit2", name: "Unit 2: Composition and Inverses of Functions", schedule: [
        { date: "2026-09-08", type: "homework", label: "Finish worksheet: Increasing/Decreasing, Extrema, Points of Inflection, x- and y-intercepts (homework if not finished in class)" },
        { date: "2026-09-10", type: "lesson", label: "Amplify Activity — \"Turtle Crossing\" (function transformations)" },
        { date: "2026-09-11", type: "lesson", label: "Amplify Activity — \"What's My Transformation?\" (function transformations)" },
        { date: "2026-09-14", type: "review", label: "Unit Review" },
        { date: "2026-09-15", type: "quiz", label: "Quiz — to see where they need work" },
        { date: "2026-09-16", type: "project", label: "Parent Function Picture Project assigned — rough sketch due today" },
        { date: "2026-09-17", type: "project", label: "Working on Parent Function Picture Project" },
        { date: "2026-09-18", type: "project", label: "Working on Parent Function Picture Project" },
        { date: "2026-09-21", type: "project", label: "Working on Parent Function Picture Project" },
        { date: "2026-09-22", type: "project", label: "Working on Parent Function Picture Project" },
        { date: "2026-09-23", type: "project", label: "Parent Function Picture Project — final project due" },
        { date: "2026-10-06", type: "quiz", label: "Quiz — composition, inverses, and decomposing functions" },
        { date: "2026-10-07", type: "lesson", label: "Work day" },
        { date: "2026-10-13", type: "lesson", label: "DeltaMath — 2-3 Determine and represent inverse functions" },
        { date: "2026-10-14", type: "quiz", label: "TSI quiz (TSI practice test)" },
        { date: "2026-10-15", type: "lesson", label: "Finish DeltaMath — Logarithms" },
        { date: "2026-10-16", type: "quiz", label: "Quiz — composition of functions. DeltaMath 2-3 and Logarithms due" },
        { date: "2026-10-20", type: "lesson", label: "Inverse functions (Blue Paper assigned: video comparison)" },
        { date: "2026-10-21", type: "lesson", label: "Inverse functions" },
        { date: "2026-10-22", type: "lesson", label: "Inverse functions — Blue Paper (video comparison) due at the start of class" }
      ]},
      { id: "cal-unit3", name: "Unit 3: Polynomials and Factoring", schedule: [
        { date: "2026-10-19", type: "lesson", label: "DeltaMath work day" },
        { date: "2026-10-26", type: "lesson", label: "Multiplicity paper in class (zeros, linear factors, and multiplicity)" },
        { date: "2026-10-27", type: "lesson", label: "3-1 — Factoring out the greatest common factor" },
        { date: "2026-10-28", type: "lesson", label: "3-5 — Difference of squares, and 3-6 — Sum and difference of cubes" },
        { date: "2026-10-29", type: "lesson", label: "3-2 — Factoring quadratics. Multiplicity paper, page 2, is due" },
        { date: "2026-11-02", type: "lesson", label: "3-4 — The Fundamental Theorem of Algebra: roots and factors" },
        { date: "2026-11-03", type: "lesson", label: "Factoring practice in class (band is out for state: band students complete the Functions of the Day they miss)" },
        { date: "2026-11-04", type: "lesson", label: "Factoring practice in class (band is out for state: band students complete the Functions of the Day they miss)" },
        { date: "2026-11-05", type: "lesson", label: "Factoring practice in class (band is out for state: band students complete the Functions of the Day they miss)" },
        { date: "2026-11-06", type: "lesson", label: "Factoring practice — all of the factoring methods except completing the square" },
        { date: "2026-11-09", type: "lesson", label: "Factoring practice" },
        { date: "2026-11-10", type: "quiz", label: "Factoring quiz" },
        { date: "2026-11-11", type: "lesson", label: "3-3 — Completing the square practice. A DeltaMath on completing the square is assigned; it is due Monday 11/16" },
        { date: "2026-11-12", type: "lesson", label: "3-3 — Completing the square practice. The DeltaMath is due Monday 11/16" },
        { date: "2026-11-16", type: "homework", label: "DeltaMath on completing the square is due" },
        { date: "2026-11-17", type: "quiz", label: "Factoring and completing the square (the same factoring quiz as before, plus completing the square). Extra credit: 10 points for deriving the quadratic formula from the standard form of a quadratic, with all work shown" }
      ]},
      { id: "cal-unit4", name: "Unit 4: Rational Functions", schedule: [
        { date: "2026-11-18", type: "lesson", label: "4-2, 4-3 — Holes and vertical asymptotes from the equation (factor, cancel, see what is left)" },
        { date: "2026-11-19", type: "lesson", label: "4-3, 4-4, 4-5 — Horizontal and slant asymptotes, intercepts, and domain from the equation" },
        { date: "2026-11-20", type: "lesson", label: "4-1 — Put it all together: graph a rational function and describe its features. DeltaMath assigned" },
        { date: "2026-11-30", type: "review", label: "Unit 4 review" },
        { date: "2026-12-01", type: "test", label: "Unit 4 test" }
      ]},
      { id: "cal-unit5", name: "Unit 5: Exponential and Logarithmic Functions", schedule: [
        { date: "2026-12-02", type: "lesson", label: "5-1 — Logarithms as inverses of exponentials, converting between forms, change of base" },
        { date: "2026-12-03", type: "lesson", label: "5-2 — Laws of logarithms: expanding and condensing" },
        { date: "2026-12-07", type: "review", label: "Review — logarithms (all of Unit 5 was covered Dec 2–3)" },
        { date: "2026-12-08", type: "review", label: "Unit 5 review" }
      ]},
      { id: "cal-unit6", name: "Unit 6: Sequences, Series, and Binomial Expansion", schedule: [
        { date: "2026-12-09", type: "lesson", label: "7.1 — Using Sequences and Series to Describe Patterns (6-1: recursive formulas)" },
        { date: "2026-12-10", type: "lesson", label: "7.1 — Using Sequences and Series to Describe Patterns (6-1, continued)" },
        { date: "2026-12-11", type: "lesson", label: "7.2 — Arithmetic Sequences and Series (6-2)" },
        { date: "2026-12-14", type: "lesson", label: "7.3 — Geometric Sequences and Finite Series (6-3)" },
        { date: "2026-12-15", type: "lesson", label: "7.4 — Infinite Geometric Sequences and Series (6-3: infinite sums)" }
      ]},
      { id: "cal-sem1-finals", name: "Semester 1 Review and Finals", schedule: [
        { date: "2026-12-16", type: "review", label: "Semester 1 review (all units) and roller coasters" },
        { date: "2026-12-17", type: "lesson", label: "Roller coasters" },
        { date: "2026-12-18", type: "final", label: "Semester 1 final exam" }
      ]},
      { id: "cal-mm4", name: "Trigonometric Functions (Math Medic Unit 4)", schedule: [
        { date: "2027-01-05", type: "lesson", label: "4.1 — Right Triangle Trig" },
        { date: "2027-01-06", type: "lesson", label: "4.2 — Inverse Trig Ratios" },
        { date: "2027-01-07", type: "lesson", label: "4.3 — Radians and Degrees" },
        { date: "2027-01-08", type: "lesson", label: "4.4 — Unit Circle (Part 1)" },
        { date: "2027-01-11", type: "lesson", label: "4.5 — Unit Circle (Part 2)" },
        { date: "2027-01-12", type: "lesson", label: "4.6 — Other Trig Functions" },
        { date: "2027-01-13", type: "review", label: "4.1–4.6" },
        { date: "2027-01-14", type: "quiz", label: "4.1–4.6" },
        { date: "2027-01-19", type: "lesson", label: "4.7 — Graphing Sine and Cosine" },
        { date: "2027-01-20", type: "lesson", label: "4.8 — Transformations of Sine and Cosine Graphs" },
        { date: "2027-01-21", type: "lesson", label: "4.9 — Graphing Secant and Cosecant" },
        { date: "2027-01-22", type: "lesson", label: "4.10 — Graphing Tangent and Cotangent" },
        { date: "2027-01-25", type: "lesson", label: "4.11 — Inverse Trig Functions" },
        { date: "2027-01-26", type: "lesson", label: "4.12 — Trigonometric Modeling" },
        { date: "2027-01-27", type: "lesson", label: "4.13 — Trigonometric Identities" },
        { date: "2027-01-28", type: "review", label: "Unit 4, day 1" },
        { date: "2027-02-01", type: "review", label: "Unit 4, day 2" },
        { date: "2027-02-02", type: "test", label: "Unit 4 — Day 1" },
        { date: "2027-02-03", type: "test", label: "Unit 4 — Day 2" }
      ]},
      { id: "cal-mm5", name: "Applications of Trigonometry (Math Medic Unit 5)", schedule: [
        { date: "2027-02-04", type: "lesson", label: "5.1 — Law of Sines" },
        { date: "2027-02-05", type: "lesson", label: "5.2 — The Ambiguous Case (SSA)" },
        { date: "2027-02-08", type: "lesson", label: "5.3 — Law of Cosines" },
        { date: "2027-02-09", type: "lesson", label: "5.4 — Area and Applications of the Laws" },
        { date: "2027-02-10", type: "lesson", label: "5.5 — Vectors" },
        { date: "2027-02-11", type: "review", label: "5.1–5.5" },
        { date: "2027-02-16", type: "quiz", label: "5.1–5.5" },
        { date: "2027-02-17", type: "review", label: "Practice AP Exam — day open for review" },
        { date: "2027-02-18", type: "lesson", label: "5.6 — Polar Coordinates" },
        { date: "2027-02-19", type: "lesson", label: "5.7 — Equations in Polar and Cartesian Form" },
        { date: "2027-02-22", type: "lesson", label: "5.8 — Polar Graphs, Part 1" },
        { date: "2027-02-23", type: "lesson", label: "5.9 — Polar Graphs, Part 2" },
        { date: "2027-02-24", type: "review", label: "5.6–5.9" },
        { date: "2027-03-01", type: "lesson", label: "5.10 — Parametric Equations" },
        { date: "2027-02-25", type: "review", label: "Review day (ACT testing on campus)" },
        { date: "2027-03-02", type: "lesson", label: "5.11 — Parametric Equations (With Trig)" },
        { date: "2027-03-03", type: "review", label: "Unit 5" },
        { date: "2027-03-04", type: "test", label: "Unit 5 — Day 1" },
        { date: "2027-03-05", type: "test", label: "Unit 5 — Day 2" }
      ]},
      { id: "cal-mm8", name: "Limits (Math Medic Unit 8)", schedule: [
        { date: "2027-03-08", type: "lesson", label: "8.1 — What is a Limit?" },
        { date: "2027-03-09", type: "lesson", label: "8.2 — Evaluating Limits Graphically" },
        { date: "2027-03-10", type: "lesson", label: "8.3 — Evaluating Limits with Direct Substitution" },
        { date: "2027-03-22", type: "lesson", label: "8.4 — Evaluating Limits Analytically" },
        { date: "2027-03-11", type: "note", label: "Pi Day" },
        { date: "2027-03-23", type: "lesson", label: "8.4, Day 2 — Evaluating Limits Analytically" },
        { date: "2027-03-24", type: "review", label: "8.1–8.4" },
        { date: "2027-03-25", type: "quiz", label: "8.1–8.4" },
        { date: "2027-03-29", type: "lesson", label: "8.5 — Continuity" },
        { date: "2027-03-30", type: "lesson", label: "8.5, Day 2 — Continuity (Part 2)" },
        { date: "2027-03-31", type: "lesson", label: "8.6 — Intermediate Value Theorem" },
        { date: "2027-04-01", type: "lesson", label: "8.6, Day 2 — Intermediate Value Theorem (Part 2)" },
        { date: "2027-04-05", type: "review", label: "8.5–8.6" },
        { date: "2027-04-06", type: "lesson", label: "8.7 — Limits at Infinity" },
        { date: "2027-04-07", type: "review", label: "Unit 8" },
        { date: "2027-04-08", type: "test", label: "Unit 8 — Day 1" },
        { date: "2027-04-12", type: "test", label: "Unit 8 — Day 2" }
      ]},
      { id: "cal-mm9", name: "Derivatives (Math Medic Unit 9)", schedule: [
        { date: "2027-04-13", type: "lesson", label: "Unit 9 intro — Introduction to Derivatives" },
        { date: "2027-04-14", type: "lesson", label: "9.1 — Average versus Instantaneous Rates of Change" },
        { date: "2027-04-15", type: "lesson", label: "9.2 — Calculating Instantaneous Rate of Change" },
        { date: "2027-04-16", type: "lesson", label: "9.2, Day 2 — Calculating Instantaneous Rate of Change" },
        { date: "2027-04-19", type: "lesson", label: "9.3 — The Derivative Function" },
        { date: "2027-04-20", type: "lesson", label: "9.3, Day 2 — The Derivative Function" },
        { date: "2027-04-21", type: "review", label: "9.1–9.3" },
        { date: "2027-04-22", type: "quiz", label: "9.1–9.3" },
        { date: "2027-04-23", type: "lesson", label: "9.4 — Derivative Shortcuts" },
        { date: "2027-04-26", type: "lesson", label: "9.5 — Differentiability" },
        { date: "2027-04-27", type: "lesson", label: "9.6 — Connecting f and f′" },
        { date: "2027-04-28", type: "lesson", label: "9.6, Day 2 — Connecting f and f′" },
        { date: "2027-04-29", type: "review", label: "9.4–9.6" },
        { date: "2027-04-30", type: "quiz", label: "9.4–9.6" },
        { date: "2027-05-03", type: "lesson", label: "9.7 — Derivatives of Sine and Cosine" },
        { date: "2027-05-04", type: "lesson", label: "9.8 — Product Rule" },
        { date: "2027-05-05", type: "lesson", label: "9.9 — Quotient Rule" },
        { date: "2027-05-06", type: "review", label: "9.7–9.9" },
        { date: "2027-05-10", type: "review", label: "Unit 9" },
        { date: "2027-05-11", type: "test", label: "Unit 9 — Day 1" },
        { date: "2027-05-12", type: "test", label: "Unit 9 — Day 2" }
      ]},
      { id: "cal-noschool", name: "No-School Days", schedule: [
        { date: "2026-09-07", type: "no-school", label: "No school" },
        { date: "2026-09-25", type: "no-school", label: "No students" },
        { date: "2026-10-02", type: "no-school", label: "No school" },
        { date: "2026-10-12", type: "no-school", label: "No school" },
        { date: "2026-10-23", type: "no-school", label: "No school" },
        { date: "2026-10-30", type: "no-school", label: "No school" },
        { date: "2026-11-13", type: "no-school", label: "No school" },
        { date: "2026-11-23", type: "no-school", label: "Thanksgiving break (Nov 23–27)" },
        { date: "2026-12-04", type: "no-school", label: "No school" },
        { date: "2026-12-21", type: "no-school", label: "Christmas break begins (Dec 21 – Jan 4)" },
        { date: "2027-01-15", type: "no-school", label: "No school" },
        { date: "2027-01-18", type: "no-school", label: "No school" },
        { date: "2027-01-29", type: "no-school", label: "No students" },
        { date: "2027-02-26", type: "no-school", label: "No students" },
        { date: "2027-02-12", type: "no-school", label: "No students" },
        { date: "2027-02-15", type: "no-school", label: "No students" },
        { date: "2027-03-12", type: "no-school", label: "Spring break begins (Mar 12–19)" },
        { date: "2027-03-15", type: "no-school", label: "Spring break" },
        { date: "2027-03-16", type: "no-school", label: "Spring break" },
        { date: "2027-03-17", type: "no-school", label: "Spring break" },
        { date: "2027-03-18", type: "no-school", label: "Spring break" },
        { date: "2027-03-19", type: "no-school", label: "Spring break" },
        { date: "2027-03-26", type: "no-school", label: "No school" },
        { date: "2027-04-02", type: "no-school", label: "No students (teacher work day)" },
        { date: "2027-04-09", type: "no-school", label: "No school" },
        { date: "2027-05-07", type: "no-school", label: "Bad weather make-up day (only if needed)" },
        { date: "2027-05-14", type: "no-school", label: "Bad weather make-up day (only if needed)" },
        { date: "2027-05-20", type: "note", label: "Last day of school" }
      ]}
    ],

    // ---- Daily log: just tag each class day with the objective you covered.
    // Powers the "What Did I Miss?" tab (combined with that day's bellringer
    // and board work photos below). Add entries in any order. ----
    // { date: "2026-08-13", objective: "1-1" }
    dailyLog: [
      { date: "2026-08-18", objective: "Renaissance Testing (both periods)" },
      { date: "2026-08-19", objective: "Finished Renaissance Testing, then the Tissue Project — drug testing pulled a lot of students today (2nd period)" },
      { date: "2026-08-19", objective: "Finished Renaissance Testing, then graphing practice (4th period)" },
      { date: "2026-08-21", objective: "Domain and Range, Set Notation, and Interval Notation" },
      { date: "2026-08-24", objective: "Domain and Range" },
      { date: "2026-08-25", objective: "Notes over Domain and Range" },
      { date: "2026-08-26", objective: "1-1" },
      { date: "2026-08-26", objective: "Blooket practice game (both periods)" },
      { date: "2026-08-28", objective: "1-5" },
      { date: "2026-08-31", objective: "Review — Parent Functions and Even/Odd Behavior" },
      { date: "2026-09-01", objective: "Parent Functions Graphic Organizer" },
      { date: "2026-09-02", objective: "1-2" },
      { date: "2026-09-02", objective: "1-3" },
      { date: "2026-09-02", objective: "1-4" },
      { date: "2026-09-02", objective: "1-6" },
      { date: "2026-09-03", objective: "Continued 1-2, 1-3, 1-4, and 1-6 — Key Features, Increasing/Decreasing, End Behavior, and Discontinuities" },
      { date: "2026-09-04", objective: "Solving for x- and y-intercepts algebraically" },
      { date: "2026-09-08", objective: "Continued solving for x- and y-intercepts algebraically" },
      { date: "2026-09-08", objective: "Extrema, Points of Inflection, and Increasing/Decreasing — worksheet" },
      { date: "2026-09-09", objective: "Finished the worksheet from 9/8 — Increasing/Decreasing, Extrema, Points of Inflection, and x- and y-intercepts" },
      { date: "2026-09-10", objective: "Function Notation (both periods)" },
      { date: "2026-09-10", objective: "Amplify Activity — \"Turtle Crossing\" (function transformations) (4th period)" },
      { date: "2026-09-11", objective: "1-7" },
      { date: "2026-09-11", objective: "Amplify Activity — \"What's My Transformation?\" (both periods)" },
      { date: "2026-09-14", objective: "Unit Review" },
      { date: "2026-09-15", objective: "Quiz" },
      { date: "2026-09-16", objective: "Started the Parent Function Picture Project" },
      { date: "2026-09-17", objective: "Worked on the Parent Function Picture Project" },
      { date: "2026-09-18", objective: "Worked on the Parent Function Picture Project" },
      { date: "2026-09-21", objective: "Worked on the Parent Function Picture Project" },
      { date: "2026-09-24", objective: "Review of all Parent Functions" },
      { date: "2026-09-28", objective: "2-1" },
      { date: "2026-09-28", objective: "Evaluating Functions" },
      { date: "2026-09-29", objective: "2-1" },
      { date: "2026-09-30", objective: "2-1" },
      { date: "2026-09-30", objective: "2-3" },
      { date: "2026-10-01", objective: "2-2" },
      { date: "2026-10-01", objective: "Blooket — Function Operations and Composition of Functions" },
      { date: "2026-10-05", objective: "2-4" },
      { date: "2026-10-05", objective: "Practice for tomorrow's quiz" },
      { date: "2026-10-06", objective: "Quiz — composition, inverses, and decomposing functions" },
      { date: "2026-10-08", objective: "2-3" },
      { date: "2026-10-09", objective: "Practice with logs and exponents — if you missed, get the paper from the folder to complete and turn in" },
      { date: "2026-10-13", objective: "DeltaMath — 2-3 Determine and represent inverse functions" },
      { date: "2026-10-14", objective: "TSI practice test and DeltaMath" },
      { date: "2026-10-15", objective: "DeltaMath — 2-3 Determine and represent inverse functions and Logarithms" },
      { date: "2026-10-16", objective: "Quiz — composition of functions" },
      { date: "2026-10-16", objective: "DeltaMath due: 2-3 Determine and represent inverse functions and Logarithms" },
      { date: "2026-10-19", objective: "DeltaMath work day" },
      { date: "2026-10-20", objective: "2-3" },
      { date: "2026-10-20", objective: "Blue Paper assigned — video comparison on inverse functions (due Thursday 10/22 at the start of class)" },
      { date: "2026-10-21", objective: "2-3" },
      { date: "2026-10-22", objective: "2-3" },
      { date: "2026-10-22", objective: "Blue Paper — video comparison on inverse functions — due at the start of class" },
      { date: "2026-10-26", objective: "Multiplicity paper — zeros, linear factors, and multiplicity (page 2 is due Thursday 10/29)" },
      { date: "2026-10-27", objective: "3-1" },
      { date: "2026-10-28", objective: "3-5" },
      { date: "2026-10-28", objective: "3-6" },
      { date: "2026-10-29", objective: "3-2" },
      { date: "2026-11-02", objective: "3-3" },
      { date: "2026-11-04", objective: "Practice simplifying radicals" },
      { date: "2026-11-06", objective: "Factoring practice — all of the factoring methods except completing the square" },
      { date: "2026-11-09", objective: "Factoring practice" },
      { date: "2026-11-10", objective: "Factoring quiz" },
      { date: "2026-11-11", objective: "3-3" },
      { date: "2026-11-12", objective: "3-3" },
      { date: "2026-11-18", objective: "4-2" },
      { date: "2026-11-18", objective: "4-3" },
      { date: "2026-11-19", objective: "4-3" },
      { date: "2026-11-19", objective: "4-4" },
      { date: "2026-11-19", objective: "4-5" },
      { date: "2026-12-02", objective: "5-1" },
      { date: "2026-12-02", objective: "5-2" },
      { date: "2026-12-03", objective: "5-2" },
      { date: "2026-12-03", objective: "5-3" },
      { date: "2026-12-07", objective: "Review: logarithms" }
    ],

    // ---- Board work photos. Add entries in any order — the site groups them
    // automatically by day (newest first), then by objective within each day. ----
    // { date: "2026-08-12", objective: "1-1", caption: "Round 1 boards", image: "images/board/filename.jpg" }
    boardWork: [
      { date: "2026-08-14", caption: "Tax Collector — group work expectations (4th period)", image: "images/board/2026-08-14_tax-collector_4th.jpg" },
      { date: "2026-08-17", caption: "Painted Cube — group results (2nd period)", image: "images/board/2026-08-17_painted-cube-counts_2nd.jpg" },
      { date: "2026-08-17", caption: "Painted Cube — diagram (2nd period)", image: "images/board/2026-08-17_painted-cube-diagram_2nd.jpg" },
      { date: "2026-08-17", caption: "Painted Cube — 4x4x4 totals (4th period)", image: "images/board/2026-08-17_painted-cube-64total_4th.jpg" },
      { date: "2026-08-17", caption: "Painted Cube — group work (4th period)", image: "images/board/2026-08-17_painted-cube-portable-board_4th.jpg" },
      { date: "2026-08-17", caption: "Painted Cube — net diagram (4th period)", image: "images/board/2026-08-17_painted-cube-net_4th.jpg" },
      { date: "2026-08-17", caption: "Painted Cube — group work (4th period)", image: "images/board/2026-08-17_painted-cube-madeline-zach_4th.jpg" },
      { date: "2026-08-21", caption: "Domain & Range / Interval Notation — worksheet (2nd period)", image: "images/board/2026-08-21_domain-range-worksheet1_2nd.jpg" },
      { date: "2026-08-21", caption: "Domain & Range / Interval Notation — worksheet (2nd period)", image: "images/board/2026-08-21_domain-range-worksheet2_2nd.jpg" },
      { date: "2026-08-21", caption: "Domain & Range / Interval Notation — group work (2nd period)", image: "images/board/2026-08-21_domain-range-groupwork1_2nd.jpg" },
      { date: "2026-08-21", caption: "Domain & Range / Interval Notation — group work (2nd period)", image: "images/board/2026-08-21_domain-range-groupwork2_2nd.jpg" },
      { date: "2026-08-21", caption: "Domain & Range / Interval Notation — group work (2nd period)", image: "images/board/2026-08-21_domain-range-groupwork3_2nd.jpg" },
      { date: "2026-08-21", caption: "Domain & Range / Interval Notation — group work (4th period)", image: "images/board/2026-08-21_domain-range-groupwork1_4th.jpg" },
      { date: "2026-08-21", caption: "Domain & Range / Interval Notation — group work (4th period)", image: "images/board/2026-08-21_domain-range-groupwork2_4th.jpg" },
      { date: "2026-08-21", caption: "Domain & Range / Interval Notation — group work (4th period)", image: "images/board/2026-08-21_domain-range-groupwork3_4th.jpg" },
      { date: "2026-08-21", caption: "Domain & Range / Interval Notation — group work (4th period)", image: "images/board/2026-08-21_domain-range-groupwork4_4th.jpg" },
      { date: "2026-08-21", caption: "Domain & Range / Interval Notation — group work (4th period)", image: "images/board/2026-08-21_domain-range-groupwork5_4th.jpg" },
      { date: "2026-08-21", caption: "Domain & Range / Interval Notation — group work (4th period)", image: "images/board/2026-08-21_domain-range-groupwork6_4th.jpg" },
      { date: "2026-08-21", caption: "Domain & Range / Interval Notation — group work (4th period)", image: "images/board/2026-08-21_domain-range-groupwork7_4th.jpg" },
      { date: "2026-08-24", caption: "Domain & Range — group work (2nd period)", image: "images/board/2026-08-24_domain-range-groupwork1_2nd.jpg" },
      { date: "2026-08-24", caption: "Domain & Range — group work (4th period)", image: "images/board/2026-08-24_domain-range-groupwork1_4th.jpg" },
      { date: "2026-08-24", caption: "Domain & Range — group work (4th period)", image: "images/board/2026-08-24_domain-range-groupwork2_4th.jpg" },
      { date: "2026-08-24", caption: "Domain & Range — group work (4th period)", image: "images/board/2026-08-24_domain-range-groupwork3_4th.jpg" },
      { date: "2026-08-24", caption: "Domain & Range — group work (2nd period)", image: "images/board/2026-08-24_domain-range-groupwork2_2nd.jpg" },
      { date: "2026-08-25", caption: "Domain & Range — notes (2nd period)", image: "images/board/2026-08-25_domain-range-notes1_2nd.jpg" },
      { date: "2026-08-25", caption: "Domain & Range — notes (2nd period)", image: "images/board/2026-08-25_domain-range-notes2_2nd.jpg" },
      { date: "2026-08-25", caption: "Domain & Range — notes (2nd period)", image: "images/board/2026-08-25_domain-range-notes3_2nd.jpg" },
      { date: "2026-08-25", caption: "Domain & Range — notes (2nd period)", image: "images/board/2026-08-25_domain-range-notes4_2nd.jpg" },
      { date: "2026-08-25", caption: "Domain & Range — notes (4th period)", image: "images/board/2026-08-25_domain-range-notes1_4th.jpg" },
      { date: "2026-08-25", caption: "Domain & Range — notes (4th period)", image: "images/board/2026-08-25_domain-range-notes2_4th.jpg" },
      { date: "2026-08-25", caption: "Domain & Range — notes (4th period)", image: "images/board/2026-08-25_domain-range-notes3_4th.jpg" },
      { date: "2026-08-25", caption: "Domain & Range — notes (4th period)", image: "images/board/2026-08-25_domain-range-notes4_4th.jpg" },
      { date: "2026-08-25", caption: "Domain & Range — notes (4th period)", image: "images/board/2026-08-25_domain-range-notes5_4th.jpg" },
      { date: "2026-08-25", caption: "Domain & Range — notes (4th period)", image: "images/board/2026-08-25_domain-range-notes6_4th.jpg" },
      { date: "2026-08-26", caption: "Parent Functions notes (2nd & 4th period)", image: "images/board/2026-08-26_parent-functions-notes1.jpg" },
      { date: "2026-08-26", caption: "Parent Functions notes (2nd & 4th period)", image: "images/board/2026-08-26_parent-functions-notes2.jpg" },
      { date: "2026-08-26", caption: "Parent Functions notes (2nd & 4th period)", image: "images/board/2026-08-26_parent-functions-notes3.jpg" },
      { date: "2026-08-26", caption: "Parent Functions notes (2nd & 4th period)", image: "images/board/2026-08-26_parent-functions-notes4.jpg" },
      { date: "2026-09-02", caption: "Continuity & End Behavior homework (2nd period)", image: "images/board/2026-09-02_continuity-endbehavior1_2nd.jpg" },
      { date: "2026-09-02", caption: "Continuity & End Behavior homework (2nd period)", image: "images/board/2026-09-02_continuity-endbehavior2_2nd.jpg" },
      { date: "2026-09-02", caption: "Continuity & End Behavior homework (2nd period)", image: "images/board/2026-09-02_continuity-endbehavior3_2nd.jpg" },
      { date: "2026-09-02", caption: "Continuity & End Behavior homework (2nd period)", image: "images/board/2026-09-02_continuity-endbehavior4_2nd.jpg" },
      { date: "2026-09-03", caption: "Continuity & End Behavior notes (2nd period)", image: "images/board/2026-09-03_continuity-endbehavior1_2nd.jpg" },
      { date: "2026-09-03", caption: "Continuity & End Behavior notes (2nd period)", image: "images/board/2026-09-03_continuity-endbehavior2_2nd.jpg" },
      { date: "2026-09-03", caption: "Continuity & End Behavior notes (2nd period)", image: "images/board/2026-09-03_continuity-endbehavior3_2nd.jpg" },
      { date: "2026-09-03", caption: "Continuity & End Behavior notes (2nd period)", image: "images/board/2026-09-03_continuity-endbehavior4_2nd.jpg" },
      { date: "2026-09-03", caption: "Continuity & End Behavior notes (4th period)", image: "images/board/2026-09-03_continuity-endbehavior1_4th.jpg" },
      { date: "2026-09-03", caption: "Continuity & End Behavior notes (4th period)", image: "images/board/2026-09-03_continuity-endbehavior2_4th.jpg" },
      { date: "2026-09-03", caption: "Continuity & End Behavior notes (4th period)", image: "images/board/2026-09-03_continuity-endbehavior3_4th.jpg" },
      { date: "2026-10-20", caption: "Inverse functions — f⁻¹ of (x + 2)² and 2^(x − 3), with domains and \"things to remember\" (2nd period)", image: "images/board/2026-10-20_inverse-functions-1.jpg" },
      { date: "2026-10-20", caption: "Inverse functions — notes on square roots, cube roots, and logs (2nd period)", image: "images/board/2026-10-20_inverse-functions-2.jpg" },
      { date: "2026-10-20", caption: "Inverse functions — exponential and log examples with domains (2nd period)", image: "images/board/2026-10-20_inverse-functions-3.jpg" },
      { date: "2026-10-20", caption: "Inverse functions — Examples 2 and 3 with logarithms (2nd period)", image: "images/board/2026-10-20_inverse-functions-4.jpg" }
    ],

    // ---- Honors Lesson Videos tab (spring): the Math Medic units Honors is
    // doing. The lessons and links come from the shared list in precalc.lessonVideos
    // below, so there is only one list to maintain. Add a unit number here to show
    // it on the Honors tab, or remove one to hide it. Calendar days whose plan
    // starts with a lesson number (like "4.1") get a video link too. ----
    lessonVideoUnits: [4, 5, 7, 8, 9],

    // ---- Downloadable notes/DeltaMath attached to a specific day (separate
    // from the per-objective Practice & Videos tab, for when a whole day's
    // notes packet should show up directly on "What Did I Miss?"). ----
    dayNotes: [
      {
        date: "2026-08-27",
        notes: { label: "Symmetry & Even/Odd Functions — Guided Notes", file: "files/Honors_Symmetry_and_Even_Odd_Functions_Notes.pdf" },
        deltamath: [
          { label: "1-5 Classify Even and Odd Functions", url: "https://www.deltamath.com/app/assignment/33378275" },
          { label: "1-5 Even, Odd, or Neither", url: "https://www.deltamath.com/app/assignment/33566527" }
        ],
        instructions: "Homework: complete the Amplify lesson \"Even and Odd Symmetry\" and the DeltaMath assignment above, then email Mrs. Nield when you're finished with both."
      },
      {
        date: "2026-09-01",
        notes: { label: "Parent Functions Graphic Organizer", file: "files/Honors_Parent_Functions_Graphic_Organizer.pdf" }
      },
      {
        date: "2026-09-14",
        notes: { label: "Unit 1 Study Guide", file: "files/Honors_Unit1_Study_Guide.docx" },
        instructions: "Going over the practice quiz and study guide in class today ahead of tomorrow's quiz."
      },
      {
        date: "2026-09-14",
        notes: { label: "Unit 1 Practice Quiz", file: "files/Honors_Unit1_Practice_Quiz.docx" }
      },
      {
        date: "2026-09-14",
        notes: { label: "Unit 1 Practice Quiz — Answer Key", file: "files/Honors_Unit1_Practice_Quiz_AnswerKey.docx" }
      },
      {
        date: "2026-09-16",
        notes: { label: "Parent Function Picture Project — Rubric", file: "files/Honors_Parent_Function_Project_Rubric.docx" },
        instructions: "Assigned today — final project due Wednesday, Sep 23. Rough sketch due today, end of class."
      },
      {
        date: "2026-09-16",
        notes: { label: "Parent Function Picture Project — Rough Sketch template", file: "files/Honors_Parent_Function_Rough_Sketch.docx" }
      },
      {
        date: "2026-09-16",
        notes: { label: "Function Transformations Reference (a, b, c, d parameters)", file: "images/board/2026-09-21_function-transformations-reference.jpg" }
      },
      {
        date: "2026-09-17",
        notes: { label: "Function Transformations Reference (a, b, c, d parameters)", file: "images/board/2026-09-21_function-transformations-reference.jpg" }
      },
      {
        date: "2026-09-18",
        notes: { label: "Function Transformations Reference (a, b, c, d parameters)", file: "images/board/2026-09-21_function-transformations-reference.jpg" }
      },
      {
        date: "2026-09-21",
        notes: { label: "Function Transformations Reference (a, b, c, d parameters)", file: "images/board/2026-09-21_function-transformations-reference.jpg" }
      },
      {
        date: "2026-09-22",
        notes: { label: "Function Transformations Reference (a, b, c, d parameters)", file: "images/board/2026-09-21_function-transformations-reference.jpg" }
      },
      {
        date: "2026-09-23",
        notes: { label: "Function Transformations Reference (a, b, c, d parameters)", file: "images/board/2026-09-21_function-transformations-reference.jpg" }
      },
      {
        date: "2026-10-13",
        deltamath: [
          { label: "2-3 Determine and represent inverse functions", url: "https://www.deltamath.com/app/assignment/34295541" }
        ]
      },
      {
        date: "2026-10-14",
        deltamath: [
          { label: "Logarithms", url: "https://www.deltamath.com/app/assignment/34365241" }
        ]
      },
      {
        date: "2026-10-15",
        deltamath: [
          { label: "2-3 Determine and represent inverse functions", url: "https://www.deltamath.com/app/assignment/34295541" },
          { label: "Logarithms", url: "https://www.deltamath.com/app/assignment/34365241" }
        ]
      },
      {
        date: "2026-10-16",
        deltamath: [
          { label: "2-3 Determine and represent inverse functions (due today)", url: "https://www.deltamath.com/app/assignment/34295541" },
          { label: "Logarithms (due today)", url: "https://www.deltamath.com/app/assignment/34365241" }
        ]
      },
      {
        date: "2026-10-19",
        deltamath: [
          { label: "Logarithms", url: "https://www.deltamath.com/app/assignment/34365241" }
        ]
      },
      // ---- Inverse functions (2-3) week: the Blue Paper video comparison, due Thu 10/22 at the start of class ----
      {
        date: "2026-10-20",
        notes: { label: "Blue Paper — Video Comparison: Inverse Functions (due Thursday 10/22 at the start of class)", file: "files/Honors_Video_Comparison_Inverse_Functions_Blue_Paper.docx" },
        instructions: "Blue Paper assigned today: find two different videos about inverse functions, then compare and contrast them. It is due at the start of class on Thursday, October 22."
      },
      {
        date: "2026-10-21",
        notes: { label: "Blue Paper — Video Comparison: Inverse Functions (due Thursday 10/22 at the start of class)", file: "files/Honors_Video_Comparison_Inverse_Functions_Blue_Paper.docx" },
        instructions: "Reminder: the Blue Paper is due at the start of class on Thursday, October 22."
      },
      {
        date: "2026-10-22",
        notes: { label: "Blue Paper — Video Comparison: Inverse Functions (due today at the start of class)", file: "files/Honors_Video_Comparison_Inverse_Functions_Blue_Paper.docx" },
        instructions: "The Blue Paper is due at the start of class today."
      },
      // ---- Unit 3 (Polynomials and Factoring): the day's worksheet for absent students, plus that objective's DeltaMath ----
      {
        date: "2026-10-26",
        notes: { label: "Page 2 ANSWERS — Homework 4: Zeros and Multiplicity (due Thursday 10/29)", file: "files/Honors_Multiplicity_Activity.pdf#page=4" },
        instructions: "Page 2 of the Multiplicity paper is due Thursday, October 29. The button above opens the answers for page 2 so you can check your work."
      },
      {
        date: "2026-10-26",
        notes: { label: "Page 1 answers — Homework 4: Zeros and Multiplicity", file: "files/Honors_Multiplicity_Activity.pdf#page=3" }
      },
      {
        date: "2026-10-26",
        notes: { label: "Notes — Zeros, Linear Factors, and Multiplicity (filled in)", file: "files/Honors_Multiplicity_Activity.pdf#page=1" },
        instructions: "Done in class on Monday. This copy is filled in, so you can check your work or catch up if you were absent."
      },
      {
        date: "2026-10-27",
        notes: { label: "Worksheet — 3-1 Greatest Common Factor", file: "files/Honors_Unit3_3-1_Greatest_Common_Factor_Worksheet.pdf" },
        deltamath: [{ label: "3-1 Factor out the greatest common factor", url: "https://www.deltamath.com/app/assignment/34418420" }],
        instructions: "Absent? Print the worksheet and complete it. The Practice & Videos tab (objective 3-1) has a video, vocabulary, and practice problems with answers."
      },
      {
        date: "2026-10-28",
        notes: { label: "Notes — Sum and Difference of Cubes and Factoring by Grouping (completed, with practice and answers)", file: "files/Honors_Notes_Sum_Difference_of_Cubes_and_Factoring_by_Grouping.pdf" },
        instructions: "Missed class? Read these completed notes, then try the Check Your Understanding problems and compare with the answers."
      },
      {
        date: "2026-10-28",
        notes: { label: "Worksheet — 3-5 Difference of Squares", file: "files/Honors_Unit3_3-5_Difference_of_Squares_Worksheet.pdf" },
        deltamath: [{ label: "3-5 Factor a difference of squares", url: "https://www.deltamath.com/app/assignment/34418532" }],
        instructions: "Absent? Print the worksheet and complete it. The Practice & Videos tab (objective 3-5) has vocabulary and practice problems with answers."
      },
      {
        date: "2026-10-28",
        notes: { label: "Worksheet — 3-6 Sum and Difference of Cubes", file: "files/Honors_Unit3_3-6_Sum_and_Difference_of_Cubes_Worksheet.pdf" },
        deltamath: [{ label: "3-6 Factor a sum and difference of cubes", url: "https://www.deltamath.com/app/assignment/34418537" }],
        instructions: "Absent? Print the worksheet and complete it. The Practice & Videos tab (objective 3-6) has vocabulary and practice problems with answers."
      },
      {
        date: "2026-10-29",
        notes: { label: "Notes — Sum and Difference of Cubes and Factoring by Grouping (completed, with practice and answers)", file: "files/Honors_Notes_Sum_Difference_of_Cubes_and_Factoring_by_Grouping.pdf" },
        instructions: "Missed class? Read these completed notes, then try the Check Your Understanding problems and compare with the answers."
      },
      {
        date: "2026-10-29",
        notes: { label: "Worksheet — 3-2 Factoring Quadratics (leading coefficient 1)", file: "files/Honors_Unit3_3-2_Factoring_Quadratics_Leading_Coefficient_1_Worksheet.pdf" }
      },
      {
        date: "2026-10-29",
        notes: { label: "Page 2 ANSWERS — Homework 4: Zeros and Multiplicity (due today)", file: "files/Honors_Multiplicity_Activity.pdf#page=4" },
        instructions: "Page 2 of the Multiplicity paper is due today."
      },
      {
        date: "2026-10-29",
        notes: { label: "Worksheet — 3-2 Factoring Quadratics (leading coefficient greater than 1)", file: "files/Honors_Unit3_3-2_Factoring_Quadratics_Leading_Coefficient_Greater_Than_1_Worksheet.pdf" },
        deltamath: [{ label: "3-2 Factor quadratic expressions", url: "https://www.deltamath.com/app/assignment/34418447" }],
        instructions: "Absent? Print the worksheet and complete it. The Practice & Videos tab (objective 3-2) has videos, vocabulary, and practice problems with answers."
      },
      {
        date: "2026-11-11",
        notes: { label: "Worksheet — 3-3 Completing the Square", file: "files/Honors_Unit3_3-3_Completing_the_Square_Worksheet.pdf" },
        deltamath: [{ label: "3-3 Complete the square (due Monday 11/16)", url: "https://www.deltamath.com/app/assignment/34418483" }],
        instructions: "Absent? Print the worksheet and complete it. The DeltaMath is due Monday 11/16. The Practice & Videos tab (objective 3-3) has a video, vocabulary, and practice problems with answers."
      },
      {
        date: "2026-11-12",
        notes: { label: "Worksheet — 3-3 Completing the Square and the Quadratic Formula", file: "files/Honors_Unit3_3-3_Completing_the_Square_and_Quadratic_Formula_Worksheet.pdf" },
        deltamath: [{ label: "3-3 Complete the square (due Monday 11/16)", url: "https://www.deltamath.com/app/assignment/34418483" }],
        instructions: "Absent? Print the worksheet and complete it. The DeltaMath is due Monday 11/16. The Practice & Videos tab (objective 3-3) has a video, vocabulary, and practice problems with answers."
      },
      {
        date: "2026-11-16",
        deltamath: [{ label: "3-3 Complete the square", url: "https://www.deltamath.com/app/assignment/34418483" }],
        instructions: "The DeltaMath on completing the square is due today."
      },
      {
        date: "2026-11-17",
        instructions: "Quiz today: the same factoring quiz as before, plus completing the square. Extra credit (10 points): derive the quadratic formula from the standard form of a quadratic, ax² + bx + c = 0, with all work shown."
      },
      {
        date: "2026-11-02",
        notes: { label: "Worksheet — 3-3 Completing the Square", file: "files/Honors_Unit3_3-3_Completing_the_Square_Worksheet.pdf" },
        deltamath: [{ label: "3-3 Complete the square", url: "https://www.deltamath.com/app/assignment/34418483" }],
        instructions: "Absent? Print the completing the square handout and complete it. The Practice & Videos tab (objective 3-3) has a video, vocabulary, and practice problems with answers."
      },
      {
        date: "2026-11-02",
        notes: { label: "Worksheet — 3-4 The Fundamental Theorem of Algebra", file: "files/Honors_Unit3_3-4_Fundamental_Theorem_of_Algebra_Worksheet.pdf" },
        deltamath: [{ label: "3-4 Fundamental Theorem of Algebra", url: "https://www.deltamath.com/app/assignment/34418517" }],
        instructions: "Absent? Print the worksheet and complete it. The Practice & Videos tab (objective 3-4) has videos, vocabulary, and practice problems with answers."
      },
      // ---- Semester 1 midterm review (posted on both Dec 15 and Dec 16) ----
      {
        date: "2026-12-15",
        notes: { label: "Midterm Review — Practice Pages", file: "files/Honors_Midterm_Review.pdf" },
        instructions: "Print the review and work through all three pages (absolute value, quadratic, and rational function). Then check your work with the answer sheet below."
      },
      {
        date: "2026-12-15",
        notes: { label: "Midterm Review — Answer Sheet", file: "files/Honors_Midterm_Review_Answers.pdf" }
      },
      {
        date: "2026-12-16",
        notes: { label: "Midterm Review — Practice Pages", file: "files/Honors_Midterm_Review.pdf" },
        instructions: "Print the review and work through all three pages (absolute value, quadratic, and rational function). Then check your work with the answer sheet below."
      },
      {
        date: "2026-12-16",
        notes: { label: "Midterm Review — Answer Sheet", file: "files/Honors_Midterm_Review_Answers.pdf" }
      },
      {
        date: "2026-12-16",
        notes: { label: "Semester 1 Review — All Units (4 pages)", file: "files/Honors_Semester1_Review.pdf" }
      },
      {
        date: "2026-12-16",
        notes: { label: "Semester 1 Review — Answer Key", file: "files/Honors_Semester1_Review_Answer_Key.pdf" }
      },
      // ---- Unit 4 (Rational Functions) handouts and answer keys ----
      {
        date: "2026-11-18",
        notes: { label: "Handout 4A — Holes and Vertical Asymptotes", file: "files/Honors_Unit4_Handout_4A_Holes_and_Vertical_Asymptotes.pdf" },
        instructions: "Absent? Print the handout and complete it, then check your work with the answer key below."
      },
      {
        date: "2026-11-18",
        notes: { label: "Handout 4A — Answer Key", file: "files/Honors_Unit4_Handout_4A_Answer_Key.pdf" }
      },
      {
        date: "2026-11-19",
        notes: { label: "Handout 4B — Asymptotes, Intercepts, and Domain", file: "files/Honors_Unit4_Handout_4B_Asymptotes_Intercepts_Domain.pdf" },
        instructions: "Absent? Print the handout and complete it, then check your work with the answer key below."
      },
      {
        date: "2026-11-19",
        notes: { label: "Handout 4B — Answer Key", file: "files/Honors_Unit4_Handout_4B_Answer_Key.pdf" }
      },
      // ---- Unit 4 test A (posted on the review day and the test day) ----
      {
        date: "2026-11-30",
        notes: { label: "Unit 4 Test A", file: "files/Honors_Unit4_Test_A.pdf" }
      },
      {
        date: "2026-11-30",
        notes: { label: "Unit 4 Test A — Answer Key", file: "files/Honors_Unit4_Test_A_Answer_Key.pdf" }
      },
      {
        date: "2026-12-01",
        notes: { label: "Unit 4 Test A", file: "files/Honors_Unit4_Test_A.pdf" }
      },
      {
        date: "2026-12-01",
        notes: { label: "Unit 4 Test A — Answer Key", file: "files/Honors_Unit4_Test_A_Answer_Key.pdf" }
      },

      // ---- Spring unit guides (Math Medic "Lessons and Learning Targets"), posted on each unit's first day ----
      {
        date: "2027-01-05",
        notes: { label: "Unit 4 Guide — Lessons and Learning Targets", file: "files/Honors_Unit4_Lessons_and_Learning_Targets.pdf" }
      },
      {
        date: "2027-02-04",
        notes: { label: "Unit 5 Guide — Lessons and Learning Targets", file: "files/Honors_Unit5_Lessons_and_Learning_Targets.pdf" }
      },
      {
        date: "2027-03-08",
        notes: { label: "Unit 8 Guide — Lessons and Learning Targets", file: "files/Honors_Unit8_Lessons_and_Learning_Targets.pdf" }
      },
      {
        date: "2027-04-13",
        notes: { label: "Unit 9 Guide — Lessons and Learning Targets", file: "files/Honors_Unit9_Lessons_and_Learning_Targets.pdf" }
      },
      // ---- Homework answer keys (Math Medic), posted on each lesson's day ----
      {
        date: "2027-01-05",
        notes: { label: "4.1 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_4.1.pdf" }
      },
      {
        date: "2027-01-06",
        notes: { label: "4.2 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_4.2.pdf" }
      },
      {
        date: "2027-01-07",
        notes: { label: "4.3 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_4.3.pdf" }
      },
      {
        date: "2027-01-08",
        notes: { label: "4.4 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_4.4.pdf" }
      },
      {
        date: "2027-01-11",
        notes: { label: "4.5 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_4.5.pdf" }
      },
      {
        date: "2027-01-12",
        notes: { label: "4.6 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_4.6.pdf" }
      },
      {
        date: "2027-01-19",
        notes: { label: "4.7 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_4.7.pdf" }
      },
      {
        date: "2027-01-20",
        notes: { label: "4.8 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_4.8.pdf" }
      },
      {
        date: "2027-01-21",
        notes: { label: "4.9 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_4.9.pdf" }
      },
      {
        date: "2027-01-22",
        notes: { label: "4.10 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_4.10.pdf" }
      },
      {
        date: "2027-01-25",
        notes: { label: "4.11 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_4.11.pdf" }
      },
      {
        date: "2027-01-26",
        notes: { label: "4.12 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_4.12.pdf" }
      },
      {
        date: "2027-01-27",
        notes: { label: "4.13 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_4.13.pdf" }
      },
      {
        date: "2027-02-04",
        notes: { label: "5.1 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_5.1.pdf" }
      },
      {
        date: "2027-02-05",
        notes: { label: "5.2 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_5.2.pdf" }
      },
      {
        date: "2027-02-08",
        notes: { label: "5.3 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_5.3.pdf" }
      },
      {
        date: "2027-02-09",
        notes: { label: "5.4 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_5.4.pdf" }
      },
      {
        date: "2027-02-10",
        notes: { label: "5.5 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_5.5.pdf" }
      },
      {
        date: "2027-02-18",
        notes: { label: "5.6 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_5.6.pdf" }
      },
      {
        date: "2027-02-19",
        notes: { label: "5.7 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_5.7.pdf" }
      },
      {
        date: "2027-02-22",
        notes: { label: "5.8 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_5.8.pdf" }
      },
      {
        date: "2027-02-23",
        notes: { label: "5.9 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_5.9.pdf" }
      },
      {
        date: "2027-03-01",
        notes: { label: "5.10 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_5.10.pdf" }
      },
      {
        date: "2027-03-02",
        notes: { label: "5.11 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_5.11.pdf" }
      },
      {
        date: "2027-03-08",
        notes: { label: "8.1 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_8.1.pdf" }
      },
      {
        date: "2027-03-09",
        notes: { label: "8.2 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_8.2.pdf" }
      },
      {
        date: "2027-03-10",
        notes: { label: "8.3 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_8.3.pdf" }
      },
      {
        date: "2027-03-22",
        notes: { label: "8.4 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_8.4.pdf" }
      },
      {
        date: "2027-03-29",
        notes: { label: "8.5 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_8.5.pdf" }
      },
      {
        date: "2027-03-31",
        notes: { label: "8.6 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_8.6.pdf" }
      },
      {
        date: "2027-04-06",
        notes: { label: "8.7 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_8.7.pdf" }
      },
      {
        date: "2027-04-14",
        notes: { label: "9.1 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_9.1.pdf" }
      },
      {
        date: "2027-04-15",
        notes: { label: "9.2 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_9.2.pdf" }
      },
      {
        date: "2027-04-19",
        notes: { label: "9.3 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_9.3.pdf" }
      },
      {
        date: "2027-04-23",
        notes: { label: "9.4 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_9.4.pdf" }
      },
      {
        date: "2027-04-26",
        notes: { label: "9.5 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_9.5.pdf" }
      },
      {
        date: "2027-04-27",
        notes: { label: "9.6 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_9.6.pdf" }
      },
      {
        date: "2027-05-03",
        notes: { label: "9.7 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_9.7.pdf" }
      },
      {
        date: "2027-05-04",
        notes: { label: "9.8 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_9.8.pdf" }
      },
      {
        date: "2027-05-05",
        notes: { label: "9.9 Homework — Answer Key", file: "files/Honors_Homework_Answer_Key_9.9.pdf" }
      }
    ],

    // ---- Daily "function of the day" bellringers. Add entries in any order —
    // the site sorts them and auto-hides each one until 4:00 PM on its date
    // (see BELLRINGER_REVEAL_HOUR in script.js). Once that day's 4pm has passed,
    // it stays visible forever as part of the absent-student archive. ----
    // { date: "2026-08-12", objective: "1-1", prompt: "text of the bellringer", image: "images/bellringers/filename.jpg" (optional) }
    bellringers: [
      { date: "2026-08-13", number: 1, prompt: "f(x) = x" },
      { date: "2026-08-17", number: 2, prompt: "f(x) = -x" },
      { date: "2026-08-18", number: 3, prompt: "f(x) = x - 2" },
      { date: "2026-08-19", number: 4, prompt: "f(x) = -x + 3" },
      { date: "2026-08-20", number: 5, prompt: "f(x) = 2/3 x + 4" },
      { date: "2026-08-24", number: 6, prompt: "f(x) = -3/2 x - 6" },
      { date: "2026-08-25", number: 7, prompt: "f(x) = x/2 - 1" },
      { date: "2026-08-26", number: 8, prompt: "f(x) = -4" },
      { date: "2026-08-27", number: 9, prompt: "2x + 4y = 8" },
      { date: "2026-08-31", number: 10, prompt: "x - y = 6" },
      { date: "2026-09-01", number: 11, prompt: "-3x - 6y = 12" },
      { date: "2026-09-02", number: 12, prompt: "2x - 5y = 10" },
      { date: "2026-09-03", number: 13, prompt: "y = x + 3 ; y = -x + 3" },
      { date: "2026-09-08", number: 14, prompt: "y = -3/2 x + 6 ; y = x - 4" },
      { date: "2026-09-09", number: 15, prompt: "y = 3/4 x + 6 ; 4y - 3x = -12" },
      { date: "2026-09-10", number: 16, prompt: "x + 2y = -2 ; -2x + y = 4" },
      { date: "2026-09-14", number: 17, prompt: "f(x) = x²" },
      { date: "2026-09-15", number: 18, prompt: "f(x) = -x²" },
      { date: "2026-09-16", number: 19, prompt: "f(x) = x² + 4" },
      { date: "2026-09-17", number: 20, prompt: "f(x) = (x + 5)²" },
      { date: "2026-09-21", number: 21, prompt: "f(x) = (x + 2)² - 4" },
      { date: "2026-09-22", number: 22, prompt: "f(x) = -(x + 1)² + 4" },
      { date: "2026-09-23", number: 23, prompt: "f(x) = -5(x - 1)² + 5" },
      { date: "2026-09-24", number: 24, prompt: "f(x) = 1/2 x² - 8" },
      { date: "2026-09-28", number: 25, prompt: "f(x) = -x(x - 8)" },
      { date: "2026-09-29", number: 26, prompt: "f(x) = (x + 3)(x - 3)" },
      { date: "2026-09-30", number: 27, prompt: "f(x) = x² + 8x + 16" },
      { date: "2026-10-01", number: 28, prompt: "f(x) = x² - 6x + 8" },
      { date: "2026-10-05", number: 29, prompt: "f(x) = |x|" },
      { date: "2026-10-06", number: 30, prompt: "f(x) = |x - 3| - 2" },
      { date: "2026-10-07", number: 31, prompt: "f(x) = |x + 4| - 3" },
      { date: "2026-10-08", number: 32, prompt: "f(x) = -|x + 2| + 4" },
      { date: "2026-10-13", number: 33, prompt: "f(x) = -|x - 2| - 3" },
      { date: "2026-10-14", number: 34, prompt: "f(x) = -1/2 |x + 4|" },
      { date: "2026-10-15", number: 35, prompt: "f(x) = 2|x - 3| - 4" },
      { date: "2026-10-19", number: 36, prompt: "f(x) = -4|x - 2| + 4" },
      { date: "2026-10-20", number: 37, prompt: "f(x) = √x" },
      { date: "2026-10-21", number: 38, prompt: "f(x) = -√x" },
      { date: "2026-10-22", number: 39, prompt: "f(x) = √(x - 3)" },
      { date: "2026-10-26", number: 40, prompt: "f(x) = √x + 2" },
      { date: "2026-10-27", number: 41, prompt: "f(x) = -√x - 5" },
      { date: "2026-10-28", number: 42, prompt: "f(x) = √(x + 1) - 1" },
      { date: "2026-10-29", number: 43, prompt: "f(x) = -√(x + 4) + 1" },
      { date: "2026-11-02", number: 44, prompt: "f(x) = 4√x - 4" },
      { date: "2026-11-03", number: 45, prompt: "f(x) = x³" },
      { date: "2026-11-04", number: 46, prompt: "f(x) = -x³" },
      { date: "2026-11-05", number: 47, prompt: "f(x) = -x³ + 8" },
      { date: "2026-11-09", number: 48, prompt: "f(x) = 1/2 x³ - 4" },
      { date: "2026-11-10", number: 49, prompt: "f(x) = 4(x - 2)³" },
      { date: "2026-11-11", number: 50, prompt: "f(x) = x(x - 2)(x + 2)" },
      { date: "2026-11-12", number: 51, prompt: "f(x) = -x(x - 2)(x - 4)" },
      { date: "2026-11-16", number: 52, prompt: "f(x) = x²(x + 3)" },
      { date: "2026-11-17", number: 53, prompt: "f(x) = x⁴" },
      { date: "2026-11-18", number: 54, prompt: "f(x) = -(x + 3)⁴" },
      { date: "2026-11-19", number: 55, prompt: "f(x) = x(x - 1)(x - 2)(x - 3)" },
      { date: "2026-11-30", number: 56, prompt: "f(x) = -x(x + 1)(x + 2)(x + 3)" },
      { date: "2026-12-01", number: 57, prompt: "f(x) = -x²(x + 3)(x - 3)" },
      { date: "2026-12-02", number: 58, prompt: "f(x) = 1/x" },
      { date: "2026-12-03", number: 59, prompt: "f(x) = -1/x" },
      { date: "2026-12-07", number: 60, prompt: "f(x) = 1/(x+2)" },
      { date: "2026-12-08", number: 61, prompt: "f(x) = 1/(x-2)" },
      { date: "2026-12-09", number: 62, prompt: "f(x) = 1/x + 1" },
      { date: "2026-12-10", number: 63, prompt: "f(x) = 1/x - 1" },
      { date: "2026-12-14", number: 64, prompt: "f(x) = 1/(x+2) - 4" },
      { date: "2026-12-15", number: 65, prompt: "f(x) = -1/(x-2) + 4" },
      { date: "2027-01-05", number: 67, prompt: "f(x) = (x-1)/((x-1)(x-5))" },
      { date: "2027-01-06", number: 68, prompt: "f(x) = (x-2)/(x²-4)" },
      { date: "2027-01-07", number: 69, prompt: "f(x) = (x²-5x+6)/(x²-7x+1)" },
      { date: "2027-01-11", number: 70, prompt: "f(x) = 2<sup>x</sup>" },
      { date: "2027-01-12", number: 71, prompt: "f(x) = (1/2)<sup>x</sup>" },
      { date: "2027-01-13", number: 72, prompt: "f(x) = 2<sup>x</sup> + 3" },
      { date: "2027-01-14", number: 73, prompt: "f(x) = 0.01(2)<sup>x</sup>" },
      { date: "2027-01-19", number: 74, prompt: "f(x) = -4(2)<sup>x</sup>" },
      { date: "2027-01-20", number: 75, prompt: "f(x) = -(2)<sup>x</sup> - 4" },
      { date: "2027-01-21", number: 76, prompt: "f(x) = 3<sup>x</sup> + 2" },
      { date: "2027-01-25", number: 77, prompt: "f(x) = 3<sup>x-5</sup> - 1" },
      { date: "2027-01-26", number: 78, prompt: "f(x) = 4<sup>-x</sup> + 4" },
      { date: "2027-01-27", number: 79, prompt: "f(x) = -(5)<sup>x</sup> + 5" },
      { date: "2027-01-28", number: 80, prompt: "f(x) = 10<sup>x</sup>" },
      { date: "2027-02-01", number: 81, prompt: "f(x) = log x" },
      { date: "2027-02-02", number: 82, prompt: "f(x) = log(x - 4)" },
      { date: "2027-02-03", number: 83, prompt: "f(x) = log(x + 5)" },
      { date: "2027-02-04", number: 84, prompt: "f(x) = log(x + 1) - 1" },
      { date: "2027-02-08", number: 85, prompt: "f(x) = -log x" },
      { date: "2027-02-09", number: 86, prompt: "f(x) = -log(x - 5)" },
      { date: "2027-02-10", number: 87, prompt: "f(x) = -log(x + 6) + 1" },
      { date: "2027-02-11", number: 88, prompt: "f(x) = -2log(x + 1)" },
      { date: "2027-02-16", number: 89, prompt: "f(x) = e<sup>x</sup>" },
      { date: "2027-02-17", number: 90, prompt: "f(x) = ln x" },
      { date: "2027-02-18", number: 91, prompt: "f(x) = e<sup>x</sup> + 4" },
      { date: "2027-02-22", number: 92, prompt: "f(x) = ln(x - 4)" },
      { date: "2027-02-23", number: 93, prompt: "f(x) = e<sup>x</sup> - 3" },
      { date: "2027-02-24", number: 94, prompt: "f(x) = ln(x + 3)" },
      { date: "2027-02-25", number: 95, prompt: "f(x) = 5e<sup>x</sup>" },
      { date: "2027-03-01", number: 96, prompt: "f(x) = -4e<sup>x</sup>" },
      { date: "2027-03-02", number: 97, prompt: "f(x) = 6e<sup>-x</sup>" },
      { date: "2027-03-03", number: 98, prompt: "f(x) = ∛x" },
      { date: "2027-03-04", number: 99, prompt: "f(x) = ∛x + 2" },
      { date: "2027-03-08", number: 100, prompt: "f(x) = |∛x| ; g(x) = -|2/x|" },
      { date: "2027-03-09", number: 101, prompt: "f(x) = ∛(x - 8) + 2" },
      { date: "2027-03-10", number: 102, prompt: "f(x) = -∛(x + 2) - 1" },
      { date: "2027-03-11", number: 103, prompt: "f(x) = -2 ∛(x + 3)" },
      { date: "2027-03-22", number: 104, prompt: "f(x) = 1/2 ∛(x + 4) - 1" },
      { date: "2027-03-23", number: 105, prompt: "f(x) = cos(x)" },
      { date: "2027-03-24", number: 106, prompt: "f(x) = -cos(x)" },
      { date: "2027-03-25", number: 107, prompt: "f(x) = cos(x) - 1" },
      { date: "2027-03-29", number: 108, prompt: "f(x) = 3cos(x)" },
      { date: "2027-03-30", number: 109, prompt: "f(x) = -2cos(x)" },
      { date: "2027-03-31", number: 110, prompt: "f(x) = sin(x)" },
      { date: "2027-04-01", number: 111, prompt: "f(x) = sin(x) + 2" },
      { date: "2027-04-05", number: 112, prompt: "f(x) = sin(x + π)" },
      { date: "2027-04-06", number: 113, prompt: "f(x) = sin(x - π) - 2" },
      { date: "2027-04-07", number: 114, prompt: "f(x) = 3sin(2x)" },
      { date: "2027-04-08", number: 115, prompt: "f(x) = 4sin(x) ; g(x) = -4sin(x)" },
      { date: "2027-04-12", number: 116, prompt: "f(x) = tan(x)" },
      { date: "2027-04-13", number: 117, prompt: "f(x) = -tan(x)" },
      { date: "2027-04-14", number: 118, prompt: "f(x) = tan(x/2)" },
      { date: "2027-04-15", number: 119, prompt: "f(x) = tan(2x)" },
      { date: "2027-04-19", number: 120, prompt: "f(x) = tan(x - π/2)" },
      { date: "2027-04-20", number: 121, prompt: "y = √(25-(x+5)²) ; y = √(25-(x-5)²) ; y = x - 10, 0≥x≥10 ; y = -x - 10, -10≥x≥0" },
      { date: "2027-04-21", number: 122, prompt: "f(r) = 2 · π · r, r > 0" },
      { date: "2027-04-22", number: 123, prompt: "f(r) = π · r², r > 0" },
      { date: "2027-04-26", number: 124, prompt: "f(r) = 4/3 · π · r³, r > 0" },
      { date: "2027-04-27", number: 125, prompt: "y = 3/2 x + 6 ; y = 2 - x/2" },
      { date: "2027-04-28", number: 126, prompt: "f(x) = 2x² + 3x - 5" },
      { date: "2027-04-29", number: 127, prompt: "f(x) = x³ - 1" },
      { date: "2027-05-03", number: 128, prompt: "f(x) = x(x - 1)(x + 2)(x - 3)" },
      { date: "2027-05-04", number: 129, prompt: "f(x) = -8(1/2)<sup>x</sup>" },
      { date: "2027-05-05", number: 130, prompt: "f(x) = 8(1/2)<sup>-x</sup>" },
    ],

    // ---- DeltaMath assignment links per objective. Each is DeltaMath's
    // "smart" assignment link (/app/assignment/<id>) — it routes automatically
    // based on who's logged in, so it's safe to post publicly: a logged-in
    // student goes straight to that assignment, and anyone not logged in is
    // sent to log in first. Grabbed directly from Mrs. Nield's DeltaMath
    // account on 2026-08-10 after she built the 7 Unit 1 assignments there
    // (see unit1-deltamath-assignment-mapping.md for the skills in each). ----
    deltamath: {
      "1-1": "https://www.deltamath.com/app/assignment/33378241",
      "1-2": "https://www.deltamath.com/app/assignment/33378261",
      "1-3": "https://www.deltamath.com/app/assignment/33378265",
      "1-4": "https://www.deltamath.com/app/assignment/33378269",
      "1-5": "https://www.deltamath.com/app/assignment/33378275",
      "1-6": "https://www.deltamath.com/app/assignment/33378594",
      "1-7": "https://www.deltamath.com/app/assignment/33378609",
      "2-1": "https://www.deltamath.com/app/assignment/34295345",
      "2-3": "https://www.deltamath.com/app/assignment/34295541",
      "2-4": "https://www.deltamath.com/app/assignment/34295593",
      "3-1": "https://www.deltamath.com/app/assignment/34418420",
      "3-2": "https://www.deltamath.com/app/assignment/34418447",
      "3-3": "https://www.deltamath.com/app/assignment/34418483",
      "3-4": "https://www.deltamath.com/app/assignment/34418517",
      "3-5": "https://www.deltamath.com/app/assignment/34418532",
      "3-6": "https://www.deltamath.com/app/assignment/34418537"
    },

    // ---- Vocabulary flashcards per objective (term + definition, for
    // self-checking). Shown in the "Practice & Videos" tab. ----
    vocab: {
      "1-1": [
        { term: "Parent function", definition: "The simplest, most basic form of a family of functions (e.g., f(x) = x² is the parent of every quadratic)." },
        { term: "Piecewise-defined function", definition: "A function built from two or more sub-functions, each applying to a different part of the domain." },
        { term: "Step function", definition: "A piecewise function made of constant horizontal segments that jump to a new value at each break (e.g., the greatest integer/floor function)." }
      ],
      "1-2": [
        { term: "Domain", definition: "The set of all possible input (x) values of a function." },
        { term: "Range", definition: "The set of all possible output (y) values of a function." },
        { term: "Zero (of a function)", definition: "An x-value where f(x) = 0 — where the graph crosses or touches the x-axis. Also called a root, answer, or x-intercept." },
        { term: "Relative maximum", definition: "A point higher than all nearby points on the graph (a 'peak'), though not necessarily the highest point overall." },
        { term: "Relative minimum", definition: "A point lower than all nearby points on the graph (a 'valley'), though not necessarily the lowest point overall." },
        { term: "Asymptote", definition: "A line that a graph gets closer and closer to but never touches or crosses." },
        { term: "Symmetry", definition: "A graph's mirror-image balance — about the y-axis, about the origin, or neither." }
      ],
      "1-3": [
        { term: "Increasing interval", definition: "An interval of x-values over which the y-values go up as x increases (left to right)." },
        { term: "Decreasing interval", definition: "An interval of x-values over which the y-values go down as x increases (left to right)." }
      ],
      "1-4": [
        { term: "End behavior", definition: "What happens to f(x) as x approaches positive infinity or negative infinity." },
        { term: "Infinity notation", definition: "Shorthand for end behavior, e.g. \"as x → ∞, f(x) → ∞\" means as x grows without bound, so does f(x)." }
      ],
      "1-5": [
        { term: "Even function", definition: "A function symmetric about the y-axis; algebraically, f(–x) = f(x) for all x." },
        { term: "Odd function", definition: "A function symmetric about the origin; algebraically, f(–x) = –f(x) for all x." }
      ],
      "1-6": [
        { term: "Discontinuity", definition: "A point where a graph is not continuous — there's a break, hole, or jump." },
        { term: "Removable discontinuity", definition: "A single-point hole in a graph that could be 'fixed' by filling in one missing point." },
        { term: "Jump discontinuity", definition: "A break where the graph 'jumps' from one y-value to another at a given x-value." },
        { term: "Infinite discontinuity", definition: "A break caused by a vertical asymptote, where the graph shoots toward +∞ or –∞." }
      ],
      "1-7": [
        { term: "Transformation", definition: "A change applied to a parent function's graph — a stretch, compression, reflection, or shift." },
        { term: "Vertical shift", definition: "Moving a graph up or down, from f(x) + d." },
        { term: "Horizontal shift", definition: "Moving a graph left or right, from f(x – c)." },
        { term: "Reflection", definition: "Flipping a graph over an axis, from a negative sign like –f(x) (over the x-axis) or f(–x) (over the y-axis)." }
      ],
      "2-1": [
        { term: "Composition of functions", definition: "The process of substituting one function into another to create a new function, so the range of one function becomes the domain of the other." },
        { term: "Composition notation", definition: "Written as g(f(x)) or (g ∘ f)(x) — read as \"g of f of x.\"" }
      ],
      "2-2": [
        { term: "Commutative property", definition: "A property where switching the order of an operation's operands doesn't change the result — function composition does not have this property." }
      ],
      "2-3": [
        { term: "Inverse function", definition: "A function that undoes the original function; when composed, f(f⁻¹(x)) = x and f⁻¹(f(x)) = x." },
        { term: "Inverse function notation", definition: "Written as f⁻¹(x) — the inverse of f(x)." },
        { term: "Restricted domain", definition: "Limiting a function's domain so it passes the horizontal line test and has an inverse that is also a function." }
      ],
      "2-4": [
        { term: "Decomposition of a function", definition: "Breaking a function into two or more simpler functions that, when composed together, produce the original function." }
      ],
      "3-1": [
        { term: "Factor", definition: "To write an expression as a product of simpler expressions, e.g. 12x + 6 = 6(2x + 1)." },
        { term: "Greatest common factor (GCF)", definition: "The largest number and/or variable part that divides evenly into every term. Always look for it first." },
        { term: "Distributive property (in reverse)", definition: "Factoring out a GCF undoes distributing: 6(2x + 1) = 12x + 6, so 12x + 6 = 6(2x + 1)." }
      ],
      "3-2": [
        { term: "Quadratic expression", definition: "A polynomial of degree 2, written ax² + bx + c." },
        { term: "Leading coefficient", definition: "The number a in front of the x² term." },
        { term: "Factoring a trinomial", definition: "Writing ax² + bx + c as a product of two binomials, e.g. x² + 7x + 12 = (x + 3)(x + 4)." },
        { term: "Zero-product property", definition: "If a product equals 0, at least one factor equals 0. This is how factoring solves equations." }
      ],
      "3-3": [
        { term: "Completing the square", definition: "Adding the right number to x² + bx so it becomes a perfect square trinomial (x + b/2)²." },
        { term: "Perfect square trinomial", definition: "A trinomial that factors as (x + p)² or (x − p)², such as x² + 6x + 9 = (x + 3)²." },
        { term: "Quadratic formula", definition: "x = (−b ± √(b² − 4ac)) / (2a): the solutions of ax² + bx + c = 0, found by completing the square on the general equation." },
        { term: "Complex solution", definition: "A solution containing i = √−1, which happens when the number under the square root is negative." }
      ],
      "3-4": [
        { term: "Fundamental Theorem of Algebra", definition: "Every polynomial of degree n ≥ 1 has exactly n roots in the complex numbers, counting repeated roots." },
        { term: "Root / zero", definition: "A number r where f(r) = 0. The root r gives the factor (x − r)." },
        { term: "Complex conjugate pair", definition: "If a polynomial has real coefficients and a + bi is a root, then a − bi is also a root." },
        { term: "Multiplicity", definition: "How many times a root repeats. In (x − 3)²(x + 1), the root 3 has multiplicity 2." },
        { term: "Standard form", definition: "A polynomial written with terms in descending order of degree, like x³ − 8x² + 22x − 20." }
      ],
      "3-5": [
        { term: "Difference of squares", definition: "A² − B² = (A − B)(A + B). Two perfect squares with a minus between them." },
        { term: "Perfect square", definition: "A number or expression that is something squared: 1, 4, 9, 16, 25, x², 4x², 9y⁴, …" },
        { term: "Sum of squares", definition: "A² + B² (a plus sign) does not factor over the real numbers." }
      ],
      "3-6": [
        { term: "Perfect cube", definition: "A number or expression that is something cubed: 1, 8, 27, 64, 125, 216, x³, 8x³, …" },
        { term: "Sum of cubes", definition: "A³ + B³ = (A + B)(A² − AB + B²)." },
        { term: "Difference of cubes", definition: "A³ − B³ = (A − B)(A² + AB + B²)." },
        { term: "SOAP", definition: "A memory trick for the signs: the binomial has the Same sign as the original, the trinomial's middle term has the Opposite sign, and the last term is Always Positive." }
      ]
    },

    // ---- Graph identification practice per objective. Each entry shows an
    // image and asks students to identify something about it before revealing
    // the answer. "image" paths point to images/graphs/ (generated parent-
    // function graphs, unlabeled on purpose). Add more by dropping a new
    // image in that folder and adding an entry here. ----
    graphPractice: {
      "1-1": [
        { image: "images/graphs/linear.png", prompt: "Which parent function is this?", answer: "Linear parent function: f(x) = x" },
        { image: "images/graphs/quadratic.png", prompt: "Which parent function is this?", answer: "Quadratic parent function: f(x) = x²" },
        { image: "images/graphs/cubic.png", prompt: "Which parent function is this?", answer: "Cubic parent function: f(x) = x³" },
        { image: "images/graphs/absolute_value.png", prompt: "Which parent function is this?", answer: "Absolute value parent function: f(x) = |x|" },
        { image: "images/graphs/square_root.png", prompt: "Which parent function is this?", answer: "Square root parent function: f(x) = √x" },
        { image: "images/graphs/cube_root.png", prompt: "Which parent function is this?", answer: "Cube root parent function: f(x) = ∛x" },
        { image: "images/graphs/reciprocal.png", prompt: "Which parent function is this?", answer: "Reciprocal parent function: f(x) = 1/x" },
        { image: "images/graphs/exponential.png", prompt: "Which parent function is this?", answer: "Exponential parent function: f(x) = 2ˣ" },
        { image: "images/graphs/logarithmic.png", prompt: "Which parent function is this?", answer: "Logarithmic parent function: f(x) = log(x)" },
        { image: "images/graphs/sine.png", prompt: "Which parent function is this?", answer: "Sine parent function: f(x) = sin(x)" },
        { image: "images/graphs/cosine.png", prompt: "Which parent function is this?", answer: "Cosine parent function: f(x) = cos(x)" },
        { image: "images/graphs/step_function.png", prompt: "Which parent function is this?", answer: "Step (greatest integer) parent function: f(x) = ⌊x⌋" }
      ]
    },

    // ---- Practice problems per objective (with answers, for self-checking) ----
    practice: {
      "1-1": [
        { prompt: "Without graphing yet, predict in one sentence each what shape you'd expect for f(x) = x³, f(x) = √x, and f(x) = cos(x). Then sketch each to check your prediction.", answer: "x³: S-shaped through the origin, increasing everywhere. √x: starts at the origin, only defined for x ≥ 0, increasing and curving downward. cos(x): a wave like sin(x), but starting at its maximum value (1) at x = 0." },
        { prompt: "Sketch f(x) = |x| and f(x) = ⌊x⌋ side by side from memory. Which one is smooth everywhere, and which one has sudden jumps?", answer: "|x| is smooth/continuous everywhere (just a sharp corner at the origin, no gaps). ⌊x⌋ has sudden jumps at every integer value of x." },
        { prompt: "Sketch f(x) = x² and f(x) = 1/x on the same set of axes, from memory. Which one has an asymptote, and which doesn't?", answer: "1/x has asymptotes (vertical at x = 0, horizontal at y = 0); x² has no asymptotes and is defined everywhere." },
        { prompt: "Sketch f(x) = x² and f(x) = x³ from memory on the same axes. At which x-values do they intersect?", answer: "They intersect at x = 0 and x = 1 (since x² = x³ → x²(x – 1) = 0), where y = 0 and y = 1." },
        { prompt: "Sketch f(x) = tan(x) from –π/2 to π/2 (skip the exact undefined endpoints for now). What's different about this graph compared to sin(x) and cos(x)?", answer: "tan(x) has vertical asymptotes (at x = ±π/2 in this window) instead of being bounded like sin/cos — it shoots toward +∞ and –∞ repeatedly." },
        { prompt: "Sketch a piecewise function: f(x) = –x for x < 0, and f(x) = x² for x ≥ 0. Is this graph continuous (no jumps or holes) at x = 0?", answer: "Yes, continuous — both pieces meet at (0,0)." },
        { prompt: "Sketch a horizontal line, f(x) = 3. Is this a function? Is it even, odd, or neither?", answer: "Yes, it's a function (every x gives exactly one y). It's even, since f(–x) = 3 = f(x) for all x." },
        { prompt: "Sketch f(x) = –x² (the negative of the parent quadratic). How does the negative sign change the graph compared to f(x) = x²?", answer: "The graph flips upside down (reflects over the x-axis) — it opens downward with a maximum at the origin instead of a minimum." },
      ],
      "1-2": [
        { prompt: "Without a picture, determine the zeros of f(x) = (x – 1)(x + 5) and the y-intercept of g(x) = x² – 4. Show your reasoning on the board.", answer: "Zeros of f(x): x = 1 and x = –5. y-intercept of g(x): g(0) = –4, so (0, –4)." },
        { prompt: "For h(x) = 1/(x + 3), determine its domain and identify its vertical asymptote without graphing.", answer: "Domain: all reals except x = –3. Vertical asymptote: x = –3." },
        { prompt: "Without graphing, state the range of f(x) = 4 sin(x) and the range of g(x) = cos(x) – 2.", answer: "Range of f(x) = 4 sin(x): [–4, 4]. Range of g(x) = cos(x) – 2: [–3, –1]." },
        { prompt: "Without graphing, state the domain and the horizontal asymptote of f(x) = 5(0.3)ˣ – 4.", answer: "Domain: all real numbers. Horizontal asymptote: y = –4 (since 5(0.3)ˣ approaches 0 as x → ∞)." },
        { prompt: "Determine the domain of f(x) = 1/(x² – 9) algebraically, then write it in interval notation.", answer: "Domain: all reals except x = 3 and x = –3, i.e., (–∞,–3) ∪ (–3,3) ∪ (3,∞)." },
        { prompt: "Determine the zeros of f(x) = x³ – 4x algebraically.", answer: "Zeros: x = 0, x = 2, x = –2." },
        { prompt: "Find the x- and y-intercepts of f(x) = 2x – 6 algebraically.", answer: "x-intercept: set f(x) = 0 → 2x – 6 = 0 → x = 3, so (3, 0). y-intercept: plug in x = 0 → f(0) = –6, so (0, –6)." },
        { prompt: "Find the x- and y-intercepts of f(x) = x² – 5x + 6 algebraically.", answer: "x-intercepts: set f(x) = 0 → (x – 2)(x – 3) = 0 → x = 2 and x = 3, so (2, 0) and (3, 0). y-intercept: f(0) = 6, so (0, 6)." },
        { prompt: "Find the x- and y-intercepts of f(x) = (x + 4)/(x – 1) algebraically.", answer: "x-intercept: set the numerator equal to 0 → x + 4 = 0 → x = –4, so (–4, 0). y-intercept: plug in x = 0 → f(0) = 4/(–1) = –4, so (0, –4)." },
        { prompt: "Find the x- and y-intercepts of f(x) = x³ – x algebraically.", answer: "x-intercepts: set f(x) = 0 → x(x – 1)(x + 1) = 0 → x = 0, 1, –1, so (0, 0), (1, 0), and (–1, 0). y-intercept: f(0) = 0, so (0, 0) (same point as one of the x-intercepts)." },
      ],
      "1-3": [
        { prompt: "A ball is thrown in the air; its height is modeled by h(t) = –16t² + 64t. Without graphing, do you expect the height to be increasing or decreasing right after t = 0? What about right before it lands?", answer: "Increasing right after t = 0 (the ball is rising); decreasing right before it lands (the ball is falling)." },
        { prompt: "For f(x) = x² – 6x + 5, find the vertex algebraically, then state the increasing/decreasing intervals without graphing.", answer: "Vertex at x = 3 (since –b/2a = 6/2 = 3). Decreasing on (–∞, 3); increasing on (3, ∞)." },
        { prompt: "State the increasing/decreasing intervals of f(x) = |x| using interval notation.", answer: "Decreasing on (–∞, 0); increasing on (0, ∞)." },
        { prompt: "Without graphing, predict the increasing/decreasing behavior of f(x) = 2ˣ across its whole domain.", answer: "Increasing on its entire domain (–∞, ∞) — exponential growth functions never decrease." },
      ],
      "1-4": [
        { prompt: "Here's a mini table for g(x) = –2x + 5: x=–10→25, x=–1→7, x=0→5, x=1→3, x=10→–15. Describe the end behavior of g(x) in words, then using infinity notation.", answer: "As x increases, g(x) decreases without bound; as x decreases (very negative), g(x) increases without bound." },
        { prompt: "Using Graph 4 from Objective 1-2 (f(x) = 3(0.5)ˣ + 1), describe its end behavior using infinity notation.", answer: "As x→∞, f(x)→1 (approaches its horizontal asymptote). As x→–∞, f(x)→∞ (grows without bound, since (0.5)ˣ grows huge for very negative x)." },
        { prompt: "Determine the end behavior of f(x) = 4x⁵ – 3x² + 1 algebraically.", answer: "Degree 5 (odd), positive leading coefficient → as x→∞, f(x)→∞; as x→–∞, f(x)→–∞." },
        { prompt: "Determine the end behavior of f(x) = (3x + 1)/(2x – 5) algebraically.", answer: "Degrees are equal, so end behavior is a horizontal asymptote at y = (leading coeff. of numerator)/(leading coeff. of denominator) = 3/2. As x→±∞, f(x)→3/2." },
      ],
      "1-5": [
        { prompt: "Without graphing, classify f(x) = x⁶ – 2x² + 1 as even, odd, or neither based on its equation alone.", answer: "Even — every term has an even exponent (6, 2, and the constant term), so f(–x) = f(x)." },
        { prompt: "Classify h(x) = x² + 5 as even, odd, or neither using the graph-shift reasoning from today (not the algebraic test).", answer: "Even — it's x² shifted up 5 units, and vertical shifts never break even symmetry." },
        { prompt: "Test f(x) = |x| algebraically for even/odd/neither.", answer: "f(–x) = |–x| = |x| = f(x), so f is even." },
        { prompt: "Test f(x) = 1/x algebraically for even/odd/neither.", answer: "f(–x) = 1/(–x) = –1/x = –f(x), so f is odd (matches the origin-symmetric graph from Objective 1-1)." },
      ],
      "1-6": [
        { prompt: "Look back at Graph 2 from the Objective 1-2 Key Features Graph Pack (f(x) = 1/(x – 2) + 1). Is this graph continuous or discontinuous? If discontinuous, classify the type and location.", answer: "Discontinuous — infinite discontinuity (vertical asymptote) at x = 2." },
        { prompt: "For f(x) = (x + 1)/(x + 1), what happens at x = –1? Is this a discontinuity, and if so, what kind?", answer: "f(x) simplifies to 1 for all x ≠ –1 — there's a removable discontinuity (hole) at x = –1, where the function would otherwise equal 1." },
        { prompt: "For f(x) = (x² – 16)/(x – 4), determine algebraically whether the discontinuity at x = 4 is removable or infinite.", answer: "Removable — (x–4) cancels from top and bottom, leaving f(x) = x + 4 with a hole at x = 4." },
        { prompt: "For g(x) = 1/(x – 5)², describe the left-sided and right-sided behavior around x = 5 using proper notation.", answer: "As x → 5⁻, g(x) → +∞. As x → 5⁺, g(x) → +∞ (both sides go to positive infinity since squaring removes the sign)." },
      ],
      "1-7": [
        { prompt: "Using the parent graph f(x) = x³, sketch g(x) = x³ – 2 and h(x) = (x + 1)³.", answer: "g(x) = x³ – 2: shifted down 2, inflection point moves from (0,0) to (0,–2). h(x) = (x + 1)³: shifted left 1, inflection point moves to (–1, 0)." },
        { prompt: "Using the parent graph f(x) = √x, sketch g(x) = √x + 2 and h(x) = √(x – 3).", answer: "g(x) = √x + 2: starting point moves to (0, 2). h(x) = √(x – 3): starting point moves to (3, 0)." },
        { prompt: "Using the parent graph f(x) = cos(x), sketch g(x) = cos(x) – 1 and h(x) = cos(3x).", answer: "g(x) = cos(x) – 1: shifted down 1 — midline moves from y=0 to y=–1. h(x) = cos(3x): same amplitude, period shrinks to 2π/3 (repeats 3 times as fast)." },
        { prompt: "Using the parent graph f(x) = x², sketch g(x) = (0.5x)² and h(x) = (–x)².", answer: "g(x) = (0.5x)²: horizontal stretch (graph gets wider, since0 < |b| < 1). h(x) = (–x)²: no visible change, since squaring a negative b just gives x² again — reflections over the y-axis don't show up on symmetric (even) graphs." },
      ],
      "3-1": [
        { prompt: "Factor out the GCF: 12x + 6.", answer: "6(2x + 1)." },
        { prompt: "Factor out the GCF: 15x² − 25x.", answer: "5x(3x − 5)." },
        { prompt: "Factor out the GCF: 8x³ − 12x² + 6x.", answer: "2x(4x² − 6x + 3). The quadratic in the parentheses does not factor further." },
        { prompt: "Factor out the GCF, including the negative: −6x² − 18x.", answer: "−6x(x + 3)." },
        { prompt: "Factor out the GCF: 4x²y³ + 10xy².", answer: "2xy²(2xy + 5)." },
        { prompt: "Factor out the common binomial: 3(x + 2) + x(x + 2).", answer: "(x + 2)(3 + x), which is the same as (x + 2)(x + 3)." },
        { prompt: "Solve by factoring out the GCF: 3x² = 12x.", answer: "3x² − 12x = 0, so 3x(x − 4) = 0 and x = 0 or x = 4. (Dividing both sides by x would lose x = 0.)" }
      ],
      "3-2": [
        { prompt: "Factor: x² + 7x + 12.", answer: "(x + 3)(x + 4)." },
        { prompt: "Factor: x² − 5x − 14.", answer: "(x − 7)(x + 2)." },
        { prompt: "Factor: x² − 9x + 20.", answer: "(x − 4)(x − 5)." },
        { prompt: "Factor: 2x² + 7x + 3.", answer: "(2x + 1)(x + 3). Check: 2x² + 6x + x + 3." },
        { prompt: "Factor: 6x² − 19x + 8.", answer: "(3x − 8)(2x − 1). Check: 6x² − 3x − 16x + 8." },
        { prompt: "Factor completely: 3x² − 12x − 15. (Look for a GCF first.)", answer: "3(x² − 4x − 5) = 3(x − 5)(x + 1)." },
        { prompt: "Solve by factoring: x² + 7x + 10 = 0.", answer: "(x + 5)(x + 2) = 0, so x = −5 or x = −2." },
        { prompt: "Solve by factoring: 2x² − 7x − 4 = 0.", answer: "(2x + 1)(x − 4) = 0, so x = −½ or x = 4." }
      ],
      "3-3": [
        { prompt: "Solve by completing the square: x² + 6x = 7.", answer: "Add 9 to both sides: x² + 6x + 9 = 16, so (x + 3)² = 16, x + 3 = ±4, and x = 1 or x = −7." },
        { prompt: "Solve by completing the square: x² − 8x + 5 = 0.", answer: "x² − 8x = −5. Add 16: (x − 4)² = 11, so x = 4 ± √11." },
        { prompt: "Solve by completing the square: x² + 5x − 2 = 0.", answer: "x² + 5x = 2. Add 25/4: (x + 5/2)² = 33/4, so x = (−5 ± √33)/2." },
        { prompt: "Solve by completing the square: 2x² + 12x + 7 = 0. (Divide by the leading coefficient first.)", answer: "x² + 6x = −7/2. Add 9: (x + 3)² = 11/2, so x = −3 ± √22/2." },
        { prompt: "Solve by completing the square: x² + 4x + 13 = 0.", answer: "x² + 4x = −13. Add 4: (x + 2)² = −9, so x = −2 ± 3i (two complex solutions)." },
        { prompt: "Rewrite x² − 10x + 3 = 0 in the form (x − p)² = q.", answer: "x² − 10x = −3. Add 25: (x − 5)² = 22." },
        { prompt: "Complete the square on ax² + bx + c = 0 to get the quadratic formula. Write the steps.", answer: "Divide by a: x² + (b/a)x = −c/a. Add (b/2a)² to both sides: (x + b/2a)² = (b² − 4ac)/(4a²). Take square roots: x + b/2a = ±√(b² − 4ac)/(2a). So x = (−b ± √(b² − 4ac))/(2a)." }
      ],
      "3-4": [
        { prompt: "How many roots, counting repeats and complex roots, does f(x) = x⁵ − 3x² + 1 have?", answer: "5, by the Fundamental Theorem of Algebra (degree 5)." },
        { prompt: "A polynomial with real coefficients has the roots 2 and 3 + i. Name another root. What is the lowest possible degree?", answer: "Another root is 3 − i (complex roots come in conjugate pairs). The lowest degree is 3." },
        { prompt: "Write the lowest-degree polynomial with real coefficients and roots 2, 3 + i, and 3 − i, in standard form.", answer: "(x − 2)(x² − 6x + 10) = x³ − 8x² + 22x − 20." },
        { prompt: "Write the lowest-degree real polynomial with roots −1 and 2i, in standard form.", answer: "The roots are −1, 2i, and −2i: (x + 1)(x² + 4) = x³ + x² + 4x + 4." },
        { prompt: "Write the lowest-degree polynomial with roots −3, 1 + √2, and 1 − √2, in standard form.", answer: "(x + 3)(x² − 2x − 1) = x³ + x² − 7x − 3." },
        { prompt: "The roots of x³ − 4x² + x + 6 are −1, 2, and 3. Write it in factored form.", answer: "(x + 1)(x − 2)(x − 3). Check: (x + 1)(x² − 5x + 6) = x³ − 4x² + x + 6." },
        { prompt: "Why can a cubic with real coefficients never have three nonreal roots?", answer: "Nonreal roots come in conjugate pairs, so the number of nonreal roots is even. A cubic has 3 roots in all, so at least one root is real (that is also why every odd-degree graph crosses the x-axis)." }
      ],
      "3-5": [
        { prompt: "Factor: x² − 25.", answer: "(x − 5)(x + 5)." },
        { prompt: "Factor: 4x² − 9.", answer: "(2x − 3)(2x + 3)." },
        { prompt: "Factor: 49x² − 1.", answer: "(7x − 1)(7x + 1)." },
        { prompt: "Factor completely: 3x² − 75. (GCF first.)", answer: "3(x² − 25) = 3(x − 5)(x + 5)." },
        { prompt: "Factor completely: x⁴ − 16.", answer: "(x² − 4)(x² + 4) = (x − 2)(x + 2)(x² + 4). The factor x² + 4 cannot be factored further over the real numbers." },
        { prompt: "Factor: 16x² − 81y².", answer: "(4x − 9y)(4x + 9y)." },
        { prompt: "Can x² + 25 be factored as a difference of squares? Explain.", answer: "No. It is a sum of squares (plus sign), which does not factor over the real numbers." },
        { prompt: "Solve: 9x² − 16 = 0.", answer: "(3x − 4)(3x + 4) = 0, so x = 4/3 or x = −4/3." }
      ],
      "3-6": [
        { prompt: "List the first six perfect cubes.", answer: "1, 8, 27, 64, 125, 216." },
        { prompt: "Factor: x³ − 8.", answer: "(x − 2)(x² + 2x + 4)." },
        { prompt: "Factor: x³ + 27.", answer: "(x + 3)(x² − 3x + 9)." },
        { prompt: "Factor: 8x³ − 1.", answer: "(2x − 1)(4x² + 2x + 1)." },
        { prompt: "Factor: 27x³ + 64.", answer: "(3x + 4)(9x² − 12x + 16)." },
        { prompt: "Factor completely: 2x³ − 250. (GCF first.)", answer: "2(x³ − 125) = 2(x − 5)(x² + 5x + 25)." },
        { prompt: "Is x³ + 9 a sum of cubes? Explain.", answer: "No, because 9 is not a perfect cube, so the sum-of-cubes pattern does not apply." },
        { prompt: "Solve x³ + 8 = 0. Find all real and complex solutions.", answer: "(x + 2)(x² − 2x + 4) = 0. x = −2, and by the quadratic formula x = (2 ± √(4 − 16))/2 = 1 ± i√3." }
      ]
    },

    // ---- Video links per objective. Pulled from flippedmath.com's traditional
    // Precalculus course (https://precalculus.flippedmath.com/precalc-traditional.html)
    // on 2026-08-09 — see class-website-reference.md for the full matching notes
    // and which of these are exact-title matches vs. closest-available substitutes. ----
    videos: {
      "1-1": [
        { title: "Parent Functions", url: "https://youtu.be/NrmmR3-VxA8" },
        { title: "Function Introduction (flippedmath 2.1)", url: "https://precalculus.flippedmath.com/21-function-introduction.html" }
      ],
      "1-2": [
        { title: "Domain & Range Graphically (flippedmath 2.2)", url: "https://precalculus.flippedmath.com/22-domain--range-graphically.html" },
        { title: "Extrema and Function Analysis (flippedmath 3.2)", url: "https://precalculus.flippedmath.com/32-extrema.html" }
      ],
      "1-3": [
        { title: "Extrema and Function Analysis (flippedmath 3.2)", url: "https://precalculus.flippedmath.com/32-extrema.html" }
      ],
      "1-4": [
        { title: "Limits to Infinity / End Behavior (flippedmath 2.4)", url: "https://precalculus.flippedmath.com/24-limits-to-infinity.html" }
      ],
      "1-5": [
        { title: "Even and Odd Functions (flippedmath 4.2)", url: "https://precalculus.flippedmath.com/42-even-and-odd-functions.html" }
      ],
      "1-6": [
        { title: "Discontinuity and Domain: An Algebraic Approach (flippedmath 3.1)", url: "https://precalculus.flippedmath.com/31-discontinuity-and-domain-analytically.html" },
        { title: "Limits Graphically (flippedmath 2.3)", url: "https://precalculus.flippedmath.com/23-limits-graphically.html" }
      ],
      "1-7": [
        { title: "Transformations (flippedmath 4.1)", url: "https://precalculus.flippedmath.com/41-transformations.html" }
      ],
      "2-1": [
        { title: "Operations with Functions (flippedmath 4.3)", url: "https://precalculus.flippedmath.com/43-operations-with-functions.html" }
      ],
      "2-2": [
        { title: "Operations with Functions (flippedmath 4.3)", url: "https://precalculus.flippedmath.com/43-operations-with-functions.html" }
      ],
      "2-3": [
        { title: "Inverse Functions (flippedmath 4.4)", url: "https://precalculus.flippedmath.com/44-inverse-functions.html" }
      ],
      "2-4": [
        { title: "Operations with Functions (flippedmath 4.3)", url: "https://precalculus.flippedmath.com/43-operations-with-functions.html" }
      ],
      "3-1": [
        { title: "Basic Factoring (flippedmath 1.3)", url: "https://precalculus.flippedmath.com/13-basic-factoring.html" }
      ],
      "3-2": [
        { title: "Basic Factoring (flippedmath 1.3)", url: "https://precalculus.flippedmath.com/13-basic-factoring.html" },
        { title: "Solving Quadratics: Factoring (flippedmath Algebra 2, 5.1)", url: "https://algebra2.flippedmath.com/51-solving-quadratics-factoring.html" }
      ],
      "3-3": [
        { title: "Solving Quadratics: Completing the Square (flippedmath Algebra 2, 5.4)", url: "https://algebra2.flippedmath.com/54-solving-quadratics-completing-the-square.html" }
      ],
      "3-4": [
        { title: "Factors and Zeros (flippedmath Algebra 2, 5.2)", url: "https://algebra2.flippedmath.com/52-factors-and-zeros.html" },
        { title: "Operations on Polynomials: finding all real and complex solutions (flippedmath 5.1)", url: "https://precalculus.flippedmath.com/51-operations-on-polynomials.html" },
        { title: "Polynomial Division and Factor Theorem (flippedmath 5.2)", url: "https://precalculus.flippedmath.com/52-polynomial-divison-and-factor-theorem.html" }
      ],
      "3-5": [
        { title: "Operations on Polynomials: factoring (flippedmath 5.1, closest match)", url: "https://precalculus.flippedmath.com/51-operations-on-polynomials.html" }
      ],
      "3-6": [
        { title: "Operations on Polynomials: factoring (flippedmath 5.1, closest match)", url: "https://precalculus.flippedmath.com/51-operations-on-polynomials.html" }
      ]
    }
  },

  precalc: {
    // Short-lived notice at the top of the Precalculus page (see apcalc.announcement).
    announcement: {
      text: "Practice TSI Midterm with Factoring —<a href=\"https://docs.google.com/forms/d/e/1FAIpQLSf9dHye3GS_jaoUwHO0QmsKfjHjW-bVOV1e5ZdFboYa_iMegQ/viewform?usp=header\" target=\"_blank\" rel=\"noopener\">Click here to open the Practice TSI Midterm with Factoring</a>"
    },

    message: "This class follows the Math Medic Precalculus curriculum. Check the Course Calendar below to see what's been covered (and what's coming up) — if you missed a day, just find the date.",

    // ---- Lesson Videos tab: links to the Math Medic lesson pages (each page has
    // that lesson's video, which students open with the class password). Links
    // only: nothing is copied or hosted here. Each lesson is [day, number, title],
    // where "day" is the day number in Math Medic's unit (used to build the URL
    // https://portal.mathmedic.com/lesson-plans/course/Precalculus/unit/<unit>/day/<day>).
    // Only lessons that have their own video are listed. Delete a unit to hide it. ----
    lessonVideos: [
      { unit: 0, name: "Unit 0: Prerequisites", lessons: [[1,"0.1","The Cartesian Plane"],[2,"0.2","Equations of Circles"],[3,"0.3","Solving Equations in Multiple Representations"],[4,"0.4","Reasoning with Formulas"],[6,"0.5","Linear Relationships"],[7,"0.6","Reasoning with Slope"],[8,"0.7","Set Notation"]] },
      { unit: 1, name: "Unit 1: Functions", lessons: [[1,"1.1","Functions and Function Notation"],[2,"1.2","Domain and Range"],[3,"1.3","Rates of Change and Graph Behavior"],[4,"1.4","Library of Parent Functions"],[5,"1.5","Transformations of Functions"],[7,"1.6","Even and Odd Functions"],[9,"1.7","Building Functions"],[10,"1.8","Compositions of Functions"],[11,"1.9","Inverse Functions"],[12,"1.10","Graphs of Inverse Functions"],[13,"1.11","Piecewise Functions"]] },
      { unit: 2, name: "Unit 2: Polynomial and Rational Functions", lessons: [[1,"2.1","Connecting Quadratics"],[2,"2.2","Completing the Square"],[3,"2.3","Polynomials in the Short Run"],[4,"2.4","Polynomials in the Long Run"],[7,"2.5","Factor and Remainder Theorem"],[9,"2.6","Complex Zeros"],[10,"2.7","Connecting Zeros Across Multiple Representations"],[11,"2.8","Intro to Rational Functions"],[12,"2.9","Graphing Rational Functions"]] },
      { unit: 3, name: "Unit 3: Exponential and Logarithmic Functions", lessons: [[1,"3.1","Exponential Functions"],[2,"3.2","Graphs of Exponential Functions"],[3,"3.3","Compound Interest and an Introduction to \"e\""],[6,"3.4","Logarithmic Functions"],[7,"3.5","Graphs of Logarithmic Functions"],[8,"3.6","Logarithm Properties"],[9,"3.7","Solving Exponential and Logarithmic Equations"],[11,"3.8","Exponential and Logarithmic Modeling"]] },
      { unit: 4, name: "Unit 4: Trigonometric Functions", lessons: [[1,"4.1","Right Triangle Trig"],[2,"4.2","Inverse Trig Ratios"],[3,"4.3","Radians and Degrees"],[4,"4.4","Unit Circle (Part 1)"],[5,"4.5","Unit Circle (Part 2)"],[6,"4.6","Other Trig Functions"],[9,"4.7","Graphing Sine and Cosine"],[10,"4.8","Transformations of Sine and Cosine Graphs"],[11,"4.9","Graphing Secant and Cosecant"],[12,"4.10","Graphing Tangent and Cotangent"],[14,"4.11","Inverse Trig Functions"],[15,"4.12","Trigonometric Modeling"],[16,"4.13","Trigonometric Identities"]] },
      { unit: 5, name: "Unit 5: Applications of Trigonometry", lessons: [[1,"5.1","Law of Sines"],[2,"5.2","The Ambiguous Case (SSA)"],[3,"5.3","Law of Cosines"],[4,"5.4","Area and Applications of Laws"],[5,"5.5","Vectors"],[8,"5.6","Polar Coordinates"],[9,"5.7","Equations in Polar and Cartesian Form"],[10,"5.8","Polar Graphs Part 1"],[11,"5.9","Polar Graphs Part 2"],[14,"5.10","Parametric Equations"],[15,"5.11","Parametric Equations (With Trig)"]] },
      { unit: 6, name: "Unit 6: Systems of Equations", lessons: [[1,"6.1","What is a Solution?"],[3,"6.3","Solving Systems with Elimination"],[6,"6.4","Solving Systems in 3 Variables"],[8,"6.5","Partial Fractions"]] },
      { unit: 7, name: "Unit 7: Sequences and Series", lessons: [[2,"7.1","Using Sequences and Series to Describe Patterns"],[3,"7.2","Arithmetic Sequences and Series"],[6,"7.3","Geometric Sequences and Finite Series"],[7,"7.4","Infinite Geometric Sequences and Series"],[8,"7.5","Proof by Induction"]] },
      { unit: 8, name: "Unit 8: Limits", lessons: [[1,"8.1","What is a Limit?"],[3,"8.3","Evaluating Limits with Direct Substitution"],[4,"8.4","Evaluating Limits Analytically"],[8,"8.5","Continuity"],[10,"8.6","Intermediate Value Theorem"],[14,"8.7","Limits at Infinity"]] },
      { unit: 9, name: "Unit 9: Derivatives", lessons: [[2,"9.1","Average versus Instantaneous Rates of Change"],[3,"9.2","Calculating Instantaneous Rate of Change"],[5,"9.3","The Derivative Function"],[9,"9.4","Derivative Shortcuts"],[10,"9.5","Differentiability"],[11,"9.6","Connecting f and f′"],[15,"9.7","Derivatives of Sine and Cosine"],[16,"9.8","Product Rule"],[17,"9.9","Quotient Rule"]] }
    ],

    // ---- Downloadable catch-up resources per unit: homework answer keys and
    // filled-in guided notes, for students who missed a lesson. Same
    // { id, name, resources: [{label, file}] } shape as AP Calc's Unit
    // Resources tab (reuses renderApCalcUnits). ----
    unitResources: [
      {
        id: "unit0",
        name: "Unit 0: Prerequisites",
        resources: [
          { label: "Homework Answer Key — 0.1", file: "files/Precalc_Unit0_Homework_0.1_Answer_Key.pdf" },
          { label: "Notes Filled In — 0.1", file: "files/Precalc_Unit0_Notes_0.1_Filled_In.pdf" },
          { label: "Homework Answer Key — 0.2", file: "files/Precalc_Unit0_Homework_0.2_Answer_Key.pdf" },
          { label: "Notes Filled In — 0.2", file: "files/Precalc_Unit0_Notes_0.2_Filled_In.pdf" },
          { label: "Homework Answer Key — 0.3", file: "files/Precalc_Unit0_Homework_0.3_Answer_Key.pdf" },
          { label: "Notes Filled In — 0.3", file: "files/Precalc_Unit0_Notes_0.3_Filled_In.pdf" },
          { label: "Homework Answer Key — 0.4", file: "files/Precalc_Unit0_Homework_0.4_Answer_Key.pdf" },
          { label: "Notes Filled In — 0.4", file: "files/Precalc_Unit0_Notes_0.4_Filled_In.pdf" },
          { label: "Homework Answer Key — 0.5", file: "files/Precalc_Unit0_Homework_0.5_Answer_Key.pdf" },
          { label: "Notes Filled In — 0.5", file: "files/Precalc_Unit0_Notes_0.5_Filled_In.pdf" },
          { label: "Homework Answer Key — 0.6", file: "files/Precalc_Unit0_Homework_0.6_Answer_Key.pdf" },
          { label: "Notes Filled In — 0.6", file: "files/Precalc_Unit0_Notes_0.6_Filled_In.pdf" },
          { label: "Homework Answer Key — 0.7", file: "files/Precalc_Unit0_Homework_0.7_Answer_Key.pdf" },
          { label: "Notes Filled In — 0.7", file: "files/Precalc_Unit0_Notes_0.7_Filled_In.pdf" }
        ]
      },
      {
        id: "unit1",
        name: "Unit 1: Functions",
        resources: [
          { label: "Homework Answer Key — 1.1", file: "files/Precalc_Unit1_Homework_1.1_Answer_Key.pdf" },
          { label: "Notes Filled In — 1.1", file: "files/Precalc_Unit1_Notes_1.1_Filled_In.pdf" },
          { label: "Homework Answer Key — 1.2", file: "files/Precalc_Unit1_Homework_1.2_Answer_Key.pdf" },
          { label: "Notes Filled In — 1.2", file: "files/Precalc_Unit1_Notes_1.2_Filled_In.pdf" },
          { label: "Homework Answer Key — 1.3", file: "files/Precalc_Unit1_Homework_1.3_Answer_Key.pdf" },
          { label: "Notes Filled In — 1.3", file: "files/Precalc_Unit1_Notes_1.3_Filled_In.pdf" },
          { label: "Homework Answer Key — 1.4", file: "files/Precalc_Unit1_Homework_1.4_Answer_Key.pdf" },
          { label: "Notes Filled In — 1.4", file: "files/Precalc_Unit1_Notes_1.4_Filled_In.pdf" },
          { label: "Homework Answer Key — 1.5", file: "files/Precalc_Unit1_Homework_1.5_Answer_Key.pdf" },
          { label: "Notes Filled In — 1.5", file: "files/Precalc_Unit1_Notes_1.5_Filled_In.pdf" },
          { label: "Notes Filled In — 1.5 Task", file: "files/Precalc_Unit1_Notes_1.5_Task_Filled_In.pdf" },
          { label: "Homework Answer Key — 1.6", file: "files/Precalc_Unit1_Homework_1.6_Answer_Key.pdf" },
          { label: "Notes Filled In — 1.6", file: "files/Precalc_Unit1_Notes_1.6_Filled_In.pdf" },
          { label: "Homework Answer Key — 1.7", file: "files/Precalc_Unit1_Homework_1.7_Answer_Key.pdf" },
          { label: "Notes Filled In — 1.7", file: "files/Precalc_Unit1_Notes_1.7_Filled_In.pdf" },
          { label: "Homework Answer Key — 1.8", file: "files/Precalc_Unit1_Homework_1.8_Answer_Key.pdf" },
          { label: "Notes Filled In — 1.8", file: "files/Precalc_Unit1_Notes_1.8_Filled_In.pdf" },
          { label: "Homework Answer Key — 1.9", file: "files/Precalc_Unit1_Homework_1.9_Answer_Key.pdf" },
          { label: "Notes Filled In — 1.9", file: "files/Precalc_Unit1_Notes_1.9_Filled_In.pdf" },
          { label: "Homework Answer Key — 1.10", file: "files/Precalc_Unit1_Homework_1.10_Answer_Key.pdf" },
          { label: "Notes Filled In — 1.10", file: "files/Precalc_Unit1_Notes_1.10_Filled_In.pdf" },
          { label: "Homework Answer Key — 1.11", file: "files/Precalc_Unit1_Homework_1.11_Answer_Key.pdf" },
          { label: "Notes Filled In — 1.11", file: "files/Precalc_Unit1_Notes_1.11_Filled_In.pdf" }
        ]
      },
      {
        id: "unit-piecewise",
        name: "Piecewise Functions Unit 2",
        resources: [
          { label: "Filled In — Piecewise Functions Notes and Homework 8", file: "files/Precalc_Piecewise_Functions_Notes_and_Homework_8_Filled_In.pdf" },
          { label: "Answer Key (answers only) — Piecewise Functions Notes and Homework 8", file: "files/Precalc_Piecewise_Functions_Answer_Key.pdf" }
        ]
      },
      {
        id: "find-the-mistake",
        name: "Find the Mistake Warm-Ups",
        resources: [
          { label: "Find the Mistake Warm-Ups (PowerPoint, questions only)", file: "files/Precalc_Find_the_Mistake_Warm-Ups_Questions_Only.pptx" }
        ]
      }
    ],

    // ---- Per-lesson video links from the Math Medic teacher portal
    // (portal.mathmedic.com/lesson-plans/course/Precalculus/unit/U/day/D/video —
    // free to view, no login needed). Same { unit, days: [{day, videos}] }
    // shape as AP Calc's unitVideos (reuses renderApCalcUnitVideos). ----
    unitVideos: [
      {
        unit: "Unit 1: Functions",
        days: [
          { day: "1.1", videos: [{ title: "Lesson 1.1 — Functions and Function Notation", url: "https://portal.mathmedic.com/lesson-plans/course/Precalculus/unit/1/day/1/video" }] },
          { day: "1.2", videos: [{ title: "Lesson 1.2 — Domain and Range", url: "https://portal.mathmedic.com/lesson-plans/course/Precalculus/unit/1/day/2/video" }] },
          { day: "1.3", videos: [{ title: "Lesson 1.3 — Rates of Change and Graph Behavior", url: "https://portal.mathmedic.com/lesson-plans/course/Precalculus/unit/1/day/3/video" }] },
          { day: "1.4", videos: [{ title: "Lesson 1.4 — Library of Parent Functions", url: "https://portal.mathmedic.com/lesson-plans/course/Precalculus/unit/1/day/4/video" }] },
          { day: "1.5", videos: [{ title: "Lesson 1.5 — Transformations of Functions", url: "https://portal.mathmedic.com/lesson-plans/course/Precalculus/unit/1/day/5/video" }] },
          { day: "1.5 Day 2", videos: [{ title: "Lesson 1.5 Day 2 — Transformations of Functions", url: "https://portal.mathmedic.com/lesson-plans/course/Precalculus/unit/1/day/6/video" }] },
          { day: "1.6", videos: [{ title: "Lesson 1.6 — Even and Odd Functions", url: "https://portal.mathmedic.com/lesson-plans/course/Precalculus/unit/1/day/7/video" }] },
          { day: "1.7", videos: [{ title: "Lesson 1.7 — Building Functions", url: "https://portal.mathmedic.com/lesson-plans/course/Precalculus/unit/1/day/9/video" }] },
          { day: "1.8", videos: [{ title: "Lesson 1.8 — Compositions of Functions", url: "https://portal.mathmedic.com/lesson-plans/course/Precalculus/unit/1/day/10/video" }] },
          { day: "1.9", videos: [{ title: "Lesson 1.9 — Inverse Functions", url: "https://portal.mathmedic.com/lesson-plans/course/Precalculus/unit/1/day/11/video" }] },
          { day: "1.10", videos: [{ title: "Lesson 1.10 — Graphs of Inverse Functions", url: "https://portal.mathmedic.com/lesson-plans/course/Precalculus/unit/1/day/12/video" }] },
          { day: "1.11", videos: [{ title: "Lesson 1.11 — Piecewise Functions", url: "https://portal.mathmedic.com/lesson-plans/course/Precalculus/unit/1/day/13/video" }] }
        ]
      }
    ],

    // ---- Course calendar, planned out in advance unit by unit so students can
    // always see what happened on a day they missed without Mrs. Nield having
    // to log anything day-to-day. Add a new { id, name, schedule } block per
    // unit as it's planned. Each schedule entry:
    // { date: "2026-08-13", type: "lesson" | "homework" | "quiz" | "review" | "test", label: "0.1 — The Cartesian Plane" }
    // NOTE: Aug 18 (Renaissance Testing) and Aug 19 (finishing 0.1) pushed
    // everything from 0.2 onward back by 2 school days. To keep Semester 1
    // Finals on their real fixed dates, Semester 1 Review was trimmed from 5
    // days to 3 to absorb the shift (same fix used for the Lots of
    // Dots/Rainbow Logic insertion at the start of the year).
    units: [
      {
        id: "unit0",
        name: "Unit 0: Prerequisites",
        schedule: [
          { date: "2026-08-13", type: "lesson", label: "Lots of Dots" },
          { date: "2026-08-14", type: "lesson", label: "Rainbow Logic" },
          { date: "2026-08-17", type: "lesson", label: "0.1 — The Cartesian Plane" },
          { date: "2026-08-18", type: "test", label: "Renaissance Testing" },
          { date: "2026-08-19", type: "lesson", label: "0.1 — The Cartesian Plane (finish)" },
          { date: "2026-08-20", type: "lesson", label: "0.2 — Equations of Circles" },
          { date: "2026-08-21", type: "homework", label: "" },
          { date: "2026-08-24", type: "lesson", label: "0.3 — Solving Equations in Multiple Representations" },
          { date: "2026-08-25", type: "lesson", label: "0.4 — Reasoning with Formulas" },
          { date: "2026-08-26", type: "homework", label: "" },
          { date: "2026-08-27", type: "homework", label: "" },
          { date: "2026-08-28", type: "quiz", label: "0.1–0.4" },
          { date: "2026-08-31", type: "lesson", label: "0.5 — Linear Relationships" },
          { date: "2026-09-01", type: "lesson", label: "0.6 — Reasoning with Slope" },
          { date: "2026-09-02", type: "lesson", label: "0.7 — Set Notation" },
          { date: "2026-09-03", type: "homework", label: "" },
          { date: "2026-09-04", type: "review", label: "Unit 0" },
          { date: "2026-09-08", type: "review", label: "Unit 0" },
          { date: "2026-09-09", type: "review", label: "Unit 0" },
          { date: "2026-09-10", type: "test", label: "Unit 0 — Day 1" },
          { date: "2026-09-11", type: "test", label: "Unit 0 — Day 2" }
        ]
      },
      {
        id: "unit1",
        name: "Unit 1: Functions",
        schedule: [
          { date: "2026-09-14", type: "lesson", label: "1.1 — Functions and Function Notation" },
          { date: "2026-09-15", type: "homework", label: "" },
          { date: "2026-09-16", type: "lesson", label: "1.2 — Domain and Range" },
          { date: "2026-09-17", type: "homework", label: "" },
          { date: "2026-09-18", type: "lesson", label: "1.3 — Rates of Change and Graph Behavior" },
          { date: "2026-09-21", type: "homework", label: "" },
          { date: "2026-09-22", type: "lesson", label: "1.4 — Library of Parent Functions" },
          { date: "2026-09-23", type: "homework", label: "" },
          { date: "2026-09-24", type: "lesson", label: "1.5 — Transformations of Functions" },
          { date: "2026-09-28", type: "homework", label: "" },
          { date: "2026-09-29", type: "lesson", label: "1.5 Day 2 — Transformations of Functions" },
          { date: "2026-09-30", type: "homework", label: "" },
          { date: "2026-10-01", type: "lesson", label: "1.6 — Even and Odd Functions" },
          { date: "2026-10-05", type: "review", label: "Quiz prep (1.1–1.6)" },
          { date: "2026-10-06", type: "quiz", label: "1.1–1.6" },
          { date: "2026-10-07", type: "lesson", label: "1.7 — Building Functions" },
          { date: "2026-10-08", type: "homework", label: "" },
          { date: "2026-10-09", type: "lesson", label: "1.8 — Compositions of Functions" },
          { date: "2026-10-13", type: "homework", label: "" },
          { date: "2026-10-14", type: "lesson", label: "1.9 — Inverse Functions" },
          { date: "2026-10-15", type: "homework", label: "" },
          { date: "2026-10-16", type: "lesson", label: "1.10 — Graphs of Inverse Functions" },
          { date: "2026-10-19", type: "homework", label: "" },
          { date: "2026-10-20", type: "lesson", label: "1.11 — Piecewise Functions" },
          { date: "2026-10-21", type: "homework", label: "" },
          { date: "2026-10-22", type: "review", label: "Unit 1" },
          { date: "2026-10-26", type: "test", label: "Unit 1 — Day 1" },
          { date: "2026-10-27", type: "test", label: "Unit 1 — Day 2" },
        ]
      },
      {
        id: "unit2",
        name: "Unit 2: Polynomial and Rational Functions",
        schedule: [
          { date: "2026-10-28", type: "lesson", label: "2.1 — Connecting Quadratics" },
          { date: "2026-10-29", type: "homework", label: "" }
        ]
      },
      {
        id: "unit-piecewise",
        name: "Piecewise Functions Unit 2",
        schedule: [
          { date: "2026-11-02", type: "lesson", label: "Piecewise Functions paper (started in class). Check your answers with the filled-in paper and Answer Key on the Unit Resources tab" },
          { date: "2026-11-03", type: "lesson", label: "Piecewise Functions paper (continued). Check your answers with the filled-in paper and Answer Key on the Unit Resources tab" },
          { date: "2026-11-04", type: "lesson", label: "Practice: vertex form and standard form of quadratics" },
          { date: "2026-11-05", type: "lesson", label: "Piecewise Functions paper (continued). Check your answers with the filled-in paper and Answer Key on the Unit Resources tab" },
          { date: "2026-11-06", type: "lesson", label: "Piecewise Functions paper (continued). Check your answers with the filled-in paper and Answer Key on the Unit Resources tab" }
        ]
      },
      {
        id: "unit2b",
        name: "Unit 2: Polynomial and Rational Functions (continued)",
        schedule: [
          { date: "2026-11-09", type: "homework", label: "" },
          { date: "2026-11-10", type: "quiz", label: "2.1–2.4" },
          { date: "2026-11-11", type: "lesson", label: "2.5 — Factor and Remainder Theorem" },
          { date: "2026-11-12", type: "homework", label: "" },
          { date: "2026-11-16", type: "lesson", label: "2.5 Day 2 — Factor and Remainder Theorem" },
          { date: "2026-11-17", type: "homework", label: "" },
          { date: "2026-11-18", type: "lesson", label: "2.6 — Complex Zeros" },
          { date: "2026-11-19", type: "homework", label: "" },
          { date: "2026-11-20", type: "lesson", label: "2.7 — Connecting Zeros Across Multiple Representations" }
        ]
      },
      {
        id: "factoring",
        name: "Factoring",
        schedule: [
          { date: "2026-11-30", type: "lesson", label: "Factoring using the distributive property" },
          { date: "2026-12-01", type: "lesson", label: "Factoring trinomials when the leading coefficient is 1" },
          { date: "2026-12-01", type: "homework", label: "Find the homework link on the Canvas calendar" },
          { date: "2026-12-02", type: "lesson", label: "Factoring trinomials when the leading coefficient is a number (ax² + bx + c)" },
          { date: "2026-12-02", type: "homework", label: "Find the homework link on the Canvas calendar" },
          { date: "2026-12-03", type: "lesson", label: "Factoring a difference of squares and perfect square trinomials" },
          { date: "2026-12-03", type: "homework", label: "Find the homework link on the Canvas calendar" },
          { date: "2026-12-07", type: "review", label: "Factoring review" },
          { date: "2026-12-07", type: "homework", label: "Assignment completed on campus" },
          { date: "2026-12-08", type: "lesson", label: "Factoring a sum and difference of cubes" },
          { date: "2026-12-09", type: "review", label: "Factoring review" },
          { date: "2026-12-10", type: "test", label: "Factoring test" },
          { date: "2026-12-11", type: "review", label: "TSI review" }
        ]
      },
      {
        id: "semester1-wrapup",
        name: "End of Semester 1",
        schedule: [
          { date: "2026-12-14", type: "test", label: "Practice TSI test" },
          { date: "2026-12-15", type: "review", label: "Review" },
          { date: "2026-12-16", type: "lesson", label: "Roller coasters" },
          { date: "2026-12-17", type: "final", label: "Semester 1 final exam" },
          { date: "2026-12-18", type: "final", label: "Semester 1 final exam" }
        ]
      },
      {
        id: "unit3",
        name: "Unit 3: Exponential and Logarithmic Functions",
        schedule: [
          { date: "2027-01-05", type: "lesson", label: "Unit 3 continues (3.3 onward: Compound Interest and \"e\", Logarithmic Functions, Log Properties, Solving Exponential/Log Equations, Modeling, Review, and Test) — to be scheduled closer to that time" }
        ]
      }
    ],

    // Same format and same 4pm auto-reveal rule as the Honors bellringers above.
    bellringers: [
      { date: "2026-08-13", number: 1, prompt: "f(x) = x" },
      { date: "2026-08-17", number: 2, prompt: "f(x) = -x" },
      { date: "2026-08-18", number: 3, prompt: "f(x) = x - 2" },
      { date: "2026-08-19", number: 4, prompt: "f(x) = -x + 3" },
      { date: "2026-08-20", number: 5, prompt: "f(x) = 2/3 x + 4" },
      { date: "2026-08-24", number: 6, prompt: "f(x) = -3/2 x - 6" },
      { date: "2026-08-25", number: 7, prompt: "f(x) = x/2 - 1" },
      { date: "2026-08-26", number: 8, prompt: "f(x) = -4" },
      { date: "2026-08-27", number: 9, prompt: "2x + 4y = 8" },
      { date: "2026-08-31", number: 10, prompt: "x - y = 6" },
      { date: "2026-09-01", number: 11, prompt: "-3x - 6y = 12" },
      { date: "2026-09-02", number: 12, prompt: "2x - 5y = 10" },
      { date: "2026-09-03", number: 13, prompt: "y = x + 3 ; y = -x + 3" },
      { date: "2026-09-08", number: 14, prompt: "y = -3/2 x + 6 ; y = x - 4" },
      { date: "2026-09-09", number: 15, prompt: "y = 3/4 x + 6 ; 4y - 3x = -12" },
      { date: "2026-09-10", number: 16, prompt: "x + 2y = -2 ; -2x + y = 4" },
      { date: "2026-09-14", number: 17, prompt: "f(x) = x²" },
      { date: "2026-09-15", number: 18, prompt: "f(x) = -x²" },
      { date: "2026-09-16", number: 19, prompt: "f(x) = x² + 4" },
      { date: "2026-09-17", number: 20, prompt: "f(x) = (x + 5)²" },
      { date: "2026-09-21", number: 21, prompt: "f(x) = (x + 2)² - 4" },
      { date: "2026-09-22", number: 22, prompt: "f(x) = -(x + 1)² + 4" },
      { date: "2026-09-23", number: 23, prompt: "f(x) = -5(x - 1)² + 5" },
      { date: "2026-09-24", number: 24, prompt: "f(x) = 1/2 x² - 8" },
      { date: "2026-09-28", number: 25, prompt: "f(x) = -x(x - 8)" },
      { date: "2026-09-29", number: 26, prompt: "f(x) = (x + 3)(x - 3)" },
      { date: "2026-09-30", number: 27, prompt: "f(x) = x² + 8x + 16" },
      { date: "2026-10-01", number: 28, prompt: "f(x) = x² - 6x + 8" },
      { date: "2026-10-05", number: 29, prompt: "f(x) = |x|" },
      { date: "2026-10-06", number: 30, prompt: "f(x) = |x - 3| - 2" },
      { date: "2026-10-07", number: 31, prompt: "f(x) = |x + 4| - 3" },
      { date: "2026-10-08", number: 32, prompt: "f(x) = -|x + 2| + 4" },
      { date: "2026-10-13", number: 33, prompt: "f(x) = -|x - 2| - 3" },
      { date: "2026-10-14", number: 34, prompt: "f(x) = -1/2 |x + 4|" },
      { date: "2026-10-15", number: 35, prompt: "f(x) = 2|x - 3| - 4" },
      { date: "2026-10-19", number: 36, prompt: "f(x) = -4|x - 2| + 4" },
      { date: "2026-10-20", number: 37, prompt: "f(x) = √x" },
      { date: "2026-10-21", number: 38, prompt: "f(x) = -√x" },
      { date: "2026-10-22", number: 39, prompt: "f(x) = √(x - 3)" },
      { date: "2026-10-26", number: 40, prompt: "f(x) = √x + 2" },
      { date: "2026-10-27", number: 41, prompt: "f(x) = -√x - 5" },
      { date: "2026-10-28", number: 42, prompt: "f(x) = √(x + 1) - 1" },
      { date: "2026-10-29", number: 43, prompt: "f(x) = -√(x + 4) + 1" },
      { date: "2026-11-02", number: 44, prompt: "f(x) = 4√x - 4" },
      { date: "2026-11-03", number: 45, prompt: "f(x) = x³" },
      { date: "2026-11-04", number: 46, prompt: "f(x) = -x³" },
      { date: "2026-11-05", number: 47, prompt: "f(x) = -x³ + 8" },
      { date: "2026-11-09", number: 48, prompt: "f(x) = 1/2 x³ - 4" },
      { date: "2026-11-10", number: 49, prompt: "f(x) = 4(x - 2)³" },
      { date: "2026-11-11", number: 50, prompt: "f(x) = x(x - 2)(x + 2)" },
      { date: "2026-11-12", number: 51, prompt: "f(x) = -x(x - 2)(x - 4)" },
      { date: "2026-11-16", number: 52, prompt: "f(x) = x²(x + 3)" },
      { date: "2026-11-17", number: 53, prompt: "f(x) = x⁴" },
      { date: "2026-11-18", number: 54, prompt: "f(x) = -(x + 3)⁴" },
      { date: "2026-11-19", number: 55, prompt: "f(x) = x(x - 1)(x - 2)(x - 3)" },
      { date: "2026-11-30", number: 56, prompt: "f(x) = -x(x + 1)(x + 2)(x + 3)" },
      { date: "2026-12-01", number: 57, prompt: "f(x) = -x²(x + 3)(x - 3)" },
      { date: "2026-12-02", number: 58, prompt: "f(x) = 1/x" },
      { date: "2026-12-03", number: 59, prompt: "f(x) = -1/x" },
      { date: "2026-12-07", number: 60, prompt: "f(x) = 1/(x+2)" },
      { date: "2026-12-08", number: 61, prompt: "f(x) = 1/(x-2)" },
      { date: "2026-12-09", number: 62, prompt: "f(x) = 1/x + 1" },
      { date: "2026-12-10", number: 63, prompt: "f(x) = 1/x - 1" },
      { date: "2026-12-14", number: 64, prompt: "f(x) = 1/(x+2) - 4" },
      { date: "2026-12-15", number: 65, prompt: "f(x) = -1/(x-2) + 4" },
      { date: "2027-01-05", number: 67, prompt: "f(x) = (x-1)/((x-1)(x-5))" },
      { date: "2027-01-06", number: 68, prompt: "f(x) = (x-2)/(x²-4)" },
      { date: "2027-01-07", number: 69, prompt: "f(x) = (x²-5x+6)/(x²-7x+1)" },
      { date: "2027-01-11", number: 70, prompt: "f(x) = 2<sup>x</sup>" },
      { date: "2027-01-12", number: 71, prompt: "f(x) = (1/2)<sup>x</sup>" },
      { date: "2027-01-13", number: 72, prompt: "f(x) = 2<sup>x</sup> + 3" },
      { date: "2027-01-14", number: 73, prompt: "f(x) = 0.01(2)<sup>x</sup>" },
      { date: "2027-01-19", number: 74, prompt: "f(x) = -4(2)<sup>x</sup>" },
      { date: "2027-01-20", number: 75, prompt: "f(x) = -(2)<sup>x</sup> - 4" },
      { date: "2027-01-21", number: 76, prompt: "f(x) = 3<sup>x</sup> + 2" },
      { date: "2027-01-25", number: 77, prompt: "f(x) = 3<sup>x-5</sup> - 1" },
      { date: "2027-01-26", number: 78, prompt: "f(x) = 4<sup>-x</sup> + 4" },
      { date: "2027-01-27", number: 79, prompt: "f(x) = -(5)<sup>x</sup> + 5" },
      { date: "2027-01-28", number: 80, prompt: "f(x) = 10<sup>x</sup>" },
      { date: "2027-02-01", number: 81, prompt: "f(x) = log x" },
      { date: "2027-02-02", number: 82, prompt: "f(x) = log(x - 4)" },
      { date: "2027-02-03", number: 83, prompt: "f(x) = log(x + 5)" },
      { date: "2027-02-04", number: 84, prompt: "f(x) = log(x + 1) - 1" },
      { date: "2027-02-08", number: 85, prompt: "f(x) = -log x" },
      { date: "2027-02-09", number: 86, prompt: "f(x) = -log(x - 5)" },
      { date: "2027-02-10", number: 87, prompt: "f(x) = -log(x + 6) + 1" },
      { date: "2027-02-11", number: 88, prompt: "f(x) = -2log(x + 1)" },
      { date: "2027-02-16", number: 89, prompt: "f(x) = e<sup>x</sup>" },
      { date: "2027-02-17", number: 90, prompt: "f(x) = ln x" },
      { date: "2027-02-18", number: 91, prompt: "f(x) = e<sup>x</sup> + 4" },
      { date: "2027-02-22", number: 92, prompt: "f(x) = ln(x - 4)" },
      { date: "2027-02-23", number: 93, prompt: "f(x) = e<sup>x</sup> - 3" },
      { date: "2027-02-24", number: 94, prompt: "f(x) = ln(x + 3)" },
      { date: "2027-02-25", number: 95, prompt: "f(x) = 5e<sup>x</sup>" },
      { date: "2027-03-01", number: 96, prompt: "f(x) = -4e<sup>x</sup>" },
      { date: "2027-03-02", number: 97, prompt: "f(x) = 6e<sup>-x</sup>" },
      { date: "2027-03-03", number: 98, prompt: "f(x) = ∛x" },
      { date: "2027-03-04", number: 99, prompt: "f(x) = ∛x + 2" },
      { date: "2027-03-08", number: 100, prompt: "f(x) = |∛x| ; g(x) = -|2/x|" },
      { date: "2027-03-09", number: 101, prompt: "f(x) = ∛(x - 8) + 2" },
      { date: "2027-03-10", number: 102, prompt: "f(x) = -∛(x + 2) - 1" },
      { date: "2027-03-11", number: 103, prompt: "f(x) = -2 ∛(x + 3)" },
      { date: "2027-03-22", number: 104, prompt: "f(x) = 1/2 ∛(x + 4) - 1" },
      { date: "2027-03-23", number: 105, prompt: "f(x) = cos(x)" },
      { date: "2027-03-24", number: 106, prompt: "f(x) = -cos(x)" },
      { date: "2027-03-25", number: 107, prompt: "f(x) = cos(x) - 1" },
      { date: "2027-03-29", number: 108, prompt: "f(x) = 3cos(x)" },
      { date: "2027-03-30", number: 109, prompt: "f(x) = -2cos(x)" },
      { date: "2027-03-31", number: 110, prompt: "f(x) = sin(x)" },
      { date: "2027-04-01", number: 111, prompt: "f(x) = sin(x) + 2" },
      { date: "2027-04-05", number: 112, prompt: "f(x) = sin(x + π)" },
      { date: "2027-04-06", number: 113, prompt: "f(x) = sin(x - π) - 2" },
      { date: "2027-04-07", number: 114, prompt: "f(x) = 3sin(2x)" },
      { date: "2027-04-08", number: 115, prompt: "f(x) = 4sin(x) ; g(x) = -4sin(x)" },
      { date: "2027-04-12", number: 116, prompt: "f(x) = tan(x)" },
      { date: "2027-04-13", number: 117, prompt: "f(x) = -tan(x)" },
      { date: "2027-04-14", number: 118, prompt: "f(x) = tan(x/2)" },
      { date: "2027-04-15", number: 119, prompt: "f(x) = tan(2x)" },
      { date: "2027-04-19", number: 120, prompt: "f(x) = tan(x - π/2)" },
      { date: "2027-04-20", number: 121, prompt: "y = √(25-(x+5)²) ; y = √(25-(x-5)²) ; y = x - 10, 0≥x≥10 ; y = -x - 10, -10≥x≥0" },
      { date: "2027-04-21", number: 122, prompt: "f(r) = 2 · π · r, r > 0" },
      { date: "2027-04-22", number: 123, prompt: "f(r) = π · r², r > 0" },
      { date: "2027-04-26", number: 124, prompt: "f(r) = 4/3 · π · r³, r > 0" },
      { date: "2027-04-27", number: 125, prompt: "y = 3/2 x + 6 ; y = 2 - x/2" },
      { date: "2027-04-28", number: 126, prompt: "f(x) = 2x² + 3x - 5" },
      { date: "2027-04-29", number: 127, prompt: "f(x) = x³ - 1" },
      { date: "2027-05-03", number: 128, prompt: "f(x) = x(x - 1)(x + 2)(x - 3)" },
      { date: "2027-05-04", number: 129, prompt: "f(x) = -8(1/2)<sup>x</sup>" },
      { date: "2027-05-05", number: 130, prompt: "f(x) = 8(1/2)<sup>-x</sup>" },
    ]
  },

  apcalc: {
    message: "Unit resources are posted below as they're ready — more units coming as the year progresses.",

    // Short-lived notice shown at the top of the AP Calc page — disappears
    // on its own once "showUntil" passes, so no need to remember to remove it.
    announcement: {
      text: "Blue Paper — Video Comparison: Straight-Line Motion (4.2) is due Thursday, Oct 22, at the start of class. <a href=\"files/AP_Calc_Video_Comparison_Straight_Line_Motion_Blue_Paper.docx\" target=\"_blank\" rel=\"noopener\">Click here to download the Blue Paper</a>",
      showUntil: "2026-10-22"
    },

    // ---- Day-by-day course calendar, same idea as the Precalc tab: add a new
    // { date, type, label } entry as you go. AP Calc has no bellringers, so
    // "What Did I Miss?" below only combines dailyLog + boardWork. ----
    // Full-year tentative pacing plan (from Calculus_Pacing_Plan_2026-2027_DRAFT.docx).
    // Lesson numbers here (1.1, 2.9, 6.12, ...) are the textbook/homework lesson
    // numbers used for day-to-day pacing — NOT the AP CED topic numbers (1.1-1.16
    // etc.) used in the Unit Resources / Guided Notes / DeltaMath crosswalk below.
    // One row was flagged from the draft review: Sep 14 (test date conflict
    // resolved by moving the 2.4 review here). Jan 5 is now confirmed: 6.1 is the
    // first day back.
    courseCalendar: [
      {
        id: "sw1", name: "1st Six Weeks (Aug 13 – Sep 18)",
        schedule: [
          { date: "2026-08-13", type: "note", label: "First day of school" },
          { date: "2026-08-14", type: "lesson", label: "1.1" },
          { date: "2026-08-17", type: "lesson", label: "1.2" },
          { date: "2026-08-18", type: "review", label: "Review" },
          { date: "2026-08-19", type: "lesson", label: "1.5" },
          { date: "2026-08-20", type: "lesson", label: "1.6" },
          { date: "2026-08-21", type: "lesson", label: "1.7" },
          { date: "2026-08-24", type: "review", label: "Review" },
          { date: "2026-08-25", type: "lesson", label: "1.8" },
          { date: "2026-08-26", type: "lesson", label: "1.9" },
          { date: "2026-08-27", type: "lesson", label: "1.3" },
          { date: "2026-08-28", type: "lesson", label: "1.4" },
          { date: "2026-08-31", type: "review", label: "Review" },
          { date: "2026-09-01", type: "review", label: "Review + turn in homework" },
          { date: "2026-09-02", type: "frq", label: "FRQ — due at the start of the period" },
          { date: "2026-09-03", type: "test", label: "Test — turn in your study guide and multiple choice questions at the start of the period" },
          { date: "2026-09-04", type: "review", label: "Review" },
          { date: "2026-09-07", type: "no-school", label: "No school" },
          { date: "2026-09-08", type: "lesson", label: "2.1" },
          { date: "2026-09-09", type: "lesson", label: "2.2" },
          { date: "2026-09-10", type: "lesson", label: "2.2" },
          { date: "2026-09-11", type: "lesson", label: "2.3" },
          { date: "2026-09-14", type: "lesson", label: "2.4" },
          { date: "2026-09-15", type: "lesson", label: "2.5" },
          { date: "2026-09-16", type: "lesson", label: "2.6" },
          { date: "2026-09-17", type: "homework", label: "Homework day — 2.1–2.7" },
          { date: "2026-09-18", type: "lesson", label: "2.8 — End of 1st six weeks" }
        ]
      },
      {
        id: "sw2", name: "2nd Six Weeks (Sep 22 – Oct 30)",
        schedule: [
          { date: "2026-09-22", type: "lesson", label: "2.9 — Start of 2nd six weeks" },
          { date: "2026-09-23", type: "review", label: "Review + turn in homework" },
          { date: "2026-09-24", type: "frq", label: "FRQ — due at the start of the period" },
          { date: "2026-09-25", type: "no-school", label: "No students" },
          { date: "2026-09-28", type: "test", label: "Test — turn in your study guide and multiple choice questions at the start of the period" },
          { date: "2026-09-29", type: "review", label: "Test review" },
          { date: "2026-09-30", type: "lesson", label: "3.1" },
          { date: "2026-10-01", type: "review", label: "Review" },
          { date: "2026-10-02", type: "no-school", label: "No school" },
          { date: "2026-10-05", type: "review", label: "Review" },
          { date: "2026-10-06", type: "lesson", label: "3.2" },
          { date: "2026-10-07", type: "lesson", label: "Work day" },
          { date: "2026-10-08", type: "lesson", label: "3.3" },
          { date: "2026-10-09", type: "lesson", label: "3.4" },
          { date: "2026-10-12", type: "no-school", label: "No school" },
          { date: "2026-10-13", type: "lesson", label: "3.5" },
          { date: "2026-10-14", type: "review", label: "Review + turn in homework" },
          { date: "2026-10-15", type: "frq", label: "FRQ — due at the start of the period" },
          { date: "2026-10-16", type: "test", label: "Test — turn in your study guide and multiple choice questions at the start of the period" },
          { date: "2026-10-19", type: "review", label: "Review" },
          { date: "2026-10-20", type: "lesson", label: "4.1" },
          { date: "2026-10-21", type: "lesson", label: "4.2" },
          { date: "2026-10-22", type: "lesson", label: "4.1 and 4.2 practice — Blue Paper (video comparison) due at the start of class" },
          { date: "2026-10-23", type: "no-school", label: "No school" },
          { date: "2026-10-26", type: "lesson", label: "4.3" },
          { date: "2026-10-27", type: "lesson", label: "4.4" },
          { date: "2026-10-28", type: "lesson", label: "4.5" },
          { date: "2026-10-29", type: "lesson", label: "4.6" },
          { date: "2026-10-30", type: "no-school", label: "No school (end of 2nd six weeks)" }
        ]
      },
      {
        id: "sw3", name: "3rd Six Weeks (Nov 2 – Dec 18, incl. Final Exam)",
        schedule: [
          { date: "2026-11-02", type: "lesson", label: "4.7 — Start of 3rd six weeks" },
          { date: "2026-11-03", type: "review", label: "Unit 4 review and Deriver's License test practice (band is out for state)" },
          { date: "2026-11-04", type: "review", label: "Unit 4 review and Deriver's License test practice (band is out for state)" },
          { date: "2026-11-05", type: "review", label: "Unit 4 review and Deriver's License test practice (band is out for state)" },
          { date: "2026-11-06", type: "review", label: "Review the unit + turn in homework" },
          { date: "2026-11-09", type: "frq", label: "FRQ day — FRQs are due at the start of the period" },
          { date: "2026-11-10", type: "test", label: "Test — turn in your multiple choice questions at the start of the period" },
          { date: "2026-11-11", type: "review", label: "Review" },
          { date: "2026-11-12", type: "lesson", label: "5.1" },
          { date: "2026-11-13", type: "no-school", label: "No school" },
          { date: "2026-11-16", type: "lesson", label: "5.2" },
          { date: "2026-11-17", type: "lesson", label: "5.3" },
          { date: "2026-11-18", type: "lesson", label: "5.4" },
          { date: "2026-11-19", type: "lesson", label: "5.5" },
          { date: "2026-11-20", type: "lesson", label: "5.6" },
          { date: "2026-11-23", type: "no-school", label: "Thanksgiving break (Nov 23–27)" },
          { date: "2026-11-30", type: "review", label: "Review + spin the homework wheel" },
          { date: "2026-12-01", type: "quiz", label: "Mid-unit quiz" },
          { date: "2026-12-02", type: "lesson", label: "5.7" },
          { date: "2026-12-03", type: "lesson", label: "5.8" },
          { date: "2026-12-04", type: "no-school", label: "No school" },
          { date: "2026-12-07", type: "lesson", label: "5.9" },
          { date: "2026-12-08", type: "lesson", label: "5.10" },
          { date: "2026-12-09", type: "lesson", label: "5.11" },
          { date: "2026-12-10", type: "lesson", label: "5.12" },
          { date: "2026-12-11", type: "review", label: "Review + the second half of the unit is due" },
          { date: "2026-12-14", type: "frq", label: "FRQ day — FRQs are due at the start of the period" },
          { date: "2026-12-15", type: "test", label: "Test — turn in your multiple choice questions at the start of the period" },
          { date: "2026-12-16", type: "review", label: "Review" },
          { date: "2026-12-17", type: "final", label: "End of 3rd six weeks / Final exam" },
          { date: "2026-12-18", type: "final", label: "Final exam" },
          { date: "2026-12-21", type: "no-school", label: "Christmas break begins (Dec 21 – Jan 4)" }
        ]
      },
      {
        id: "sw4", name: "4th Six Weeks (Jan 5 – Feb 11)",
        schedule: [
          { date: "2027-01-05", type: "lesson", label: "6.1 — First day back" },
          { date: "2027-01-06", type: "lesson", label: "6.2" },
          { date: "2027-01-07", type: "lesson", label: "6.3" },
          { date: "2027-01-08", type: "lesson", label: "6.4" },
          { date: "2027-01-11", type: "lesson", label: "6.5" },
          { date: "2027-01-12", type: "lesson", label: "6.6" },
          { date: "2027-01-13", type: "lesson", label: "6.7" },
          { date: "2027-01-14", type: "lesson", label: "6.8" },
          { date: "2027-01-15", type: "no-school", label: "No school" },
          { date: "2027-01-18", type: "no-school", label: "No school" },
          { date: "2027-01-19", type: "lesson", label: "6.9" },
          { date: "2027-01-20", type: "lesson", label: "6.10" },
          { date: "2027-01-21", type: "review", label: "Review" },
          { date: "2027-01-22", type: "lesson", label: "6.11" },
          { date: "2027-01-25", type: "lesson", label: "6.12" },
          { date: "2027-01-26", type: "review", label: "Review + turn in homework" },
          { date: "2027-01-27", type: "frq", label: "FRQ — due at the start of the period" },
          { date: "2027-01-28", type: "test", label: "Test — turn in your study guide and multiple choice questions at the start of the period" },
          { date: "2027-01-29", type: "no-school", label: "No students" },
          { date: "2027-02-01", type: "review", label: "Test review" },
          { date: "2027-02-02", type: "lesson", label: "8.1" },
          { date: "2027-02-03", type: "lesson", label: "8.2" },
          { date: "2027-02-04", type: "lesson", label: "8.3" },
          { date: "2027-02-05", type: "review", label: "Review" },
          { date: "2027-02-08", type: "lesson", label: "8.4" },
          { date: "2027-02-09", type: "lesson", label: "8.5" },
          { date: "2027-02-10", type: "review", label: "Review" },
          { date: "2027-02-11", type: "lesson", label: "8.6 — End of 4th six weeks" },
          { date: "2027-02-12", type: "no-school", label: "No students" },
          { date: "2027-02-15", type: "no-school", label: "No students" }
        ]
      },
      {
        id: "sw5", name: "5th Six Weeks (Feb 16 – Apr 1)",
        schedule: [
          { date: "2027-02-16", type: "review", label: "Review — Start of 5th six weeks" },
          { date: "2027-02-17", type: "lesson", label: "8.7" },
          { date: "2027-02-18", type: "lesson", label: "8.8" },
          { date: "2027-02-19", type: "review", label: "Review + homework due" },
          { date: "2027-02-22", type: "frq", label: "FRQ — due at the start of the period" },
          { date: "2027-02-23", type: "test", label: "Test — turn in your study guide and multiple choice questions at the start of the period" },
          { date: "2027-02-24", type: "review", label: "Test review" },
          { date: "2027-02-25", type: "review", label: "Review day (ACT testing on campus)" },
          { date: "2027-02-26", type: "no-school", label: "No students" },
          { date: "2027-03-01", type: "lesson", label: "7.1" },
          { date: "2027-03-02", type: "lesson", label: "7.2" },
          { date: "2027-03-03", type: "lesson", label: "7.3" },
          { date: "2027-03-04", type: "lesson", label: "7.4" },
          { date: "2027-03-05", type: "lesson", label: "7.5" },
          { date: "2027-03-08", type: "review", label: "Review + turn in homework" },
          { date: "2027-03-09", type: "frq", label: "FRQ — due at the start of the period" },
          { date: "2027-03-10", type: "test", label: "Test — turn in your study guide and multiple choice questions at the start of the period" },
          { date: "2027-03-11", type: "note", label: "Pi Day" },
          { date: "2027-03-12", type: "no-school", label: "Spring break begins (Mar 12–19)" },
          { date: "2027-03-15", type: "no-school", label: "Spring break" },
          { date: "2027-03-16", type: "no-school", label: "Spring break" },
          { date: "2027-03-17", type: "no-school", label: "Spring break" },
          { date: "2027-03-18", type: "no-school", label: "Spring break" },
          { date: "2027-03-19", type: "no-school", label: "Spring break" },
          // Content ends with Unit 7. Every class day from here to the AP exam is
          // "Review" until Mrs. Nield fills in the daily plan closer to the time.
          { date: "2027-03-22", type: "review", label: "Review" },
          { date: "2027-03-23", type: "review", label: "Review" },
          { date: "2027-03-24", type: "note", label: "AP Calculus practice exam — 8 a.m. in the school library. 3rd and 5th period students are in the library for periods 1–5, so there is no class" },
          { date: "2027-03-25", type: "review", label: "Review" },
          { date: "2027-03-26", type: "no-school", label: "No school" },
          { date: "2027-03-29", type: "review", label: "Review" },
          { date: "2027-03-30", type: "review", label: "Review" },
          { date: "2027-03-31", type: "review", label: "Review" },
          { date: "2027-04-01", type: "review", label: "Review — End of 5th six weeks" }
        ]
      },
      {
        id: "sw6", name: "6th Six Weeks (Apr 5 – May 20)",
        schedule: [
          { date: "2027-04-02", type: "no-school", label: "No students (teacher work day)" },
          { date: "2027-04-05", type: "review", label: "Review — Start of 6th six weeks" },
          { date: "2027-04-06", type: "review", label: "Review" },
          { date: "2027-04-07", type: "review", label: "Review" },
          { date: "2027-04-08", type: "review", label: "Review" },
          { date: "2027-04-09", type: "no-school", label: "No school" },
          { date: "2027-04-12", type: "review", label: "Review" },
          { date: "2027-04-13", type: "review", label: "Review" },
          { date: "2027-04-14", type: "review", label: "Review" },
          { date: "2027-04-15", type: "review", label: "Review" },
          { date: "2027-04-16", type: "review", label: "Review" },
          { date: "2027-04-19", type: "review", label: "Review" },
          { date: "2027-04-20", type: "review", label: "Review" },
          { date: "2027-04-21", type: "review", label: "Review" },
          { date: "2027-04-22", type: "review", label: "Review" },
          { date: "2027-04-23", type: "review", label: "Review" },
          { date: "2027-04-26", type: "note", label: "AP Calculus practice exam — 8 a.m. in the school library. 3rd and 5th period students are in the library for periods 1–5, so there is no class" },
          { date: "2027-04-27", type: "review", label: "Review" },
          { date: "2027-04-28", type: "review", label: "Review" },
          { date: "2027-04-29", type: "review", label: "Review" },
          { date: "2027-04-30", type: "review", label: "Review" },
          { date: "2027-05-03", type: "review", label: "Review" },
          { date: "2027-05-04", type: "review", label: "Review" },
          { date: "2027-05-05", type: "review", label: "Review" },
          { date: "2027-05-06", type: "review", label: "Review" },
          { date: "2027-05-07", type: "no-school", label: "Bad weather make-up day (only if needed)" },
          { date: "2027-05-10", type: "note", label: "AP Calculus AB Exam — 8 a.m. in the school library. 3rd and 5th period students are in the library for periods 1–5, so there is no class" },
          { date: "2027-05-11", type: "note", label: "In class: we will watch Calculus the Musical" },
          { date: "2027-05-12", type: "note", label: "In class: we will watch Calculus the Musical" },
          { date: "2027-05-14", type: "no-school", label: "Bad weather make-up day (only if needed)" },
          { date: "2027-05-20", type: "note", label: "Last day of school" }
        ]
      }
    ],

    // ---- Daily log: tag each class day with a short description of what was
    // covered. Powers "What Did I Miss?" below (combined with board work). ----
    // { date: "2026-08-14", label: "1.1 — Rates of Change" }
    // Add "period: '3rd'" or "period: '5th'" only on a day the two sections
    // diverge — omit it (as below) when both periods do the same thing.
    dailyLog: [
      { date: "2026-08-14", period: "5th", label: "1.1 — Rates of Change" },
      { date: "2026-08-14", period: "3rd", label: "Review — senior meeting ran long, had to pick up computers" },
      { date: "2026-08-17", period: "3rd", label: "1.1" },
      { date: "2026-08-17", period: "5th", label: "1.2 — up to Example 3" },
      { date: "2026-08-18", period: "3rd", label: "1.2 — first section of notes" },
      { date: "2026-08-18", period: "5th", label: "1.2 — notes finished" },
      { date: "2026-08-19", period: "3rd", label: "1.2 — through Example 4 (Example 5 will be tomorrow's bellringer)" },
      { date: "2026-08-19", period: "5th", label: "Practice with limits (1.2–1.4)" },
      { date: "2026-08-20", period: "3rd", label: "Finished 1.2 — homework due, did 2 limit activities in class" },
      { date: "2026-08-20", period: "5th", label: "Started 1.5" },
      { date: "2026-08-21", period: "3rd", label: "Limit labs" },
      { date: "2026-08-21", period: "5th", label: "Finished the 1.5–1.7 notes — homework assigned, skip #6 and #8" },
      { date: "2026-08-24", period: "3rd", label: "Did 1.5 homework in class — tonight: finish 1.5 homework, fill in the notes packet" },
      { date: "2026-08-24", period: "5th", label: "Notes for 1.8 and 1.9 — tonight: homework 1.6" },
      { date: "2026-08-25", period: "3rd", label: "Went over notes 1.8 and 1.9 — working on homework 1.6, skipping #6 and #8" },
      { date: "2026-08-25", period: "5th", label: "Went over notes 1.10 — working on homework 1.7" },
      { date: "2026-08-26", period: "3rd", label: "Went over notes 1.10–1.13 — homework: 1.7 (#1,2,5,9,10) and 1.8 (#1,2,3,5,10)" },
      { date: "2026-08-26", period: "5th", label: "Finished Continuity, did notes 1.16 — homework: 1.8 (#1,2,3,5,10) and 1.9 (#1,3,6,7,9,10)" },
      { date: "2026-08-27", period: "3rd", label: "Went over notes 1.16 (Intermediate Value Theorem) — working on homework 1.9" },
      { date: "2026-08-27", period: "5th", label: "Went over notes 1.14 and 1.15 — working on homework 1.3 tonight" },
      { date: "2026-08-28", period: "3rd", label: "Finished 1.14–1.15 — homework: 1.3 (#1,3,4,9,10) and 1.4 (#1,3,7,9,10)" },
      { date: "2026-08-28", period: "5th", label: "Finished 1.14–1.15 — homework: 1.4 (#1,3,7,9,10)" },
      { date: "2026-09-01", period: "3rd", label: "Unit 1 review — tonight: complete the 3 released FRQs from College Board, due when they walk into class tomorrow" },
      { date: "2026-09-01", period: "5th", label: "Unit 1 review — tonight: complete the 3 released FRQs from College Board, due when they walk into class tomorrow" },
      { date: "2026-09-02", period: "3rd", label: "Turned in the 3 released FRQs from College Board" },
      { date: "2026-09-02", period: "5th", label: "Turned in the 3 released FRQs from College Board" },
      { date: "2026-09-03", period: "3rd", label: "Unit 1 Test" },
      { date: "2026-09-03", period: "5th", label: "Unit 1 Test" },
      { date: "2026-09-04", period: "3rd", label: "Review" },
      { date: "2026-09-04", period: "5th", label: "Review" },
      { date: "2026-09-08", period: "3rd", label: "Notes 2.1 — Defining Average and Instantaneous Rate of Change at a Point" },
      { date: "2026-09-08", period: "5th", label: "Notes 2.1 — Defining Average and Instantaneous Rate of Change at a Point" },
      { date: "2026-09-09", period: "3rd", label: "Notes 2.2 — Defining the Derivative of a Function and Using Derivative Notation" },
      { date: "2026-09-09", period: "5th", label: "Notes 2.2 — Defining the Derivative of a Function and Using Derivative Notation" },
      { date: "2026-09-10", period: "3rd", label: "Finished notes 2.2 — doing homework 2.2 tonight" },
      { date: "2026-09-10", period: "5th", label: "Finished notes 2.2 — doing homework 2.2 tonight" },
      { date: "2026-09-11", period: "3rd", label: "Notes 2.3 — Estimating Derivatives of a Function at a Point" },
      { date: "2026-09-11", period: "5th", label: "Notes 2.3 — Estimating Derivatives of a Function at a Point" },
      { date: "2026-09-14", period: "3rd", label: "Notes 2.4 — Connecting Differentiability and Continuity" },
      { date: "2026-09-14", period: "5th", label: "Notes 2.4 — Connecting Differentiability and Continuity" },
      { date: "2026-09-15", period: "3rd", label: "Finished 2.4 — Connecting Differentiability and Continuity" },
      { date: "2026-09-15", period: "5th", label: "Finished 2.4 — Connecting Differentiability and Continuity" },
      { date: "2026-09-16", period: "3rd", label: "Covered 2.5 and 2.6" },
      { date: "2026-09-16", period: "5th", label: "Covered 2.5, 2.6, and 2.7" },
      { date: "2026-09-17", period: "3rd", label: "Homework day — worked on homework for 2.1–2.7" },
      { date: "2026-09-17", period: "5th", label: "Homework day — worked on homework for 2.1–2.7" },
      { date: "2026-09-18", period: "3rd", label: "Gimkit review game — finished covering all Unit 2 material" },
      { date: "2026-09-18", period: "5th", label: "Gimkit review game — finished covering all Unit 2 material" },
      { date: "2026-09-21", period: "3rd", label: "Review" },
      { date: "2026-09-21", period: "5th", label: "Review" },
      { date: "2026-09-24", period: "3rd", label: "Turned in the FRQ" },
      { date: "2026-09-24", period: "5th", label: "Turned in the FRQ" },
      { date: "2026-09-28", period: "3rd", label: "Unit 2 Test" },
      { date: "2026-09-28", period: "5th", label: "Unit 2 Test" },
      { date: "2026-09-29", period: "3rd", label: "Reviewed the test" },
      { date: "2026-09-29", period: "5th", label: "Reviewed the test" },
      { date: "2026-09-30", period: "3rd", label: "Covered the first part of 3.1 — practice the \"Practice\" section of tonight's homework" },
      { date: "2026-09-30", period: "5th", label: "Covered the first part of 3.1 — practice the \"Practice\" section of tonight's homework" },
      { date: "2026-10-01", period: "3rd", label: "Finished 3.1 — Blooket and \"Deriver's License\" derivative practice quizzes" },
      { date: "2026-10-01", period: "5th", label: "Finished 3.1 — Blooket and \"Deriver's License\" derivative practice quizzes" },
      { date: "2026-10-05", period: "3rd", label: "Started the notes for 3.2 — homework 3.2 tonight" },
      { date: "2026-10-05", period: "5th", label: "Did all the notes for 3.2 — homework 3.2 tonight" },
      { date: "2026-10-06", period: "3rd", label: "Finished 3.2 and started the notes for 3.3" },
      { date: "2026-10-06", period: "5th", label: "Finished 3.3" },
      { date: "2026-10-08", label: "3.4" },
      { date: "2026-10-09", label: "3.5 and \"Deriver's License\" derivative practice quizzes" },
      { date: "2026-10-13", label: "3.6" },
      { date: "2026-10-14", label: "Unit 3 review — turned in homework" },
      { date: "2026-10-15", label: "Did the FRQs" },
      { date: "2026-10-16", label: "Unit 3 test — turned in multiple choice questions" },
      { date: "2026-10-19", label: "Review" },
      { date: "2026-10-20", label: "4.1 — Blue Paper assigned: video comparison on straight-line motion (due Thursday 10/22)" },
      { date: "2026-10-21", label: "4.2" },
      { date: "2026-10-22", label: "4.1 and 4.2 practice — Blue Paper turned in" },
      { date: "2026-10-26", label: "4.3" },
      { date: "2026-10-27", label: "4.4" },
      { date: "2026-10-28", label: "4.5" },
      { date: "2026-10-29", label: "4.6" },
      { date: "2026-11-02", label: "4.7" },
      { date: "2026-11-04", label: "Deriver's License practice" },
      { date: "2026-08-31", period: "3rd", label: "Unit 1 review" },
      { date: "2026-08-31", period: "5th", label: "Unit 1 review" }
    ],

    // ---- Board work photos, same format as the other courses. Add
    // "period: '3rd'" or "period: '5th'" the same way as dailyLog above when
    // needed. ----
    // { date: "2026-08-14", caption: "...", image: "images/board/filename.jpg" }
    boardWork: [
      { date: "2026-09-01", caption: "Unit 1 review — sketch-a-function limit graphs", image: "images/board/2026-09-01_limit-sketch-graph1.jpg" },
      { date: "2026-09-01", caption: "Unit 1 review — sketch-a-function limit graphs", image: "images/board/2026-09-01_limit-sketch-graph2.jpg" },
      { date: "2026-09-01", caption: "Unit 1 review — sketch-a-function limit graphs", image: "images/board/2026-09-01_limit-sketch-graph3.jpg" },
      { date: "2026-09-01", caption: "Unit 1 review — sketch-a-function limit graphs", image: "images/board/2026-09-01_limit-sketch-graph4.jpg" },
      { date: "2026-09-01", caption: "Unit 1 review — sketch-a-function limit graphs", image: "images/board/2026-09-01_limit-sketch-graph5.jpg" },
      { date: "2026-09-01", caption: "Unit 1 review — sketch-a-function limit graphs", image: "images/board/2026-09-01_limit-sketch-graph6.jpg" },
      { date: "2026-09-01", caption: "Unit 1 review — sketch-a-function limit graphs", image: "images/board/2026-09-01_limit-sketch-graph7.jpg" },
      { date: "2026-09-01", caption: "Unit 1 review — sketch-a-function limit graphs", image: "images/board/2026-09-01_limit-sketch-graph8.jpg" },
      { date: "2026-09-01", caption: "Unit 1 review — sketch-a-function limit graphs", image: "images/board/2026-09-01_limit-sketch-graph9.jpg" }
    ],

    // ---- Unit 1 videos, from calculus.flippedmath.com (Version 1), grouped
    // to match the same day-by-day pacing as the Course Calendar above. ----
    unitVideos: [
      {
        unit: "Unit 1: Limits and Continuity",
        days: [
          {
            day: "1.1",
            videos: [
              { title: "1.1 — Can Change Occur at an Instant?", url: "https://calculus.flippedmath.com/11-can-change-occur-at-an-instant.html" }
            ],
            deltamath: [
              { label: "1.1 Change at an Instant", url: "https://www.deltamath.com/app/assignment/33425146" }
            ]
          },
          {
            day: "1.2–1.4",
            videos: [
              { title: "1.2 — Defining Limits and Using Limit Notation", url: "https://calculus.flippedmath.com/12-defining-limits-and-using-limit-notation.html" },
              { title: "1.3 — Limit Values from Graphs", url: "https://calculus.flippedmath.com/13-limit-values-from-graphs.html" },
              { title: "1.4 — Limit Values from Tables", url: "https://calculus.flippedmath.com/14-limit-values-from-tables.html" },
              { title: "2nd Half of Notes", url: "https://youtu.be/_kY2KezX7nQ" }
            ],
            deltamath: [
              { label: "1.2 Defining Limits", url: "https://www.deltamath.com/app/assignment/33425147" }
            ]
          },
          {
            day: "1.5–1.7",
            videos: [
              { title: "1.5 — Determining Limits Using Algebraic Properties", url: "https://calculus.flippedmath.com/15-determining-limits-using-algebraic-properties.html" },
              { title: "1.6 — Determining Limits Using Algebraic Manipulation", url: "https://calculus.flippedmath.com/16-determining-limits-using-algebraic-manipulation.html" },
              { title: "1.7 — Selecting Procedures for Determining Limits", url: "https://calculus.flippedmath.com/17-selecting-procedures-for-determining-limits.html" },
              { title: "1st Half of Class Notes", url: "https://youtu.be/kDjTMBciNAQ" },
              { title: "2nd Half of Class Notes", url: "https://youtu.be/jMqEb4mA5yc" }
            ],
            deltamath: [
              { label: "1.5 Tools for Evaluating Limits Analytically", url: "https://www.deltamath.com/app/assignment/33425152" }
            ]
          },
          {
            day: "1.8–1.9",
            videos: [
              { title: "1.8 — Determining Limits Using the Squeeze Theorem", url: "https://calculus.flippedmath.com/18-determining-limits-using-the-squeeze-theorem.html" },
              { title: "1.9 — Connecting Multiple Representations of Limits", url: "https://calculus.flippedmath.com/19-connecting-multiple-representations-of-limits.html" },
              { title: "Class Notes", url: "https://youtu.be/_lcAf6He04I" }
            ],
            deltamath: [
              { label: "1.6 The Squeeze Theorem", url: "https://www.deltamath.com/app/assignment/33425153" }
            ]
          },
          {
            day: "1.10–1.13, 1.16",
            videos: [
              { title: "1.10 — Exploring Types of Discontinuities", url: "https://calculus.flippedmath.com/110-exploring-types-of-discontinuities.html" },
              { title: "1.11 — Defining Continuity at a Point", url: "https://calculus.flippedmath.com/111-defining-continuity-at-a-point.html" },
              { title: "1.12 — Confirming Continuity Over an Interval", url: "https://calculus.flippedmath.com/112-confirming-continuity-over-an-interval.html" },
              { title: "1.13 — Removing Discontinuities", url: "https://calculus.flippedmath.com/113-removing-discontinuities.html" },
              { title: "1.16 — Intermediate Value Theorem", url: "https://calculus.flippedmath.com/116-intermediate-value-theorem.html" }
            ],
            deltamath: [
              { label: "1.7 Continuity and Discontinuity", url: "https://www.deltamath.com/app/assignment/33425154" },
              { label: "1.8 Removing Discontinuities", url: "https://www.deltamath.com/app/assignment/33425155" },
              { label: "1.9 the Intermediate Value Theorem", url: "https://www.deltamath.com/app/assignment/33425156" }
            ]
          },
          {
            day: "1.14–1.15",
            videos: [
              { title: "1.14 — Infinite Limits and Vertical Asymptotes", url: "https://calculus.flippedmath.com/114-infinite-limits-and-vertical-asymptotes.html" },
              { title: "1.15 — Limits at Infinity and Horizontal Asymptotes", url: "https://calculus.flippedmath.com/115-limits-at-infinity-and-horizontal-asymptotes.html" }
            ],
            deltamath: [
              { label: "1.4 Limits at Infinity", url: "https://www.deltamath.com/app/assignment/33425151" }
            ]
          },
          {
            day: "Mid-Unit 1 Review",
            videos: [
              { title: "Mid-Unit 1 Review", url: "https://calculus.flippedmath.com/mid-unit-1-review.html" }
            ]
          },
          {
            day: "Unit 1 Review",
            videos: [
              { title: "Unit 1 Review", url: "https://youtu.be/d7jI8OXhSVw" }
            ]
          }
        ]
      },
      {
        unit: "Unit 2: Differentiation (Definition and Basic Rules)",
        days: [
          {
            day: "2.1–2.2",
            videos: [
              { title: "2.1 — Defining Average and Instantaneous Rate of Change at a Point", url: "https://calculus.flippedmath.com/21-defining-average-and-instantaneous-rate-of-change-at-a-point.html" },
              { title: "2.2 — Defining the Derivative of a Function and Using Derivative Notation", url: "https://calculus.flippedmath.com/22-defining-the-derivative-of-a-function-and-using-derivative-notation.html" },
              { title: "Class Notes", url: "https://youtu.be/lTx1vapl5D4" }
            ],
            deltamath: [
              { label: "2.1", url: "https://www.deltamath.com/app/assignment/33766210" },
              { label: "2.2", url: "https://www.deltamath.com/app/assignment/33766221" }
            ]
          },
          {
            day: "2.3",
            videos: [
              { title: "2.3 — Estimating Derivatives of a Function at a Point", url: "https://calculus.flippedmath.com/23-estimating-derivatives-of-a-function-at-a-point.html" },
              { title: "Class Notes", url: "https://youtu.be/mRuXtB2LTVY" }
            ],
            deltamath: [
              { label: "2.3", url: "https://www.deltamath.com/app/assignment/33766197" }
            ]
          },
          {
            day: "2.4",
            videos: [
              { title: "2.4 — Connecting Differentiability and Continuity", url: "https://calculus.flippedmath.com/24-connecting-differentiability-and-continuity.html" },
              { title: "Class Notes", url: "https://youtu.be/5Ujpv5Tt56s" }
            ],
            deltamath: [
              { label: "2.4", url: "https://www.deltamath.com/app/assignment/33766175" }
            ]
          },
          {
            day: "2.5–2.6",
            videos: [
              { title: "2.5 — Applying the Power Rule", url: "https://calculus.flippedmath.com/25-applying-the-power-rule.html" },
              { title: "2.6 — Derivative Rules: Constant, Sum, Difference, and Constant Multiple", url: "https://calculus.flippedmath.com/26-derivative-rules-constant-sum-difference-and-constant-multiple.html" }
            ],
            deltamath: [
              { label: "2.5", url: "https://www.deltamath.com/app/assignment/33766164" }
            ]
          },
          {
            day: "2.7–2.8",
            videos: [
              { title: "2.7 — Derivatives of cos(x), sin(x), e^x, and ln(x)", url: "https://calculus.flippedmath.com/27-derivatives-of-cosx-sinx-ex-and-lnx.html" },
              { title: "2.8 — The Product Rule", url: "https://calculus.flippedmath.com/28-the-product-rule.html" }
            ],
            deltamath: [
              { label: "2.7", url: "https://www.deltamath.com/app/assignment/33766155" },
              { label: "2.8", url: "https://www.deltamath.com/app/assignment/33766137" }
            ]
          },
          {
            day: "2.9–2.10",
            videos: [
              { title: "2.9 — The Quotient Rule", url: "https://calculus.flippedmath.com/29-the-quotient-rule.html" },
              { title: "2.10 — Derivatives of tan(x), cot(x), sec(x), and csc(x)", url: "https://calculus.flippedmath.com/210-derivatives-of-tanx-cotx-secx-cscx.html" }
            ],
            deltamath: [
              { label: "2.9", url: "https://www.deltamath.com/app/assignment/33766131" }
            ]
          },
          {
            day: "Review — 2.1–2.4",
            videos: [
              { title: "2.1–2.4 Review", url: "https://youtu.be/P3HjvWpJiZw" },
              { title: "2.1–2.4 Review (2)", url: "https://youtu.be/BV7g_6qGVTc" }
            ]
          },
          {
            day: "Unit 2 Review",
            videos: [
              { title: "Unit 2 Review", url: "https://youtu.be/5RW5BHcRfpA" }
            ]
          }
        ]
      },
      {
        unit: "Unit 3: Differentiation: Composite, Implicit, and Inverse Functions",
        days: [
          {
            day: "3.1",
            videos: [
              { title: "3.1 — The Chain Rule", url: "https://calculus.flippedmath.com/31-the-chain-rule.html" }
            ],
            deltamath: [
              { label: "3.1", url: "https://www.deltamath.com/app/assignment/33789578" }
            ]
          },
          {
            day: "3.2",
            videos: [
              { title: "3.2 — Implicit Differentiation", url: "https://calculus.flippedmath.com/32-implicit-differentiation.html" }
            ],
            deltamath: [
              { label: "3.2", url: "https://www.deltamath.com/app/assignment/33789592" }
            ]
          },
          {
            day: "3.3",
            videos: [
              { title: "3.3 — Differentiating Inverse Functions", url: "https://calculus.flippedmath.com/33-differentiating-inverse-functions.html" }
            ],
            deltamath: [
              { label: "3.3", url: "https://www.deltamath.com/app/assignment/33789605" }
            ]
          },
          {
            day: "3.4",
            videos: [
              { title: "3.4 — Differentiating Inverse Trigonometric Functions", url: "https://calculus.flippedmath.com/34-differentiating-inverse-trigonometric-functions.html" }
            ],
            deltamath: [
              { label: "3.4", url: "https://www.deltamath.com/app/assignment/33789613" }
            ]
          },
          {
            day: "3.5",
            videos: [
              { title: "3.5 — Selecting Procedures for Calculating Derivatives", url: "https://calculus.flippedmath.com/35-selecting-procedures-for-calculating-derivatives.html" }
            ],
            deltamath: [
              { label: "3.5", url: "https://www.deltamath.com/app/assignment/33789625" }
            ]
          },
          {
            day: "3.6",
            videos: [
              { title: "3.6 — Calculating Higher-Order Derivatives", url: "https://calculus.flippedmath.com/36-calculating-higher-order-derivatives.html" }
            ],
            note: "No DeltaMath for 3.6 — finish up 3.5 instead."
          },
          {
            day: "Unit 3 Review",
            videos: [
              { title: "Unit 3 Review", url: "https://youtu.be/jRS-zokCBYg" }
            ]
          }
        ]
      },
      {
        unit: "Unit 4: Contextual Applications of Differentiation",
        days: [
          {
            day: "4.1",
            videos: [
              { title: "4.1 — Interpreting the Meaning of the Derivative in Context", url: "https://calculus.flippedmath.com/41-interpreting-the-meaning-of-the-derivative-in-context.html" }
            ],
            deltamath: [
              { label: "4.1", url: "https://www.deltamath.com/" }
            ]
          },
          {
            day: "4.2",
            videos: [
              { title: "4.2 — Straight-Line Motion: Connecting Position, Velocity, and Acceleration", url: "https://calculus.flippedmath.com/42-straight-line-motion-connecting-position-velocity-and-acceleration.html" }
            ],
            deltamath: [
              { label: "4.2", url: "https://www.deltamath.com/" }
            ]
          },
          {
            day: "4.3",
            videos: [
              { title: "4.3 — Rates of Change in Applied Contexts Other Than Motion", url: "https://calculus.flippedmath.com/43-rates-of-change-in-applied-contexts-other-than-motion.html" }
            ],
            deltamath: [
              { label: "4.3", url: "https://www.deltamath.com/" }
            ]
          },
          {
            day: "4.4",
            videos: [
              { title: "4.4 — Introduction to Related Rates", url: "https://calculus.flippedmath.com/44-introduction-to-related-rates.html" }
            ],
            deltamath: [
              { label: "4.4", url: "https://www.deltamath.com/" }
            ]
          },
          {
            day: "4.5",
            videos: [
              { title: "4.5 — Solving Related Rates Problems", url: "https://calculus.flippedmath.com/45-solving-related-rates-problems.html" }
            ],
            deltamath: [
              { label: "4.5", url: "https://www.deltamath.com/" }
            ]
          },
          {
            day: "4.6",
            videos: [
              { title: "4.6 — Approximating Values of a Function Using Local Linearity and Linearization", url: "https://youtu.be/d8rgqS7D910" }
            ],
            deltamath: [
              { label: "4.6", url: "https://www.deltamath.com/" }
            ]
          },
          {
            day: "4.7",
            videos: [
              { title: "4.7 — Using L'Hospital's Rule for Determining Limits of Indeterminate Forms", url: "https://youtu.be/e0BBsMXadoQ" }
            ],
            deltamath: [
              { label: "4.7", url: "https://www.deltamath.com/" }
            ]
          },
          {
            day: "Unit 4 Review",
            videos: [
              { title: "Unit 4 Review", url: "https://youtu.be/xkxe-7c1teY" }
            ]
          }
        ]
      },
      {
        unit: "Unit 5: Analytical Applications of Differentiation",
        days: [
          {
            day: "5.1",
            videos: [
              { title: "5.1 — Using the Mean Value Theorem", url: "https://calculus.flippedmath.com/51-using-the-mean-value-theorem.html" }
            ]
          },
          {
            day: "5.2",
            videos: [
              { title: "5.2 — Extreme Value Theorem, Global Versus Local Extrema, and Critical Points", url: "https://calculus.flippedmath.com/52-extreme-value-theorem-global-versus-local-extrema-and-critical-points.html" }
            ]
          },
          {
            day: "5.3",
            videos: [
              { title: "5.3 — Determining Intervals on Which a Function is Increasing or Decreasing", url: "https://calculus.flippedmath.com/53-determining-intervals-on-which-a-function-is-increasing-or-decreasing.html" }
            ]
          },
          {
            day: "5.4",
            videos: [
              { title: "5.4 — Using the First Derivative Test to Determine Relative Local Extrema", url: "https://calculus.flippedmath.com/54-using-the-first-derivative-test-to-determine-relative-local-extrema.html" }
            ]
          },
          {
            day: "5.5",
            videos: [
              { title: "5.5 — Using the Candidates Test to Determine Absolute (Global) Extrema", url: "https://calculus.flippedmath.com/55-using-the-candidates-test-to-determine-absolute-global-extrema.html" }
            ]
          },
          {
            day: "5.6",
            videos: [
              { title: "5.6 — Determining Concavity of Functions over Their Domains", url: "https://calculus.flippedmath.com/56-determining-concavity-of-functions-over-their-domains.html" }
            ]
          },
          {
            day: "5.7",
            videos: [
              { title: "5.7 — Using the Second Derivative Test to Determine Extrema", url: "https://calculus.flippedmath.com/57-using-the-second-derivative-test-to-determine-extrema.html" }
            ]
          },
          {
            day: "Mid-Unit 5 Review",
            videos: [
              { title: "Mid-Unit 5 Review", url: "https://calculus.flippedmath.com/mid-unit-5-review.html" }
            ]
          },
          {
            day: "Unit 5 Quiz",
            videos: [
              { title: "Unit 5 Quiz — Video 1", url: "https://youtu.be/LekPE8m9wF8" },
              { title: "Unit 5 Quiz — Video 2", url: "https://youtu.be/qtdF_J0Tkdg" }
            ]
          },
          {
            day: "5.8",
            videos: [
              { title: "5.8 — Sketching Graphs of Functions and Their Derivatives", url: "https://calculus.flippedmath.com/58-sketching-graphs-of-functions-and-their-derivatives.html" }
            ]
          },
          {
            day: "5.9",
            videos: [
              { title: "5.9 — Connecting a Function, Its First Derivative, and Its Second Derivative", url: "https://calculus.flippedmath.com/59-connecting-a-function-its-first-derivative-and-its-second-derivative.html" }
            ]
          },
          {
            day: "5.10",
            videos: [
              { title: "5.10 — Introduction to Optimization Problems", url: "https://calculus.flippedmath.com/510-introduction-to-optimization-problems.html" }
            ]
          },
          {
            day: "5.11",
            videos: [
              { title: "5.11 — Solving Optimization Problems", url: "https://calculus.flippedmath.com/511-solving-optimization-problems.html" }
            ]
          },
          {
            day: "5.12",
            videos: [
              { title: "5.12 — Exploring Behaviors of Implicit Relations", url: "https://calculus.flippedmath.com/512-exploring-behaviors-of-implicit-relations.html" }
            ]
          },
          {
            day: "Unit 5 Review",
            videos: [
              { title: "Unit 5 Review", url: "https://youtu.be/a84Tdv1V5dE" }
            ]
          }
        ]
      },
      {
        unit: "Unit 6: Integration and Accumulation of Change",
        days: [
          {
            day: "6.1",
            videos: [
              { title: "6.1 — Exploring Accumulation of Change", url: "https://calculus.flippedmath.com/61-exploring-accumulation-of-change.html" }
            ]
          },
          {
            day: "6.2",
            videos: [
              { title: "6.2 — Approximating Areas with Riemann Sums", url: "https://calculus.flippedmath.com/62-approximating-areas-with-riemann-sums.html" }
            ]
          },
          {
            day: "6.3",
            videos: [
              { title: "6.3 — Riemann Sums, Summation Notation, and Definite Integral Notation", url: "https://calculus.flippedmath.com/63-riemann-sums-summation-notation-and-definite-integral-notation.html" }
            ]
          },
          {
            day: "6.4",
            videos: [
              { title: "6.4 — The Fundamental Theorem of Calculus and Accumulation Functions", url: "https://calculus.flippedmath.com/64-the-fundamental-theorem-of-calculus-and-accumulation-functions.html" }
            ]
          },
          {
            day: "6.5",
            videos: [
              { title: "6.5 — Interpreting the Behavior of Accumulation Functions Involving Area", url: "https://calculus.flippedmath.com/65-interpreting-the-behavior-of-accumulation-functions-involving-area.html" }
            ]
          },
          {
            day: "Mid-Unit 6 Review",
            videos: [
              { title: "Mid-Unit 6 Review", url: "https://calculus.flippedmath.com/mid-unit-6-review.html" }
            ]
          },
          {
            day: "6.6",
            videos: [
              { title: "6.6 — Applying Properties of Definite Integrals", url: "https://calculus.flippedmath.com/66-applying-properties-of-definite-integrals.html" }
            ]
          },
          {
            day: "6.7",
            videos: [
              { title: "6.7 — The Fundamental Theorem of Calculus and Definite Integrals", url: "https://calculus.flippedmath.com/67-the-fundamental-theorem-of-calculus-and-definite-integrals.html" }
            ]
          },
          {
            day: "6.8",
            videos: [
              { title: "6.8 — Finding Antiderivatives and Indefinite Integrals: Basic Rules and Notation", url: "https://calculus.flippedmath.com/68-finding-antiderivatives-and-indefinite-integrals-basic-rules-and-notation.html" }
            ]
          },
          {
            day: "6.9",
            videos: [
              { title: "6.9 — Integrating Using Substitution", url: "https://calculus.flippedmath.com/69-integrating-using-substitution.html" }
            ]
          },
          {
            day: "6.10",
            videos: [
              { title: "6.10 — Integrating Functions Using Long Division and Completing the Square", url: "https://calculus.flippedmath.com/610-integrating-functions-using-long-division-and-completing-the-square.html" }
            ]
          },
          {
            day: "6.11",
            videos: [
              { title: "6.11 — Integrating Using Integration by Parts", url: "https://calculus.flippedmath.com/611-integration-by-parts.html" }
            ]
          },
          {
            day: "6.12",
            videos: [
              { title: "6.12 — Integrating Using Linear Partial Fractions", url: "https://calculus.flippedmath.com/612-integrating-using-linear-partial-fractions.html" }
            ]
          },
          {
            day: "6.13",
            videos: [
              { title: "6.13 — Evaluating Improper Integrals", url: "https://calculus.flippedmath.com/613-evaluating-improper-integrals.html" }
            ]
          },
          {
            day: "6.14",
            videos: [
              { title: "6.14 — Selecting Techniques for Antidifferentiation", url: "https://calculus.flippedmath.com/614-selecting-techniques-for-antidifferentiation.html" }
            ]
          },
          {
            day: "Unit 6 Review",
            videos: [
              { title: "Unit 6 Review", url: "https://calculus.flippedmath.com/end-of-unit-6-review.html" }
            ]
          }
        ]
      },
      {
        unit: "Unit 7: Differential Equations",
        days: [
          {
            day: "7.1",
            videos: [
              { title: "7.1 — Modeling Situations with Differential Equations", url: "https://calculus.flippedmath.com/71-modeling-situations-with-differential-equations.html" }
            ]
          },
          {
            day: "7.2",
            videos: [
              { title: "7.2 — Verifying Solutions for Differential Equations", url: "https://calculus.flippedmath.com/72-verifying-solutions-for-differential-equations.html" }
            ]
          },
          {
            day: "7.3",
            videos: [
              { title: "7.3 — Sketching Slope Fields", url: "https://calculus.flippedmath.com/73-sketching-slope-fields.html" }
            ]
          },
          {
            day: "7.4",
            videos: [
              { title: "7.4 — Reasoning Using Slope Fields", url: "https://calculus.flippedmath.com/74-reasoning-using-slope-fields.html" }
            ]
          },
          {
            day: "7.5",
            videos: [
              { title: "7.5 — Euler's Method", url: "https://calculus.flippedmath.com/75-approximating-solutions-using-eulerrsquos-method.html" }
            ]
          },
          {
            day: "7.6",
            videos: [
              { title: "7.6 — General Solutions Using Separation of Variables", url: "https://calculus.flippedmath.com/76-general-solutions-using-separation-of-variables.html" }
            ]
          },
          {
            day: "7.7",
            videos: [
              { title: "7.7 — Particular Solutions Using Initial Conditions and Separation of Variables", url: "https://calculus.flippedmath.com/77-particular-solutions-using-initial-conditions-and-separation-of-variables.html" }
            ]
          },
          {
            day: "7.8",
            videos: [
              { title: "7.8 — Exponential Models with Differential Equations", url: "https://calculus.flippedmath.com/78-exponential-models-with-differential-equations.html" }
            ]
          },
          {
            day: "7.9",
            videos: [
              { title: "7.9 — Logistic Models with Differential Equations", url: "https://calculus.flippedmath.com/79-logistic-models-with-differential-equations.html" }
            ]
          },
          {
            day: "Unit 7 Review",
            videos: [
              { title: "Unit 7 Review", url: "https://calculus.flippedmath.com/unit-7-review.html" }
            ]
          }
        ]
      },
      {
        unit: "Unit 8: Applications of Integration",
        days: [
          {
            day: "8.1",
            videos: [
              { title: "8.1 — Average Value of a Function on an Interval", url: "https://calculus.flippedmath.com/81-average-value-of-a-function-on-an-interval.html" }
            ]
          },
          {
            day: "8.2",
            videos: [
              { title: "8.2 — Position, Velocity, and Acceleration Using Integrals", url: "https://calculus.flippedmath.com/82-connecting-position-velocity-and-acceleration-of-functions-using-integrals.html" }
            ]
          },
          {
            day: "8.3",
            videos: [
              { title: "8.3 — Using Accumulation Functions and Definite Integrals in Applied Contexts", url: "https://calculus.flippedmath.com/83-using-accumulation-functions-and-definite-integrals-in-applied-contexts.html" }
            ]
          },
          {
            day: "8.4",
            videos: [
              { title: "8.4 — Area Between Curves (with respect to x)", url: "https://calculus.flippedmath.com/84-finding-the-area-between-curves-expressed-as-functions-of-x.html" }
            ]
          },
          {
            day: "8.5",
            videos: [
              { title: "8.5 — Area Between Curves (with respect to y)", url: "https://calculus.flippedmath.com/85-finding-area-between-curves-expressed-as-functions-of-y.html" }
            ]
          },
          {
            day: "8.6",
            videos: [
              { title: "8.6 — Area Between Curves - More than Two Intersections", url: "https://calculus.flippedmath.com/86-finding-the-area-between-curves-that-intersect-at-more-than-two-points.html" }
            ]
          },
          {
            day: "Mid-Unit 8 Review",
            videos: [
              { title: "Mid-Unit 8 Review", url: "https://calculus.flippedmath.com/mid-unit-8-review.html" }
            ]
          },
          {
            day: "8.7",
            videos: [
              { title: "8.7 — Cross Sections: Squares and Rectangles", url: "https://calculus.flippedmath.com/87-volumes-with-cross-sections-squares-and-rectangles.html" }
            ]
          },
          {
            day: "8.8",
            videos: [
              { title: "8.8 — Cross Sections: Triangles and Semicircles", url: "https://calculus.flippedmath.com/88-volumes-with-cross-sections-triangles-and-semicircles.html" }
            ]
          },
          {
            day: "8.9",
            videos: [
              { title: "8.9 — Disc Method: Revolving Around the x- or y-Axis", url: "https://calculus.flippedmath.com/89-volume-with-disc-method-revolving-around-the-x--or-y-axis.html" }
            ]
          },
          {
            day: "8.10",
            videos: [
              { title: "8.10 — Disc Method: Revolving Around Other Axes", url: "https://calculus.flippedmath.com/810-volume-with-disc-method-revolving-around-other-axes.html" }
            ]
          },
          {
            day: "8.11",
            videos: [
              { title: "8.11 — Washer Method: Revolving Around the x- or y-Axis", url: "https://calculus.flippedmath.com/811-volume-with-washer-method-revolving-around-the-x--or-y-axis.html" }
            ]
          },
          {
            day: "8.12",
            videos: [
              { title: "8.12 — Washer Method: Revolving Around Other Axes", url: "https://calculus.flippedmath.com/812-volume-with-washer-method-revolving-around-other-axes.html" }
            ]
          },
          {
            day: "8.13",
            videos: [
              { title: "8.13 — The Arc Length of a Smooth, Planar Curve and Distance Traveled", url: "https://calculus.flippedmath.com/813-the-arc-length-of-a-smooth-planar-curve-and-distance-traveled.html" }
            ]
          },
          {
            day: "Unit 8 Review",
            videos: [
              { title: "Unit 8 Review", url: "https://calculus.flippedmath.com/end-of-unit-8-review.html" }
            ]
          }
        ]
      },
      {
        unit: "Unit 9: Parametric Equations, Polar Coordinates, and Vector-Valued Functions (AP Calculus BC)",
        days: [
          {
            day: "9.1",
            videos: [
              { title: "9.1 — Defining and Differentiating Parametric Equations", url: "https://calculus.flippedmath.com/91-defining-and-differentiating-parametric-equations.html" }
            ],
            note: "AP Calculus BC topics — these units are not on the AB exam."
          },
          {
            day: "9.2",
            videos: [
              { title: "9.2 — Second Derivatives of Parametric Equations", url: "https://calculus.flippedmath.com/92-second-derivatives-of-parametric-equations.html" }
            ]
          },
          {
            day: "9.3",
            videos: [
              { title: "9.3 — Arc Lengths of Curves (Parametric Equations)", url: "https://calculus.flippedmath.com/93-finding-arc-lengths-of-curves-given-by-parametric-equations.html" }
            ]
          },
          {
            day: "9.4",
            videos: [
              { title: "9.4 — Defining and Differentiating Vector-Valued Functions", url: "https://calculus.flippedmath.com/94-defining-and-differentiating-vector-valued-functions.html" }
            ]
          },
          {
            day: "9.5",
            videos: [
              { title: "9.5 — Integrating Vector-Valued Functions", url: "https://calculus.flippedmath.com/95-integrating-vector-valued-functions.html" }
            ]
          },
          {
            day: "9.6",
            videos: [
              { title: "9.6 — Solving Motion Problems Using Parametric and Vector-Valued Functions", url: "https://calculus.flippedmath.com/96-solving-motion-problems-using-parametric-and-vector-valued-functions.html" }
            ]
          },
          {
            day: "9.7",
            videos: [
              { title: "9.7 — Defining Polar Coordinates and Differentiating in Polar Form", url: "https://calculus.flippedmath.com/97-defining-polar-coordinates-and-differentiating-in-polar-form.html" }
            ]
          },
          {
            day: "9.8",
            videos: [
              { title: "9.8 — Find the Area of a Polar Region or the Area Bounded by a Single Polar Curve", url: "https://calculus.flippedmath.com/98-find-the-area-of-a-polar-region-or-the-area-bounded-by-a-single-polar-curve.html" }
            ]
          },
          {
            day: "9.9",
            videos: [
              { title: "9.9 — Finding the Area of the Region Bounded by Two Polar Curves", url: "https://calculus.flippedmath.com/99-finding-the-area-of-the-region-bounded-by-two-polar-curves.html" }
            ]
          },
          {
            day: "Unit 9 Review",
            videos: [
              { title: "Unit 9 Review", url: "https://calculus.flippedmath.com/unit-9-review.html" }
            ]
          }
        ]
      },
      {
        unit: "Unit 10: Infinite Sequences and Series (AP Calculus BC)",
        days: [
          {
            day: "10.1",
            videos: [
              { title: "10.1 — Defining Convergent and Divergent Infinite Series", url: "https://calculus.flippedmath.com/101-defining-convergent-and-divergent-infinite-series.html" }
            ],
            note: "AP Calculus BC topics — these units are not on the AB exam."
          },
          {
            day: "10.2",
            videos: [
              { title: "10.2 — Working with Geometric Series", url: "https://calculus.flippedmath.com/102-working-with-geometric-series.html" }
            ]
          },
          {
            day: "10.3",
            videos: [
              { title: "10.3 — The nth Term Test for Divergence", url: "https://calculus.flippedmath.com/103-the-nth-term-test-for-divergence.html" }
            ]
          },
          {
            day: "10.4",
            videos: [
              { title: "10.4 — Integral Test for Convergence", url: "https://calculus.flippedmath.com/104-integral-test-for-convergence.html" }
            ]
          },
          {
            day: "10.5",
            videos: [
              { title: "10.5 — Harmonic Series and p-Series", url: "https://calculus.flippedmath.com/105-harmonic-series-and-p-series.html" }
            ]
          },
          {
            day: "10.6",
            videos: [
              { title: "10.6 — Comparison Tests for Convergence", url: "https://calculus.flippedmath.com/106-comparison-tests-for-convergence.html" }
            ]
          },
          {
            day: "10.7",
            videos: [
              { title: "10.7 — Alternating Series Test for Convergence", url: "https://calculus.flippedmath.com/107-alternating-series-test-for-convergence.html" }
            ]
          },
          {
            day: "10.8",
            videos: [
              { title: "10.8 — Ratio Test for Convergence", url: "https://calculus.flippedmath.com/108-ratio-test-for-convergence.html" }
            ]
          },
          {
            day: "10.9",
            videos: [
              { title: "10.9 — Determining Absolute or Conditional Convergence", url: "https://calculus.flippedmath.com/109-determining-absolute-or-conditional-convergence.html" }
            ]
          },
          {
            day: "Mid-Unit 10 Review",
            videos: [
              { title: "Mid-Unit 10 Review", url: "https://calculus.flippedmath.com/mid-unit-10-review.html" }
            ]
          },
          {
            day: "10.10",
            videos: [
              { title: "10.10 — Alternating Series Error Bound", url: "https://calculus.flippedmath.com/1010-alternating-series-error-bound.html" }
            ]
          },
          {
            day: "10.11",
            videos: [
              { title: "10.11 — Finding Taylor Polynomial Approximations of Functions", url: "https://calculus.flippedmath.com/1011-finding-taylor-polynomial-approximations-of-functions.html" }
            ]
          },
          {
            day: "10.12",
            videos: [
              { title: "10.12 — Lagrange Error Bound", url: "https://calculus.flippedmath.com/1012-lagrange-error-bound.html" }
            ]
          },
          {
            day: "10.13",
            videos: [
              { title: "10.13 — Radius and Interval of Convergence of Power Series", url: "https://calculus.flippedmath.com/1013-radius-and-interval-of-convergence-of-power-series.html" }
            ]
          },
          {
            day: "10.14",
            videos: [
              { title: "10.14 — Finding Taylor or Maclaurin Series for a Function", url: "https://calculus.flippedmath.com/1014-finding-taylor-or-maclaurin-series-for-a-function.html" }
            ]
          },
          {
            day: "10.15",
            videos: [
              { title: "10.15 — Representing Functions as a Power Series", url: "https://calculus.flippedmath.com/1015-representing-functions-as-a-power-series.html" }
            ]
          },
          {
            day: "Unit 10 Review",
            videos: [
              { title: "Unit 10 Review", url: "https://calculus.flippedmath.com/end-of-unit-10-review.html" }
            ]
          }
        ]
      }
    ],

    // ---- Per-day detail shown when a student clicks a date on "What Did I
    // Miss?" — notes/homework/answers link into specific pages of the combined
    // PDFs above (#page=N), so there's no need to keep separate per-day files.
    // deltamath is intentionally blank per day; fill in a URL once you have one
    // and it'll show a button instead of the "not posted yet" placeholder. ----
    dayDetails: {
      // 3rd period has no "3rd" key here at all — a review day has no unit
      // content to show, so it correctly falls back to "nothing posted yet."
      "2026-08-14": {
        "5th": {
          notes: { label: "Guided Notes: 1.1", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=1" },
          homework: [
            { label: "Lesson 1.1 Homework (blank)", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=1" }
          ],
          homeworkAnswers: [
            { label: "Lesson 1.1 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=1" }
          ],
          videos: [
            { title: "1.1 — Can Change Occur at an Instant?", url: "https://calculus.flippedmath.com/11-can-change-occur-at-an-instant.html" }
          ],
          practice: [
            { prompt: "A car's position is s(t) = t² + 2t (meters), t in seconds. Find its average velocity on [1, 4].", answer: "Average velocity = [s(4) - s(1)] / (4 - 1) = [(16+8) - (1+2)] / 3 = 21/3 = 7 m/s" },
            { prompt: "Using the same s(t), estimate the instantaneous velocity at t = 1 using the average rate of change over [1, 1.01].", answer: "[s(1.01) - s(1)] / 0.01 = [3.0401 - 3] / 0.01 ≈ 4.01 — close to the exact instantaneous velocity of 4." }
          ],
          deltamath: [
            { label: "1.1 Change at an Instant", url: "https://www.deltamath.com/app/assignment/33425146" }
          ]
        }
      },
      "2026-08-17": {
        notes: { label: "Guided Notes: 1.2–1.4", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=3" },
        homework: [
          { label: "Lesson 1.2 Homework (blank)", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=7" }
        ],
        homeworkAnswers: [
          { label: "Lesson 1.2 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=3" }
        ],
        videos: [
          { title: "1.2 — Defining Limits and Using Limit Notation", url: "https://calculus.flippedmath.com/12-defining-limits-and-using-limit-notation.html" },
          { title: "1.3 — Limit Values from Graphs", url: "https://calculus.flippedmath.com/13-limit-values-from-graphs.html" },
          { title: "1.4 — Limit Values from Tables", url: "https://calculus.flippedmath.com/14-limit-values-from-tables.html" },
          { title: "2nd Half of Notes", url: "https://youtu.be/_kY2KezX7nQ" }
        ],
        practice: [
          { prompt: "Use correct limit notation to express: as x approaches 3, f(x) approaches 7.", answer: "lim(x→3) f(x) = 7" },
          { prompt: "A table shows f(1.9)=3.8, f(1.99)=3.98, f(1.999)=3.998, f(2.001)=4.002, f(2.01)=4.02, f(2.1)=4.2. What does this suggest about lim(x→2) f(x)?", answer: "4 — the values approach 4 from both sides as x gets closer to 2." }
        ],
        deltamath: [
          { label: "1.2 Defining Limits", url: "https://www.deltamath.com/app/assignment/33425147" }
        ]
      },
      "2026-08-18": {
        notes: { label: "Guided Notes: 1.2–1.4", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=3" },
        homework: [
          { label: "Lesson 1.2 Homework (blank)", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=7" }
        ],
        homeworkAnswers: [
          { label: "Lesson 1.2 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=3" }
        ],
        videos: [
          { title: "1.2 — Defining Limits and Using Limit Notation", url: "https://calculus.flippedmath.com/12-defining-limits-and-using-limit-notation.html" },
          { title: "1.3 — Limit Values from Graphs", url: "https://calculus.flippedmath.com/13-limit-values-from-graphs.html" },
          { title: "1.4 — Limit Values from Tables", url: "https://calculus.flippedmath.com/14-limit-values-from-tables.html" },
          { title: "2nd Half of Notes", url: "https://youtu.be/_kY2KezX7nQ" }
        ],
        practice: [
          { prompt: "Use correct limit notation to express: as x approaches 3, f(x) approaches 7.", answer: "lim(x→3) f(x) = 7" },
          { prompt: "A table shows f(1.9)=3.8, f(1.99)=3.98, f(1.999)=3.998, f(2.001)=4.002, f(2.01)=4.02, f(2.1)=4.2. What does this suggest about lim(x→2) f(x)?", answer: "4 — the values approach 4 from both sides as x gets closer to 2." }
        ],
        deltamath: [
          { label: "1.2 Defining Limits", url: "https://www.deltamath.com/app/assignment/33425147" }
        ]
      },
      "2026-08-19": {
        notes: { label: "Guided Notes: 1.2–1.4", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=3" },
        homework: [
          { label: "Lesson 1.2 Homework (blank)", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=7" }
        ],
        homeworkAnswers: [
          { label: "Lesson 1.2 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=3" }
        ],
        videos: [
          { title: "1.2 — Defining Limits and Using Limit Notation", url: "https://calculus.flippedmath.com/12-defining-limits-and-using-limit-notation.html" },
          { title: "1.3 — Limit Values from Graphs", url: "https://calculus.flippedmath.com/13-limit-values-from-graphs.html" },
          { title: "1.4 — Limit Values from Tables", url: "https://calculus.flippedmath.com/14-limit-values-from-tables.html" },
          { title: "2nd Half of Notes", url: "https://youtu.be/_kY2KezX7nQ" }
        ],
        practice: [
          { prompt: "Use correct limit notation to express: as x approaches 3, f(x) approaches 7.", answer: "lim(x→3) f(x) = 7" },
          { prompt: "A table shows f(1.9)=3.8, f(1.99)=3.98, f(1.999)=3.998, f(2.001)=4.002, f(2.01)=4.02, f(2.1)=4.2. What does this suggest about lim(x→2) f(x)?", answer: "4 — the values approach 4 from both sides as x gets closer to 2." }
        ],
        deltamath: [
          { label: "1.2 Defining Limits", url: "https://www.deltamath.com/app/assignment/33425147" }
        ]
      },
      "2026-08-20": {
        "3rd": {
          notes: { label: "Guided Notes: 1.2–1.4", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=3" },
          homework: [
            { label: "Lesson 1.2 Homework (blank)", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=7" }
          ],
          homeworkAnswers: [
            { label: "Lesson 1.2 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=3" }
          ],
          videos: [
            { title: "1.2 — Defining Limits and Using Limit Notation", url: "https://calculus.flippedmath.com/12-defining-limits-and-using-limit-notation.html" },
            { title: "1.3 — Limit Values from Graphs", url: "https://calculus.flippedmath.com/13-limit-values-from-graphs.html" },
            { title: "1.4 — Limit Values from Tables", url: "https://calculus.flippedmath.com/14-limit-values-from-tables.html" },
            { title: "2nd Half of Notes", url: "https://youtu.be/_kY2KezX7nQ" }
          ],
          practice: [
            { prompt: "Use correct limit notation to express: as x approaches 3, f(x) approaches 7.", answer: "lim(x→3) f(x) = 7" },
            { prompt: "A table shows f(1.9)=3.8, f(1.99)=3.98, f(1.999)=3.998, f(2.001)=4.002, f(2.01)=4.02, f(2.1)=4.2. What does this suggest about lim(x→2) f(x)?", answer: "4 — the values approach 4 from both sides as x gets closer to 2." }
          ],
          deltamath: [
            { label: "1.2 Defining Limits", url: "https://www.deltamath.com/app/assignment/33425147" }
          ]
        },
        "5th": {
          notes: { label: "Guided Notes: 1.5–1.7", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=8" },
          homework: [
            { label: "Lesson 1.5 Homework (blank)", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=19" }
          ],
          homeworkAnswers: [
            { label: "Lesson 1.5 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=7" }
          ],
          videos: [
            { title: "1.5 — Determining Limits Using Algebraic Properties", url: "https://calculus.flippedmath.com/15-determining-limits-using-algebraic-properties.html" },
            { title: "1.6 — Determining Limits Using Algebraic Manipulation", url: "https://calculus.flippedmath.com/16-determining-limits-using-algebraic-manipulation.html" },
            { title: "1.7 — Selecting Procedures for Determining Limits", url: "https://calculus.flippedmath.com/17-selecting-procedures-for-determining-limits.html" },
            { title: "1st Half of Class Notes", url: "https://youtu.be/kDjTMBciNAQ" },
            { title: "2nd Half of Class Notes", url: "https://youtu.be/jMqEb4mA5yc" }
          ],
          practice: [
            { prompt: "Evaluate: lim(x→2) (x² - 4)/(x - 2)", answer: "Factor: (x-2)(x+2)/(x-2) = x + 2 for x ≠ 2. Limit = 2 + 2 = 4." },
            { prompt: "Evaluate: lim(x→0) (√(x+4) - 2)/x", answer: "Rationalize by multiplying by (√(x+4)+2)/(√(x+4)+2): the numerator becomes x, giving 1/(√(x+4)+2). As x→0: 1/(2+2) = 1/4." }
          ],
          deltamath: [
            { label: "1.5 Tools for Evaluating Limits Analytically", url: "https://www.deltamath.com/app/assignment/33425152" }
          ]
        }
      },
      "2026-08-21": {
        "5th": {
          notes: { label: "Guided Notes: 1.5–1.7", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=8" },
          homework: [
            { label: "Lesson 1.5 Homework (blank) — skip #6 and #8", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=19" }
          ],
          homeworkAnswers: [
            { label: "Lesson 1.5 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=7" }
          ],
          videos: [
            { title: "1.5 — Determining Limits Using Algebraic Properties", url: "https://calculus.flippedmath.com/15-determining-limits-using-algebraic-properties.html" },
            { title: "1.6 — Determining Limits Using Algebraic Manipulation", url: "https://calculus.flippedmath.com/16-determining-limits-using-algebraic-manipulation.html" },
            { title: "1.7 — Selecting Procedures for Determining Limits", url: "https://calculus.flippedmath.com/17-selecting-procedures-for-determining-limits.html" },
            { title: "1st Half of Class Notes", url: "https://youtu.be/kDjTMBciNAQ" },
            { title: "2nd Half of Class Notes", url: "https://youtu.be/jMqEb4mA5yc" }
          ],
          practice: [
            { prompt: "Evaluate: lim(x→2) (x² - 4)/(x - 2)", answer: "Factor: (x-2)(x+2)/(x-2) = x + 2 for x ≠ 2. Limit = 2 + 2 = 4." },
            { prompt: "Evaluate: lim(x→0) (√(x+4) - 2)/x", answer: "Rationalize by multiplying by (√(x+4)+2)/(√(x+4)+2): the numerator becomes x, giving 1/(√(x+4)+2). As x→0: 1/(2+2) = 1/4." }
          ],
          deltamath: [
            { label: "1.5 Tools for Evaluating Limits Analytically", url: "https://www.deltamath.com/app/assignment/33425152" }
          ]
        }
      },
      "2026-08-24": {
        "3rd": {
          notes: { label: "Guided Notes: 1.5–1.7", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=8" },
          homework: [
            { label: "Lesson 1.5 Homework (blank)", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=19" }
          ],
          homeworkAnswers: [
            { label: "Lesson 1.5 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=7" }
          ],
          videos: [
            { title: "1.5 — Determining Limits Using Algebraic Properties", url: "https://calculus.flippedmath.com/15-determining-limits-using-algebraic-properties.html" },
            { title: "1.6 — Determining Limits Using Algebraic Manipulation", url: "https://calculus.flippedmath.com/16-determining-limits-using-algebraic-manipulation.html" },
            { title: "1.7 — Selecting Procedures for Determining Limits", url: "https://calculus.flippedmath.com/17-selecting-procedures-for-determining-limits.html" },
            { title: "1st Half of Class Notes", url: "https://youtu.be/kDjTMBciNAQ" },
            { title: "2nd Half of Class Notes", url: "https://youtu.be/jMqEb4mA5yc" }
          ],
          practice: [
            { prompt: "Evaluate: lim(x→2) (x² - 4)/(x - 2)", answer: "Factor: (x-2)(x+2)/(x-2) = x + 2 for x ≠ 2. Limit = 2 + 2 = 4." },
            { prompt: "Evaluate: lim(x→0) (√(x+4) - 2)/x", answer: "Rationalize by multiplying by (√(x+4)+2)/(√(x+4)+2): the numerator becomes x, giving 1/(√(x+4)+2). As x→0: 1/(2+2) = 1/4." }
          ],
          deltamath: [
            { label: "1.5 Tools for Evaluating Limits Analytically", url: "https://www.deltamath.com/app/assignment/33425152" }
          ]
        },
        "5th": {
          notes: { label: "Guided Notes: 1.8–1.9", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=12" },
          homework: [
            { label: "Lesson 1.6 Homework (blank)", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=22" }
          ],
          homeworkAnswers: [
            { label: "Lesson 1.6 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=8" }
          ],
          videos: [
            { title: "1.8 — Determining Limits Using the Squeeze Theorem", url: "https://calculus.flippedmath.com/18-determining-limits-using-the-squeeze-theorem.html" },
            { title: "1.9 — Connecting Multiple Representations of Limits", url: "https://calculus.flippedmath.com/19-connecting-multiple-representations-of-limits.html" },
            { title: "Class Notes", url: "https://youtu.be/_lcAf6He04I" }
          ],
          practice: [
            { prompt: "State the two special trig limits used alongside the Squeeze Theorem.", answer: "lim(x→0) sin(x)/x = 1, and lim(x→0) (1 - cos(x))/x = 0" },
            { prompt: "Evaluate: lim(x→0) sin(3x)/x", answer: "Rewrite as 3 · sin(3x)/(3x). As x→0, 3x→0 too, so sin(3x)/(3x) → 1. Limit = 3 · 1 = 3." }
          ],
          deltamath: [
            { label: "1.6 The Squeeze Theorem", url: "https://www.deltamath.com/app/assignment/33425153" }
          ]
        }
      },
      "2026-08-25": {
        "3rd": {
          notes: { label: "Guided Notes: 1.8–1.9", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=12" },
          homework: [
            { label: "Lesson 1.6 Homework (blank) — skip #6 and #8", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=22" }
          ],
          homeworkAnswers: [
            { label: "Lesson 1.6 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=8" }
          ],
          videos: [
            { title: "1.8 — Determining Limits Using the Squeeze Theorem", url: "https://calculus.flippedmath.com/18-determining-limits-using-the-squeeze-theorem.html" },
            { title: "1.9 — Connecting Multiple Representations of Limits", url: "https://calculus.flippedmath.com/19-connecting-multiple-representations-of-limits.html" },
            { title: "Class Notes", url: "https://youtu.be/_lcAf6He04I" }
          ],
          practice: [
            { prompt: "State the two special trig limits used alongside the Squeeze Theorem.", answer: "lim(x→0) sin(x)/x = 1, and lim(x→0) (1 - cos(x))/x = 0" },
            { prompt: "Evaluate: lim(x→0) sin(3x)/x", answer: "Rewrite as 3 · sin(3x)/(3x). As x→0, 3x→0 too, so sin(3x)/(3x) → 1. Limit = 3 · 1 = 3." }
          ],
          deltamath: [
            { label: "1.6 The Squeeze Theorem", url: "https://www.deltamath.com/app/assignment/33425153" }
          ]
        },
        "5th": {
          notes: { label: "Guided Notes: 1.10", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=15" },
          homework: [
            { label: "Lesson 1.7 Homework (blank)", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=25" }
          ],
          homeworkAnswers: [
            { label: "Lesson 1.7 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=9" }
          ],
          videos: [
            { title: "1.10 — Exploring Types of Discontinuities", url: "https://calculus.flippedmath.com/110-exploring-types-of-discontinuities.html" }
          ],
          deltamath: [
            { label: "1.7 Continuity and Discontinuity", url: "https://www.deltamath.com/app/assignment/33425154" }
          ]
        }
      },
      "2026-08-26": {
        "3rd": {
          notes: { label: "Guided Notes: 1.10–1.13", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=15" },
          homework: [
            { label: "Lesson 1.7 Homework (blank) — #1, 2, 5, 9, 10", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=25" },
            { label: "Lesson 1.8 Homework (blank) — #1, 2, 3, 5, 10", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=29" }
          ],
          homeworkAnswers: [
            { label: "Lesson 1.7 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=9" },
            { label: "Lesson 1.8 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=11" }
          ],
          videos: [
            { title: "1.10 — Exploring Types of Discontinuities", url: "https://calculus.flippedmath.com/110-exploring-types-of-discontinuities.html" },
            { title: "1.11 — Defining Continuity at a Point", url: "https://calculus.flippedmath.com/111-defining-continuity-at-a-point.html" },
            { title: "1.12 — Confirming Continuity Over an Interval", url: "https://calculus.flippedmath.com/112-confirming-continuity-over-an-interval.html" },
            { title: "1.13 — Removing Discontinuities", url: "https://calculus.flippedmath.com/113-removing-discontinuities.html" }
          ],
          deltamath: [
            { label: "1.7 Continuity and Discontinuity", url: "https://www.deltamath.com/app/assignment/33425154" },
            { label: "1.8 Removing Discontinuities", url: "https://www.deltamath.com/app/assignment/33425155" }
          ]
        },
        "5th": {
          notes: { label: "Guided Notes: 1.10–1.13, 1.16", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=15" },
          homework: [
            { label: "Lesson 1.8 Homework (blank) — #1, 2, 3, 5, 10", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=29" },
            { label: "Lesson 1.9 Homework (blank) — #1, 3, 6, 7, 9, 10", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=33" }
          ],
          homeworkAnswers: [
            { label: "Lesson 1.8 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=11" },
            { label: "Lesson 1.9 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=12" }
          ],
          videos: [
            { title: "1.10 — Exploring Types of Discontinuities", url: "https://calculus.flippedmath.com/110-exploring-types-of-discontinuities.html" },
            { title: "1.11 — Defining Continuity at a Point", url: "https://calculus.flippedmath.com/111-defining-continuity-at-a-point.html" },
            { title: "1.12 — Confirming Continuity Over an Interval", url: "https://calculus.flippedmath.com/112-confirming-continuity-over-an-interval.html" },
            { title: "1.13 — Removing Discontinuities", url: "https://calculus.flippedmath.com/113-removing-discontinuities.html" },
            { title: "1.16 — Intermediate Value Theorem", url: "https://calculus.flippedmath.com/116-intermediate-value-theorem.html" }
          ],
          practice: [
            { prompt: "f is continuous on [1, 4], with f(1) = -3 and f(4) = 5. Does f have a zero in (1, 4)? Why?", answer: "Yes, by the Intermediate Value Theorem — since f is continuous and 0 is between f(1) = -3 and f(4) = 5, there must be some c in (1, 4) with f(c) = 0." }
          ],
          deltamath: [
            { label: "1.8 Removing Discontinuities", url: "https://www.deltamath.com/app/assignment/33425155" },
            { label: "1.9 the Intermediate Value Theorem", url: "https://www.deltamath.com/app/assignment/33425156" }
          ]
        }
      },
      "2026-08-27": {
        "3rd": {
          notes: { label: "Guided Notes: 1.16", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=15" },
          homework: [
            { label: "Lesson 1.9 Homework (blank)", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=33" }
          ],
          homeworkAnswers: [
            { label: "Lesson 1.9 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=12" }
          ],
          videos: [
            { title: "1.16 — Intermediate Value Theorem", url: "https://calculus.flippedmath.com/116-intermediate-value-theorem.html" }
          ],
          practice: [
            { prompt: "f is continuous on [1, 4], with f(1) = -3 and f(4) = 5. Does f have a zero in (1, 4)? Why?", answer: "Yes, by the Intermediate Value Theorem — since f is continuous and 0 is between f(1) = -3 and f(4) = 5, there must be some c in (1, 4) with f(c) = 0." }
          ],
          deltamath: [
            { label: "1.9 the Intermediate Value Theorem", url: "https://www.deltamath.com/app/assignment/33425156" }
          ]
        },
        "5th": {
          notes: { label: "Guided Notes: 1.14–1.15", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=19" },
          homework: [
            { label: "Lesson 1.3 Homework (blank)", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=13" }
          ],
          homeworkAnswers: [
            { label: "Lesson 1.3 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=5" }
          ],
          videos: [
            { title: "1.14 — Infinite Limits and Vertical Asymptotes", url: "https://calculus.flippedmath.com/114-infinite-limits-and-vertical-asymptotes.html" },
            { title: "1.15 — Limits at Infinity and Horizontal Asymptotes", url: "https://calculus.flippedmath.com/115-limits-at-infinity-and-horizontal-asymptotes.html" }
          ],
          practice: [
            { prompt: "Find the vertical asymptote of f(x) = 1/(x - 3) and describe the behavior of f(x) as x→3⁻ and x→3⁺.", answer: "Vertical asymptote at x = 3. As x→3⁻, f(x)→-∞. As x→3⁺, f(x)→+∞." },
            { prompt: "Find the horizontal asymptote of f(x) = (2x² + 1)/(x² - 4) as x→∞.", answer: "The numerator and denominator have the same degree, so the horizontal asymptote is the ratio of leading coefficients: y = 2/1 = 2." }
          ],
          deltamath: [
            { label: "1.4 Limits at Infinity", url: "https://www.deltamath.com/app/assignment/33425151" }
          ]
        }
      },
      "2026-08-28": {
        "3rd": {
          notes: { label: "Guided Notes: 1.14–1.15", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=19" },
          homework: [
            { label: "Lesson 1.3 Homework (blank) — #1, 3, 4, 9, 10", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=13" },
            { label: "Lesson 1.4 Homework (blank) — #1, 3, 7, 9, 10", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=15" }
          ],
          homeworkAnswers: [
            { label: "Lesson 1.3 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=5" },
            { label: "Lesson 1.4 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=6" }
          ],
          videos: [
            { title: "1.14 — Infinite Limits and Vertical Asymptotes", url: "https://calculus.flippedmath.com/114-infinite-limits-and-vertical-asymptotes.html" },
            { title: "1.15 — Limits at Infinity and Horizontal Asymptotes", url: "https://calculus.flippedmath.com/115-limits-at-infinity-and-horizontal-asymptotes.html" }
          ],
          practice: [
            { prompt: "Find the vertical asymptote of f(x) = 1/(x - 3) and describe the behavior of f(x) as x→3⁻ and x→3⁺.", answer: "Vertical asymptote at x = 3. As x→3⁻, f(x)→-∞. As x→3⁺, f(x)→+∞." },
            { prompt: "Find the horizontal asymptote of f(x) = (2x² + 1)/(x² - 4) as x→∞.", answer: "The numerator and denominator have the same degree, so the horizontal asymptote is the ratio of leading coefficients: y = 2/1 = 2." }
          ],
          deltamath: [
            { label: "1.4 Limits at Infinity", url: "https://www.deltamath.com/app/assignment/33425151" }
          ]
        },
        "5th": {
          notes: { label: "Guided Notes: 1.14–1.15", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf#page=19" },
          homework: [
            { label: "Lesson 1.4 Homework (blank) — #1, 3, 7, 9, 10", file: "files/AP_Calc_Unit1_Homework_Packet.pdf#page=15" }
          ],
          homeworkAnswers: [
            { label: "Lesson 1.4 Homework — Answer Key", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf#page=6" }
          ],
          videos: [
            { title: "1.14 — Infinite Limits and Vertical Asymptotes", url: "https://calculus.flippedmath.com/114-infinite-limits-and-vertical-asymptotes.html" },
            { title: "1.15 — Limits at Infinity and Horizontal Asymptotes", url: "https://calculus.flippedmath.com/115-limits-at-infinity-and-horizontal-asymptotes.html" }
          ],
          practice: [
            { prompt: "Find the vertical asymptote of f(x) = 1/(x - 3) and describe the behavior of f(x) as x→3⁻ and x→3⁺.", answer: "Vertical asymptote at x = 3. As x→3⁻, f(x)→-∞. As x→3⁺, f(x)→+∞." },
            { prompt: "Find the horizontal asymptote of f(x) = (2x² + 1)/(x² - 4) as x→∞.", answer: "The numerator and denominator have the same degree, so the horizontal asymptote is the ratio of leading coefficients: y = 2/1 = 2." }
          ],
          deltamath: [
            { label: "1.4 Limits at Infinity", url: "https://www.deltamath.com/app/assignment/33425151" }
          ]
        }
      },
      "2026-09-01": {
        videos: [
          { title: "Unit 1 Review", url: "https://youtu.be/d7jI8OXhSVw" }
        ],
        homework: [
          { label: "Unit 1 Test Practice (printable)", file: "files/AP_Calc_Unit1_Test_Practice.pdf" }
        ],
        homeworkAnswers: [
          { label: "Unit 1 Test Practice — Answer Key", file: "files/AP_Calc_Unit1_Test_Practice_Answers.pdf" }
        ]
      },
      "2026-09-03": {
        videos: [
          { title: "Unit 1 Review", url: "https://youtu.be/d7jI8OXhSVw" }
        ],
        homework: [
          { label: "Unit 1 Test Practice (printable)", file: "files/AP_Calc_Unit1_Test_Practice.pdf" }
        ],
        homeworkAnswers: [
          { label: "Unit 1 Test Practice — Answer Key", file: "files/AP_Calc_Unit1_Test_Practice_Answers.pdf" }
        ]
      },
      "2026-09-08": {
        notes: { label: "Guided Notes: 2.1–2.2", file: "files/AP_Calc_Unit2_Notes_2.1-2.2_Filled_In.pdf" },
        homework: [
          { label: "Homework 2.1 (blank)", file: "files/AP_Calc_Unit2_Homework_2.1.pdf" }
        ],
        homeworkAnswers: [
          { label: "Homework 2.1 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.1_Answer_Key.pdf" }
        ],
        videos: [
          { title: "2.1 — Defining Average and Instantaneous Rate of Change at a Point", url: "https://calculus.flippedmath.com/21-defining-average-and-instantaneous-rate-of-change-at-a-point.html" },
          { title: "Class Notes", url: "https://youtu.be/lTx1vapl5D4" }
        ],
        deltamath: [
          { label: "2.1", url: "https://www.deltamath.com/app/assignment/33766210" }
        ]
      },
      "2026-09-09": {
        notes: { label: "Guided Notes: 2.1–2.2", file: "files/AP_Calc_Unit2_Notes_2.1-2.2_Filled_In.pdf" },
        homework: [
          { label: "Homework 2.2 (blank)", file: "files/AP_Calc_Unit2_Homework_2.2.pdf" }
        ],
        homeworkAnswers: [
          { label: "Homework 2.2 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.2_Answer_Key.pdf" }
        ],
        videos: [
          { title: "2.2 — Defining the Derivative of a Function and Using Derivative Notation", url: "https://calculus.flippedmath.com/22-defining-the-derivative-of-a-function-and-using-derivative-notation.html" },
          { title: "Class Notes", url: "https://youtu.be/lTx1vapl5D4" }
        ],
        deltamath: [
          { label: "2.2", url: "https://www.deltamath.com/app/assignment/33766221" }
        ]
      },
      "2026-09-10": {
        notes: { label: "Guided Notes: 2.1–2.2", file: "files/AP_Calc_Unit2_Notes_2.1-2.2_Filled_In.pdf" },
        homework: [
          { label: "Homework 2.2 (blank)", file: "files/AP_Calc_Unit2_Homework_2.2.pdf" }
        ],
        homeworkAnswers: [
          { label: "Homework 2.2 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.2_Answer_Key.pdf" }
        ],
        videos: [
          { title: "2.2 — Defining the Derivative of a Function and Using Derivative Notation", url: "https://calculus.flippedmath.com/22-defining-the-derivative-of-a-function-and-using-derivative-notation.html" },
          { title: "Class Notes", url: "https://youtu.be/lTx1vapl5D4" }
        ],
        deltamath: [
          { label: "2.2", url: "https://www.deltamath.com/app/assignment/33766221" }
        ]
      },
      "2026-09-11": {
        notes: { label: "Guided Notes: 2.3–2.4", file: "files/AP_Calc_Unit2_Notes_2.3-2.4_Filled_In.pdf" },
        homework: [
          { label: "Homework 2.3 (blank)", file: "files/AP_Calc_Unit2_Homework_2.3.pdf" }
        ],
        homeworkAnswers: [
          { label: "Homework 2.3 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.3_Answer_Key.pdf" }
        ],
        videos: [
          { title: "2.3 — Estimating Derivatives of a Function at a Point", url: "https://calculus.flippedmath.com/23-estimating-derivatives-of-a-function-at-a-point.html" },
          { title: "Class Notes", url: "https://youtu.be/mRuXtB2LTVY" }
        ],
        deltamath: [
          { label: "2.3", url: "https://www.deltamath.com/app/assignment/33766197" }
        ],
        tools: [
          { label: "Desmos: Function & Derivative Grapher", url: "https://www.desmos.com/calculator/gm96qi1uw8" }
        ]
      },
      "2026-09-14": {
        notes: { label: "Guided Notes: 2.3–2.4", file: "files/AP_Calc_Unit2_Notes_2.3-2.4_Filled_In.pdf" },
        homework: [
          { label: "Homework 2.4 (blank)", file: "files/AP_Calc_Unit2_Homework_2.4.pdf" }
        ],
        homeworkAnswers: [
          { label: "Homework 2.4 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.4_Answer_Key.pdf" }
        ],
        videos: [
          { title: "2.4 — Connecting Differentiability and Continuity", url: "https://calculus.flippedmath.com/24-connecting-differentiability-and-continuity.html" },
          { title: "Class Notes", url: "https://youtu.be/5Ujpv5Tt56s" }
        ],
        deltamath: [
          { label: "2.4", url: "https://www.deltamath.com/app/assignment/33766175" }
        ],
        tools: [
          { label: "Desmos: Function & Derivative Grapher", url: "https://www.desmos.com/calculator/gm96qi1uw8" }
        ]
      },
      "2026-09-15": {
        notes: { label: "Guided Notes: 2.3–2.4", file: "files/AP_Calc_Unit2_Notes_2.3-2.4_Filled_In.pdf" },
        homework: [
          { label: "Homework 2.4 (blank)", file: "files/AP_Calc_Unit2_Homework_2.4.pdf" }
        ],
        homeworkAnswers: [
          { label: "Homework 2.4 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.4_Answer_Key.pdf" }
        ],
        videos: [
          { title: "2.4 — Connecting Differentiability and Continuity", url: "https://calculus.flippedmath.com/24-connecting-differentiability-and-continuity.html" },
          { title: "Class Notes", url: "https://youtu.be/5Ujpv5Tt56s" }
        ],
        deltamath: [
          { label: "2.4", url: "https://www.deltamath.com/app/assignment/33766175" }
        ],
        tools: [
          { label: "Desmos: Function & Derivative Grapher", url: "https://www.desmos.com/calculator/gm96qi1uw8" }
        ]
      },
      "2026-09-16": {
        "3rd": {
          notes: { label: "Guided Notes: 2.5–2.6", file: "files/AP_Calc_Unit2_Notes_2.5-2.6_Filled_In.pdf" },
          homework: [
            { label: "Homework 2.5 (blank)", file: "files/AP_Calc_Unit2_Homework_2.5.pdf" },
            { label: "Homework 2.6 (blank)", file: "files/AP_Calc_Unit2_Homework_2.6.pdf" }
          ],
          homeworkAnswers: [
            { label: "Homework 2.5 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.5_Answer_Key.pdf" },
            { label: "Homework 2.6 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.6_Answer_Key.pdf" }
          ],
          videos: [
            { title: "2.5 — Applying the Power Rule", url: "https://calculus.flippedmath.com/25-applying-the-power-rule.html" },
            { title: "2.6 — Derivative Rules: Constant, Sum, Difference, and Constant Multiple", url: "https://calculus.flippedmath.com/26-derivative-rules-constant-sum-difference-and-constant-multiple.html" }
          ],
          deltamath: [
            { label: "2.5", url: "https://www.deltamath.com/app/assignment/33766164" }
          ]
        },
        "5th": {
          notes: { label: "Guided Notes: 2.5–2.6", file: "files/AP_Calc_Unit2_Notes_2.5-2.6_Filled_In.pdf" },
          homework: [
            { label: "Homework 2.5 (blank)", file: "files/AP_Calc_Unit2_Homework_2.5.pdf" },
            { label: "Homework 2.6 (blank)", file: "files/AP_Calc_Unit2_Homework_2.6.pdf" },
            { label: "Homework 2.7 (blank)", file: "files/AP_Calc_Unit2_Homework_2.7.pdf" }
          ],
          homeworkAnswers: [
            { label: "Homework 2.5 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.5_Answer_Key.pdf" },
            { label: "Homework 2.6 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.6_Answer_Key.pdf" },
            { label: "Homework 2.7 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.7_Answer_Key.pdf" }
          ],
          videos: [
            { title: "2.5 — Applying the Power Rule", url: "https://calculus.flippedmath.com/25-applying-the-power-rule.html" },
            { title: "2.6 — Derivative Rules: Constant, Sum, Difference, and Constant Multiple", url: "https://calculus.flippedmath.com/26-derivative-rules-constant-sum-difference-and-constant-multiple.html" },
            { title: "2.7 — Derivatives of cos(x), sin(x), e^x, and ln(x)", url: "https://calculus.flippedmath.com/27-derivatives-of-cosx-sinx-ex-and-lnx.html" }
          ],
          deltamath: [
            { label: "2.5", url: "https://www.deltamath.com/app/assignment/33766164" },
            { label: "2.7", url: "https://www.deltamath.com/app/assignment/33766155" }
          ]
        }
      },
      "2026-09-17": {
        homework: [
          { label: "Homework 2.1 (blank)", file: "files/AP_Calc_Unit2_Homework_2.1.pdf" },
          { label: "Homework 2.2 (blank)", file: "files/AP_Calc_Unit2_Homework_2.2.pdf" },
          { label: "Homework 2.3 (blank)", file: "files/AP_Calc_Unit2_Homework_2.3.pdf" },
          { label: "Homework 2.4 (blank)", file: "files/AP_Calc_Unit2_Homework_2.4.pdf" },
          { label: "Homework 2.5 (blank)", file: "files/AP_Calc_Unit2_Homework_2.5.pdf" },
          { label: "Homework 2.6 (blank)", file: "files/AP_Calc_Unit2_Homework_2.6.pdf" },
          { label: "Homework 2.7 (blank)", file: "files/AP_Calc_Unit2_Homework_2.7.pdf" }
        ],
        homeworkAnswers: [
          { label: "Homework 2.1 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.1_Answer_Key.pdf" },
          { label: "Homework 2.2 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.2_Answer_Key.pdf" },
          { label: "Homework 2.3 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.3_Answer_Key.pdf" },
          { label: "Homework 2.4 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.4_Answer_Key.pdf" },
          { label: "Homework 2.5 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.5_Answer_Key.pdf" },
          { label: "Homework 2.6 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.6_Answer_Key.pdf" },
          { label: "Homework 2.7 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.7_Answer_Key.pdf" }
        ]
      },
      "2026-09-18": {
        notes: { label: "Guided Notes: 2.7–2.8", file: "files/AP_Calc_Unit2_Notes_2.7-2.8_Filled_In.pdf" },
        homework: [
          { label: "Homework 2.8 (blank)", file: "files/AP_Calc_Unit2_Homework_2.8.pdf" }
        ],
        homeworkAnswers: [
          { label: "Homework 2.8 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.8_Answer_Key.pdf" }
        ],
        videos: [
          { title: "2.8 — The Product Rule", url: "https://calculus.flippedmath.com/28-the-product-rule.html" }
        ],
        deltamath: [
          { label: "2.8", url: "https://www.deltamath.com/app/assignment/33766137" }
        ]
      },
      "2026-09-22": {
        notes: { label: "Guided Notes: 2.9–2.10", file: "files/AP_Calc_Unit2_Notes_2.9-2.10_Filled_In.pdf" },
        homework: [
          { label: "Homework 2.9 (blank)", file: "files/AP_Calc_Unit2_Homework_2.9.pdf" }
        ],
        homeworkAnswers: [
          { label: "Homework 2.9 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.9_Answer_Key.pdf" }
        ],
        videos: [
          { title: "2.9 — The Quotient Rule", url: "https://calculus.flippedmath.com/29-the-quotient-rule.html" }
        ],
        deltamath: [
          { label: "2.9", url: "https://www.deltamath.com/app/assignment/33766131" }
        ]
      },
      "2026-09-30": {
        notes: { label: "Notes 3.1 — Filled In", file: "files/AP_Calc_Unit3_Notes_3.1_Filled_In.pdf" },
        homework: [
          { label: "Homework 3.1 (blank) — \"Practice\" section only (first part covered today)", file: "files/AP_Calc_Unit3_Homework_3.1.pdf" }
        ],
        homeworkAnswers: [
          { label: "Homework 3.1 — Answer Key", file: "files/AP_Calc_Unit3_Homework_3.1_Answer_Key.pdf" }
        ],
        videos: [
          { title: "3.1 — The Chain Rule", url: "https://calculus.flippedmath.com/31-the-chain-rule.html" }
        ],
        deltamath: [
          { label: "3.1", url: "https://www.deltamath.com/app/assignment/33789578" }
        ]
      },
      "2026-10-01": {
        notes: { label: "Notes 3.1 — Filled In", file: "files/AP_Calc_Unit3_Notes_3.1_Filled_In.pdf" },
        homework: [
          { label: "Homework 3.1 (blank)", file: "files/AP_Calc_Unit3_Homework_3.1.pdf" }
        ],
        homeworkAnswers: [
          { label: "Homework 3.1 — Answer Key", file: "files/AP_Calc_Unit3_Homework_3.1_Answer_Key.pdf" }
        ],
        videos: [
          { title: "3.1 — The Chain Rule", url: "https://calculus.flippedmath.com/31-the-chain-rule.html" }
        ],
        deltamath: [
          { label: "3.1", url: "https://www.deltamath.com/app/assignment/33789578" }
        ]
      },
      "2026-10-05": {
        "3rd": {
          notes: { label: "Notes 3.2 — Filled In", file: "files/AP_Calc_Unit3_Notes_3.2_Filled_In.pdf" },
          homework: [
            { label: "Homework 3.2 (blank)", file: "files/AP_Calc_Unit3_Homework_3.2.pdf" }
          ],
          homeworkAnswers: [
            { label: "Homework 3.2 — Answer Key", file: "files/AP_Calc_Unit3_Homework_3.2_Answer_Key.pdf" }
          ],
          videos: [
            { title: "3.2 — Implicit Differentiation", url: "https://calculus.flippedmath.com/32-implicit-differentiation.html" }
          ],
          deltamath: [
            { label: "3.2", url: "https://www.deltamath.com/app/assignment/33789592" }
          ]
        },
        "5th": {
          notes: { label: "Notes 3.2 — Filled In", file: "files/AP_Calc_Unit3_Notes_3.2_Filled_In.pdf" },
          homework: [
            { label: "Homework 3.2 (blank)", file: "files/AP_Calc_Unit3_Homework_3.2.pdf" }
          ],
          homeworkAnswers: [
            { label: "Homework 3.2 — Answer Key", file: "files/AP_Calc_Unit3_Homework_3.2_Answer_Key.pdf" }
          ],
          videos: [
            { title: "3.2 — Implicit Differentiation", url: "https://calculus.flippedmath.com/32-implicit-differentiation.html" }
          ],
          deltamath: [
            { label: "3.2", url: "https://www.deltamath.com/app/assignment/33789592" }
          ]
        }
      },
      "2026-10-06": {
        "3rd": {
          notes: { label: "Notes 3.2 — Filled In", file: "files/AP_Calc_Unit3_Notes_3.2_Filled_In.pdf" },
          homework: [
            { label: "Homework 3.2 (blank)", file: "files/AP_Calc_Unit3_Homework_3.2.pdf" }
          ],
          homeworkAnswers: [
            { label: "Homework 3.2 — Answer Key", file: "files/AP_Calc_Unit3_Homework_3.2_Answer_Key.pdf" }
          ],
          videos: [
            { title: "3.2 — Implicit Differentiation", url: "https://calculus.flippedmath.com/32-implicit-differentiation.html" },
            { title: "3.3 — Differentiating Inverse Functions", url: "https://calculus.flippedmath.com/33-differentiating-inverse-functions.html" }
          ],
          deltamath: [
            { label: "3.2", url: "https://www.deltamath.com/app/assignment/33789592" }
          ]
        },
        "5th": {
          notes: { label: "Notes 3.3 — Filled In", file: "files/AP_Calc_Unit3_Notes_3.3_Filled_In.pdf" },
          homework: [
            { label: "Homework 3.3 (blank)", file: "files/AP_Calc_Unit3_Homework_3.3.pdf" }
          ],
          homeworkAnswers: [
            { label: "Homework 3.3 — Answer Key", file: "files/AP_Calc_Unit3_Homework_3.3_Answer_Key.pdf" }
          ],
          videos: [
            { title: "3.3 — Differentiating Inverse Functions", url: "https://calculus.flippedmath.com/33-differentiating-inverse-functions.html" }
          ],
          deltamath: [
            { label: "3.3", url: "https://www.deltamath.com/app/assignment/33789605" }
          ]
        }
      },
      "2026-10-08": {
        notes: { label: "Notes 3.4–3.6 — Filled In", file: "files/AP_Calc_Unit3_Notes_3.4-3.6_Filled_In.pdf" },
        homework: [
          { label: "Homework 3.4 (blank)", file: "files/AP_Calc_Unit3_Homework_3.4.pdf" }
        ],
        homeworkAnswers: [
          { label: "Homework 3.4 — Answer Key", file: "files/AP_Calc_Unit3_Homework_3.4_Answer_Key.pdf" }
        ],
        videos: [
          { title: "3.4 — Differentiating Inverse Trigonometric Functions", url: "https://calculus.flippedmath.com/34-differentiating-inverse-trigonometric-functions.html" }
        ],
        deltamath: [
          { label: "3.4", url: "https://www.deltamath.com/app/assignment/33789613" }
        ]
      },
      "2026-10-09": {
        notes: { label: "Notes 3.4–3.6 — Filled In", file: "files/AP_Calc_Unit3_Notes_3.4-3.6_Filled_In.pdf" },
        homework: [
          { label: "Homework 3.5 (blank)", file: "files/AP_Calc_Unit3_Homework_3.5.pdf" }
        ],
        homeworkAnswers: [
          { label: "Homework 3.5 — Answer Key", file: "files/AP_Calc_Unit3_Homework_3.5_Answer_Key.pdf" }
        ],
        videos: [
          { title: "3.5 — Selecting Procedures for Calculating Derivatives", url: "https://calculus.flippedmath.com/35-selecting-procedures-for-calculating-derivatives.html" }
        ],
        deltamath: [
          { label: "3.5", url: "https://www.deltamath.com/app/assignment/33789625" }
        ]
      },
      "2026-10-13": {
        notes: { label: "Notes 3.4–3.6 — Filled In", file: "files/AP_Calc_Unit3_Notes_3.4-3.6_Filled_In.pdf" },
        homework: [
          { label: "Homework 3.6 (blank)", file: "files/AP_Calc_Unit3_Homework_3.6.pdf" }
        ],
        homeworkAnswers: [
          { label: "Homework 3.6 — Answer Key", file: "files/AP_Calc_Unit3_Homework_3.6_Answer_Key.pdf" }
        ],
        videos: [
          { title: "3.6 — Calculating Higher-Order Derivatives", url: "https://calculus.flippedmath.com/36-calculating-higher-order-derivatives.html" },
          { title: "Unit 3 Review", url: "https://youtu.be/jRS-zokCBYg" }
        ],
        deltamath: [
          { label: "3.5 — finish this one (there is no DeltaMath for 3.6)", url: "https://www.deltamath.com/app/assignment/33789625" }
        ]
      },
      "2026-10-14": {
        videos: [
          { title: "Unit 3 Review", url: "https://youtu.be/jRS-zokCBYg" }
        ]
      },
      "2026-10-15": {
        videos: [
          { title: "Unit 3 Review", url: "https://youtu.be/jRS-zokCBYg" }
        ]
      },
      "2026-10-16": {
        videos: [
          { title: "Unit 3 Review", url: "https://youtu.be/jRS-zokCBYg" }
        ]
      },
      // ---- Unit 4 (Contextual Applications of Differentiation): links go to pages of the combined
      // Note/Homework packet and Answers PDFs (#page=N). DeltaMath links go to the DeltaMath home page. ----
      "2026-10-20": {
        assignments: [
          { label: "Blue Paper — Video Comparison: Straight-Line Motion (4.2) — due Thursday 10/22 at the start of class", file: "files/AP_Calc_Video_Comparison_Straight_Line_Motion_Blue_Paper.docx" }
        ],
        notes: { label: "Notes 4.1 (packet pp. 1–4)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=1" },
        homework: [
          { label: "Homework 4.1 (packet p. 5)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=5" }
        ],
        homeworkAnswers: [
          { label: "Homework 4.1 — Answers (p. 1)", file: "files/AP_Calc_Unit4_Answers.pdf#page=1" }
        ],
        videos: [
          { title: "4.1 — Interpreting the Meaning of the Derivative in Context", url: "https://calculus.flippedmath.com/41-interpreting-the-meaning-of-the-derivative-in-context.html" }
        ],
        deltamath: [
          { label: "4.1 — go to DeltaMath", url: "https://www.deltamath.com/" }
        ]
      },
      "2026-10-21": {
        assignments: [
          { label: "Blue Paper — Video Comparison: Straight-Line Motion (4.2) — due tomorrow (Thursday 10/22) at the start of class", file: "files/AP_Calc_Video_Comparison_Straight_Line_Motion_Blue_Paper.docx" }
        ],
        notes: { label: "Notes 4.2 (packet pp. 6–10)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=6" },
        homework: [
          { label: "Homework 4.2 (packet pp. 11–13)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=11" }
        ],
        homeworkAnswers: [
          { label: "Homework 4.2 — Answers (pp. 2–4)", file: "files/AP_Calc_Unit4_Answers.pdf#page=2" }
        ],
        videos: [
          { title: "4.2 — Straight-Line Motion: Connecting Position, Velocity, and Acceleration", url: "https://calculus.flippedmath.com/42-straight-line-motion-connecting-position-velocity-and-acceleration.html" }
        ],
        deltamath: [
          { label: "4.2 — go to DeltaMath", url: "https://www.deltamath.com/" }
        ]
      },
      "2026-10-22": {
        assignments: [
          { label: "Blue Paper — Video Comparison: Straight-Line Motion (4.2) — due today at the start of class", file: "files/AP_Calc_Video_Comparison_Straight_Line_Motion_Blue_Paper.docx" }
        ],
        notes: { label: "Notes 4.1 (packet pp. 1–4)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=1" },
        homework: [
          { label: "Homework 4.1 (packet p. 5)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=5" },
          { label: "Homework 4.2 (packet pp. 11–13)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=11" }
        ],
        homeworkAnswers: [
          { label: "Homework 4.1 — Answers (p. 1)", file: "files/AP_Calc_Unit4_Answers.pdf#page=1" },
          { label: "Homework 4.2 — Answers (pp. 2–4)", file: "files/AP_Calc_Unit4_Answers.pdf#page=2" }
        ],
        videos: [
          { title: "4.1 — Interpreting the Meaning of the Derivative in Context", url: "https://calculus.flippedmath.com/41-interpreting-the-meaning-of-the-derivative-in-context.html" },
          { title: "4.2 — Straight-Line Motion: Connecting Position, Velocity, and Acceleration", url: "https://calculus.flippedmath.com/42-straight-line-motion-connecting-position-velocity-and-acceleration.html" }
        ],
        deltamath: [
          { label: "4.1 and 4.2 — go to DeltaMath", url: "https://www.deltamath.com/" }
        ]
      },
      "2026-10-26": {
        notes: { label: "Notes 4.3 (packet pp. 14–16)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=14" },
        homework: [
          { label: "Homework 4.3 (packet pp. 17–19)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=17" }
        ],
        homeworkAnswers: [
          { label: "Homework 4.3 — Answers (pp. 5–7)", file: "files/AP_Calc_Unit4_Answers.pdf#page=5" }
        ],
        videos: [
          { title: "4.3 — Rates of Change in Applied Contexts Other Than Motion", url: "https://calculus.flippedmath.com/43-rates-of-change-in-applied-contexts-other-than-motion.html" }
        ],
        deltamath: [
          { label: "4.3 — go to DeltaMath", url: "https://www.deltamath.com/" }
        ]
      },
      "2026-10-27": {
        notes: { label: "Notes 4.4 (packet pp. 20–23)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=20" },
        homework: [
          { label: "Homework 4.4 (packet pp. 24–25)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=24" }
        ],
        homeworkAnswers: [
          { label: "Homework 4.4 — Answers (pp. 8–9)", file: "files/AP_Calc_Unit4_Answers.pdf#page=8" }
        ],
        videos: [
          { title: "4.4 — Introduction to Related Rates", url: "https://calculus.flippedmath.com/44-introduction-to-related-rates.html" },
          { title: "Unit 4 Review", url: "https://youtu.be/xkxe-7c1teY" }
        ],
        deltamath: [
          { label: "4.4 — go to DeltaMath", url: "https://www.deltamath.com/" }
        ]
      },
      "2026-10-28": {
        notes: { label: "Notes 4.5 (packet p. 26)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=26" },
        homework: [
          { label: "Homework 4.5 (packet pp. 27–29)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=27" }
        ],
        homeworkAnswers: [
          { label: "Homework 4.5 — Answers (pp. 10–12)", file: "files/AP_Calc_Unit4_Answers.pdf#page=10" }
        ],
        videos: [
          { title: "4.5 — Solving Related Rates Problems", url: "https://calculus.flippedmath.com/45-solving-related-rates-problems.html" }
        ],
        deltamath: [
          { label: "4.5 — go to DeltaMath", url: "https://www.deltamath.com/" }
        ]
      },
      "2026-10-29": {
        notes: { label: "Notes 4.6 (packet pp. 30–33)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=30" },
        homework: [
          { label: "Homework 4.6 (packet pp. 34–36)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=34" }
        ],
        homeworkAnswers: [
          { label: "Homework 4.6 — Answers (pp. 13–15)", file: "files/AP_Calc_Unit4_Answers.pdf#page=13" }
        ],
        videos: [
          { title: "4.6 — Approximating Values of a Function Using Local Linearity and Linearization", url: "https://youtu.be/d8rgqS7D910" }
        ],
        deltamath: [
          { label: "4.6 — go to DeltaMath", url: "https://www.deltamath.com/" }
        ]
      },
      "2026-11-02": {
        notes: { label: "Notes 4.7 (packet pp. 37–41)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=37" },
        homework: [
          { label: "Homework 4.7 (packet pp. 42–43)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=42" }
        ],
        homeworkAnswers: [
          { label: "Homework 4.7 — Answers (pp. 16–17)", file: "files/AP_Calc_Unit4_Answers.pdf#page=16" }
        ],
        videos: [
          { title: "4.7 — Using L'Hospital's Rule for Determining Limits of Indeterminate Forms", url: "https://youtu.be/e0BBsMXadoQ" }
        ],
        deltamath: [
          { label: "4.7 — go to DeltaMath", url: "https://www.deltamath.com/" }
        ]
      },
      "2026-11-03": {
        videos: [
          { title: "Unit 4 Review", url: "https://youtu.be/xkxe-7c1teY" }
        ]
      },
      "2026-11-04": {
        videos: [
          { title: "Unit 4 Review", url: "https://youtu.be/xkxe-7c1teY" }
        ]
      },
      "2026-11-05": {
        videos: [
          { title: "Unit 4 Review", url: "https://youtu.be/xkxe-7c1teY" }
        ]
      },
      "2026-11-06": {
        videos: [
          { title: "Unit 4 Review", url: "https://youtu.be/xkxe-7c1teY" }
        ]
      },
      "2026-11-09": {
        videos: [
          { title: "Unit 4 Review", url: "https://youtu.be/xkxe-7c1teY" }
        ]
      },
      "2026-11-10": {
        videos: [
          { title: "Unit 4 Review", url: "https://youtu.be/xkxe-7c1teY" }
        ]
      }
    },

    units: [
      {
        id: "course-wide",
        name: "Course-Wide Resources",
        resources: [
          { label: "AP Calculus Test Cycle Guide — read this first!", file: "files/AP_Calc_Test_Cycle_Guide.docx" }
        ]
      },
      {
        id: "unit1",
        name: "Unit 1: Limits and Continuity",
        resources: [
          { label: "Homework Answer Key (Lessons 1.1–1.9)", file: "files/AP_Calc_Unit1_Homework_Answer_Key.pdf" },
          { label: "Guided Notes — Filled In (Lessons 1.1–1.16)", file: "files/AP_Calc_Unit1_Guided_Notes_Filled_In.pdf" },
          { label: "Unit 1 Review (video)", file: "https://youtu.be/d7jI8OXhSVw" }
        ]
      },
      {
        id: "unit2",
        name: "Unit 2: Differentiation (Definition and Basic Rules)",
        resources: [
          { label: "Derivative Rules Reference Sheet", file: "files/AP_Calc_Unit2_Derivative_Rules_Reference.pdf" },
          { label: "Note Packet (blank)", file: "files/AP_Calc_Unit2_Note_Packet_Blank.pdf" },
          { label: "Notes Filled In — 2.1–2.2", file: "files/AP_Calc_Unit2_Notes_2.1-2.2_Filled_In.pdf" },
          { label: "Notes Filled In — 2.3–2.4", file: "files/AP_Calc_Unit2_Notes_2.3-2.4_Filled_In.pdf" },
          { label: "Notes Filled In — 2.5–2.6", file: "files/AP_Calc_Unit2_Notes_2.5-2.6_Filled_In.pdf" },
          { label: "Notes Filled In — 2.7–2.8", file: "files/AP_Calc_Unit2_Notes_2.7-2.8_Filled_In.pdf" },
          { label: "Notes Filled In — 2.9–2.10", file: "files/AP_Calc_Unit2_Notes_2.9-2.10_Filled_In.pdf" },
          { label: "Homework 2.1 (blank)", file: "files/AP_Calc_Unit2_Homework_2.1.pdf" },
          { label: "Homework 2.1 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.1_Answer_Key.pdf" },
          { label: "Homework 2.2 (blank)", file: "files/AP_Calc_Unit2_Homework_2.2.pdf" },
          { label: "Homework 2.2 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.2_Answer_Key.pdf" },
          { label: "Homework 2.3 (blank)", file: "files/AP_Calc_Unit2_Homework_2.3.pdf" },
          { label: "Homework 2.3 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.3_Answer_Key.pdf" },
          { label: "Homework 2.4 (blank)", file: "files/AP_Calc_Unit2_Homework_2.4.pdf" },
          { label: "Homework 2.4 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.4_Answer_Key.pdf" },
          { label: "Desmos: Function & Derivative Grapher (for 2.3/2.4)", file: "https://www.desmos.com/calculator/gm96qi1uw8" },
          { label: "Homework 2.5 (blank)", file: "files/AP_Calc_Unit2_Homework_2.5.pdf" },
          { label: "Homework 2.5 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.5_Answer_Key.pdf" },
          { label: "Homework 2.6 (blank)", file: "files/AP_Calc_Unit2_Homework_2.6.pdf" },
          { label: "Homework 2.6 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.6_Answer_Key.pdf" },
          { label: "Homework 2.7 (blank)", file: "files/AP_Calc_Unit2_Homework_2.7.pdf" },
          { label: "Homework 2.7 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.7_Answer_Key.pdf" },
          { label: "Homework 2.8 (blank)", file: "files/AP_Calc_Unit2_Homework_2.8.pdf" },
          { label: "Homework 2.8 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.8_Answer_Key.pdf" },
          { label: "Homework 2.9 (blank)", file: "files/AP_Calc_Unit2_Homework_2.9.pdf" },
          { label: "Homework 2.9 — Answer Key", file: "files/AP_Calc_Unit2_Homework_2.9_Answer_Key.pdf" }
        ]
      },
      {
        id: "unit3",
        name: "Unit 3: Differentiation: Composite, Implicit, and Inverse Functions",
        resources: [
          { label: "Notes 3.1 (blank)", file: "files/AP_Calc_Unit3_Notes_3.1.pdf" },
          { label: "Notes 3.1 — Filled In", file: "files/AP_Calc_Unit3_Notes_3.1_Filled_In.pdf" },
          { label: "Homework 3.1 (blank)", file: "files/AP_Calc_Unit3_Homework_3.1.pdf" },
          { label: "Homework 3.1 — Answer Key", file: "files/AP_Calc_Unit3_Homework_3.1_Answer_Key.pdf" },
          { label: "Notes 3.2 (blank)", file: "files/AP_Calc_Unit3_Notes_3.2.pdf" },
          { label: "Notes 3.2 — Filled In", file: "files/AP_Calc_Unit3_Notes_3.2_Filled_In.pdf" },
          { label: "Homework 3.2 (blank)", file: "files/AP_Calc_Unit3_Homework_3.2.pdf" },
          { label: "Homework 3.2 — Answer Key", file: "files/AP_Calc_Unit3_Homework_3.2_Answer_Key.pdf" },
          { label: "Notes 3.3 (blank)", file: "files/AP_Calc_Unit3_Notes_3.3.pdf" },
          { label: "Notes 3.3 — Filled In", file: "files/AP_Calc_Unit3_Notes_3.3_Filled_In.pdf" },
          { label: "Homework 3.3 (blank)", file: "files/AP_Calc_Unit3_Homework_3.3.pdf" },
          { label: "Homework 3.3 — Answer Key", file: "files/AP_Calc_Unit3_Homework_3.3_Answer_Key.pdf" },
          { label: "Notes 3.4–3.6 (blank)", file: "files/AP_Calc_Unit3_Notes_3.4-3.6.pdf" },
          { label: "Notes 3.4–3.6 — Filled In", file: "files/AP_Calc_Unit3_Notes_3.4-3.6_Filled_In.pdf" },
          { label: "Homework 3.4 (blank)", file: "files/AP_Calc_Unit3_Homework_3.4.pdf" },
          { label: "Homework 3.4 — Answer Key", file: "files/AP_Calc_Unit3_Homework_3.4_Answer_Key.pdf" },
          { label: "Homework 3.5 (blank)", file: "files/AP_Calc_Unit3_Homework_3.5.pdf" },
          { label: "Homework 3.5 — Answer Key", file: "files/AP_Calc_Unit3_Homework_3.5_Answer_Key.pdf" },
          { label: "Homework 3.6 (blank)", file: "files/AP_Calc_Unit3_Homework_3.6.pdf" },
          { label: "Homework 3.6 — Answer Key", file: "files/AP_Calc_Unit3_Homework_3.6_Answer_Key.pdf" },
          { label: "Unit 3 Review (video)", file: "https://youtu.be/jRS-zokCBYg" }
        ]
      },
      {
        id: "unit4",
        name: "Unit 4: Contextual Applications of Differentiation",
        resources: [
          { label: "Note Packet and Homework Packet — all of Unit 4", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf" },
          { label: "Answers — all of Unit 4 homework", file: "files/AP_Calc_Unit4_Answers.pdf" },
          { label: "Notes 4.1 (packet pp. 1–4)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=1" },
          { label: "Homework 4.1 (packet p. 5)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=5" },
          { label: "Homework 4.1 — Answers (p. 1)", file: "files/AP_Calc_Unit4_Answers.pdf#page=1" },
          { label: "Notes 4.2 (packet pp. 6–10)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=6" },
          { label: "Homework 4.2 (packet pp. 11–13)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=11" },
          { label: "Homework 4.2 — Answers (pp. 2–4)", file: "files/AP_Calc_Unit4_Answers.pdf#page=2" },
          { label: "Notes 4.3 (packet pp. 14–16)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=14" },
          { label: "Homework 4.3 (packet pp. 17–19)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=17" },
          { label: "Homework 4.3 — Answers (pp. 5–7)", file: "files/AP_Calc_Unit4_Answers.pdf#page=5" },
          { label: "Notes 4.4 (packet pp. 20–23)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=20" },
          { label: "Homework 4.4 (packet pp. 24–25)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=24" },
          { label: "Homework 4.4 — Answers (pp. 8–9)", file: "files/AP_Calc_Unit4_Answers.pdf#page=8" },
          { label: "Notes 4.5 (packet p. 26)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=26" },
          { label: "Homework 4.5 (packet pp. 27–29)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=27" },
          { label: "Homework 4.5 — Answers (pp. 10–12)", file: "files/AP_Calc_Unit4_Answers.pdf#page=10" },
          { label: "Notes 4.6 (packet pp. 30–33)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=30" },
          { label: "Homework 4.6 (packet pp. 34–36)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=34" },
          { label: "Homework 4.6 — Answers (pp. 13–15)", file: "files/AP_Calc_Unit4_Answers.pdf#page=13" },
          { label: "Notes 4.7 (packet pp. 37–41)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=37" },
          { label: "Homework 4.7 (packet pp. 42–43)", file: "files/AP_Calc_Unit4_Note_and_Homework_Packet.pdf#page=42" },
          { label: "Homework 4.7 — Answers (pp. 16–17)", file: "files/AP_Calc_Unit4_Answers.pdf#page=16" },
          { label: "Unit 4 Review (video)", file: "https://youtu.be/xkxe-7c1teY" }
        ]
      },
      {
        id: "unit5",
        name: "Unit 5: Analytical Applications of Differentiation",
        resources: [
          { label: "Notes and Solutions — 5.2–5.6", file: "files/AP_Calc_Unit5_Notes_and_Solutions_5.2-5.6.pdf" },
          { label: "Notes and Solutions — 5.7–5.12", file: "files/AP_Calc_Unit5_Notes_and_Solutions_5.7-5.12.pdf" },
          { label: "Packet 5.1", file: "files/AP_Calc_Unit5_Packet_5.1.pdf" },
          { label: "Packet 5.1 — Solutions", file: "files/AP_Calc_Unit5_Packet_5.1_Solutions.pdf" },
          { label: "Packet 5.2", file: "files/AP_Calc_Unit5_Packet_5.2.pdf" },
          { label: "Packet 5.2 — Solutions", file: "files/AP_Calc_Unit5_Packet_5.2_Solutions.pdf" },
          { label: "Packet 5.3", file: "files/AP_Calc_Unit5_Packet_5.3.pdf" },
          { label: "Packet 5.3 — Solutions", file: "files/AP_Calc_Unit5_Packet_5.3_Solutions.pdf" },
          { label: "Packet 5.4", file: "files/AP_Calc_Unit5_Packet_5.4.pdf" },
          { label: "Packet 5.4 — Solutions", file: "files/AP_Calc_Unit5_Packet_5.4_Solutions.pdf" },
          { label: "Packet 5.5", file: "files/AP_Calc_Unit5_Packet_5.5.pdf" },
          { label: "Packet 5.5 — Solutions", file: "files/AP_Calc_Unit5_Packet_5.5_Solutions.pdf" },
          { label: "Packet 5.6", file: "files/AP_Calc_Unit5_Packet_5.6.pdf" },
          { label: "Packet 5.6 — Solutions", file: "files/AP_Calc_Unit5_Packet_5.6_Solutions.pdf" },
          { label: "Mid-Unit 5 Review", file: "files/AP_Calc_Unit5_Mid-Unit_Review.pdf" },
          { label: "Mid-Unit 5 Review — Solutions", file: "files/AP_Calc_Unit5_Mid-Unit_Review_Solutions.pdf" },
          { label: "Unit 5 Quiz (video 1)", file: "https://youtu.be/LekPE8m9wF8" },
          { label: "Unit 5 Quiz (video 2)", file: "https://youtu.be/qtdF_J0Tkdg" },
          { label: "Packet 5.7", file: "files/AP_Calc_Unit5_Packet_5.7.pdf" },
          { label: "Packet 5.7 — Solutions", file: "files/AP_Calc_Unit5_Packet_5.7_Solutions.pdf" },
          { label: "Packet 5.8", file: "files/AP_Calc_Unit5_Packet_5.8.pdf" },
          { label: "Packet 5.8 — Solutions", file: "files/AP_Calc_Unit5_Packet_5.8_Solutions.pdf" },
          { label: "Packet 5.9", file: "files/AP_Calc_Unit5_Packet_5.9.pdf" },
          { label: "Packet 5.9 — Solutions", file: "files/AP_Calc_Unit5_Packet_5.9_Solutions.pdf" },
          { label: "Packet 5.10", file: "files/AP_Calc_Unit5_Packet_5.10.pdf" },
          { label: "Packet 5.10 — Solutions", file: "files/AP_Calc_Unit5_Packet_5.10_Solutions.pdf" },
          { label: "Packet 5.11", file: "files/AP_Calc_Unit5_Packet_5.11.pdf" },
          { label: "Packet 5.11 — Solutions", file: "files/AP_Calc_Unit5_Packet_5.11_Solutions.pdf" },
          { label: "Packet 5.12", file: "files/AP_Calc_Unit5_Packet_5.12.pdf" },
          { label: "Packet 5.12 — Solutions", file: "files/AP_Calc_Unit5_Packet_5.12_Solutions.pdf" },
          { label: "Unit 5 Review (video)", file: "https://youtu.be/a84Tdv1V5dE" }
        ]
      }
    ],

    // ---- Games tab: interactive practice games. Each is a standalone HTML
    // page in games/ that opens in a new tab. To add a game, copy its .html
    // into games/ and add an entry here. ----
    games: [
      { unit: "Unit 5: Analytical Applications of Differentiation", items: [
        { title: "Matching Game", file: "games/unit5-matching-game.html",
          description: "Match 12 graphs of f to the graph of f′, the description of f, and the description of f′. Drag a card onto a spot, or tap a card and then tap the spot." },
        { title: "Two Truths and a Lie", file: "games/unit5-two-truths-and-a-lie.html",
          description: "Each card gives a fact about a function. Two of the three statements must be true. Find the lie on all 13 cards." }
      ] }
    ],

    // ---- Deriver's License: 25 DeltaMath derivative quizzes. "topics" is what
    // appears on the real quiz; "problems" are original practice questions with
    // reveal-answer. Add or edit problems any time. ----
    deriversLicense: [
      { quiz: 1, title: "Power Rule (No Radicals)",
        topics: ["Power Rule Single Term (Non-Constant)", "(2) Derivatives of Polynomials", "(2) Power Rule Level 2 (x in Denominator)", "Power Rule Single Term (Constant)"],
        problems: [
          { prompt: "Find f′(x) if f(x) = 7x<sup>5</sup>.", answer: "f′(x) = 35x<sup>4</sup>" },
          { prompt: "Find f′(x) if f(x) = 4x<sup>3</sup> − 6x<sup>2</sup> + 5x − 9.", answer: "f′(x) = 12x<sup>2</sup> − 12x + 5" },
          { prompt: "Find g′(x) if g(x) = −2x<sup>4</sup> + x<sup>3</sup>/3 + 8x.", answer: "g′(x) = −8x<sup>3</sup> + x<sup>2</sup> + 8" },
          { prompt: "Find f′(x) if f(x) = 3/x<sup>2</sup>. (Rewrite with a negative exponent first.)", answer: "f(x) = 3x<sup>−2</sup>, so f′(x) = −6x<sup>−3</sup> = −6/x<sup>3</sup>" },
          { prompt: "Find f′(x) if f(x) = 5/(2x<sup>3</sup>).", answer: "f(x) = (5/2)x<sup>−3</sup>, so f′(x) = −(15/2)x<sup>−4</sup> = −15/(2x<sup>4</sup>)" },
          { prompt: "Find f′(x) if f(x) = π<sup>3</sup>.", answer: "f′(x) = 0 — π<sup>3</sup> is just a constant." }
        ] },
      { quiz: 2, title: "Power Rule (Radicals)",
        topics: ["(3) Power Rule Level 2 (Radical in Numerator)", "(3) Power Rule Level 2 (Radical in Denominator)"],
        problems: [
          { prompt: "Find f′(x) if f(x) = 6√x.", answer: "f(x) = 6x<sup>1/2</sup>, so f′(x) = 3x<sup>−1/2</sup> = 3/√x" },
          { prompt: "Find f′(x) if f(x) = 4∛x.", answer: "f(x) = 4x<sup>1/3</sup>, so f′(x) = (4/3)x<sup>−2/3</sup> = 4/(3∛(x<sup>2</sup>))" },
          { prompt: "Find f′(x) if f(x) = 5√(x<sup>3</sup>).", answer: "f(x) = 5x<sup>3/2</sup>, so f′(x) = (15/2)x<sup>1/2</sup> = (15/2)√x" },
          { prompt: "Find f′(x) if f(x) = 2/√x.", answer: "f(x) = 2x<sup>−1/2</sup>, so f′(x) = −x<sup>−3/2</sup> = −1/(x√x)" },
          { prompt: "Find f′(x) if f(x) = 3/∛x.", answer: "f(x) = 3x<sup>−1/3</sup>, so f′(x) = −x<sup>−4/3</sup> = −1/(x∛x)" },
          { prompt: "Find f′(x) if f(x) = 8/√(x<sup>3</sup>).", answer: "f(x) = 8x<sup>−3/2</sup>, so f′(x) = −12x<sup>−5/2</sup> = −12/(x<sup>2</sup>√x)" }
        ] },
      { quiz: 3, title: "Power Rule (Mixed)",
        topics: ["Power Rule Level 2 (Radical in Numerator)", "Power Rule Single Term (Non-Constant)", "Derivatives of Polynomials", "Power Rule Single Term (Constant)", "Power Rule Level 2 (Radical in Denominator)", "Power Rule Level 2 (x in Denominator)"],
        problems: [
          { prompt: "Find f′(x) if f(x) = 12∛x.", answer: "f′(x) = 4x<sup>−2/3</sup> = 4/∛(x<sup>2</sup>)" },
          { prompt: "Find f′(x) if f(x) = (3/4)x<sup>8</sup>.", answer: "f′(x) = 6x<sup>7</sup>" },
          { prompt: "Find f′(x) if f(x) = x<sup>5</sup> − 3x<sup>4</sup> + 2x<sup>2</sup> − 7.", answer: "f′(x) = 5x<sup>4</sup> − 12x<sup>3</sup> + 4x" },
          { prompt: "Find f′(x) if f(x) = √5.", answer: "f′(x) = 0 — √5 is a constant (don't treat it like √x!)." },
          { prompt: "Find f′(x) if f(x) = 6/∛(x<sup>2</sup>).", answer: "f(x) = 6x<sup>−2/3</sup>, so f′(x) = −4x<sup>−5/3</sup> = −4/(x∛(x<sup>2</sup>))" },
          { prompt: "Find f′(x) if f(x) = 4/(3x<sup>4</sup>).", answer: "f(x) = (4/3)x<sup>−4</sup>, so f′(x) = −(16/3)x<sup>−5</sup> = −16/(3x<sup>5</sup>)" }
        ] },
      { quiz: 4, title: "Important Derivatives",
        topics: ["(2) Basic Trig Derivatives (No Chain Rule Required)", "(2) Derivative of e<sup>x</sup> (No Chain Rule) (Sum and Difference)", "(2) Derivative of ln x (No Chain Rule) (Sum and Difference)"],
        problems: [
          { prompt: "Find f′(x) if f(x) = 5 sin x − 2 cos x.", answer: "f′(x) = 5 cos x + 2 sin x" },
          { prompt: "Find f′(x) if f(x) = tan x + 3 sec x.", answer: "f′(x) = sec<sup>2</sup>x + 3 sec x tan x" },
          { prompt: "Find f′(x) if f(x) = cot x − csc x.", answer: "f′(x) = −csc<sup>2</sup>x + csc x cot x" },
          { prompt: "Find f′(x) if f(x) = 4e<sup>x</sup> − x<sup>2</sup>.", answer: "f′(x) = 4e<sup>x</sup> − 2x" },
          { prompt: "Find f′(x) if f(x) = e<sup>x</sup> + 7x.", answer: "f′(x) = e<sup>x</sup> + 7" },
          { prompt: "Find f′(x) if f(x) = 3 ln x + x<sup>3</sup>.", answer: "f′(x) = 3/x + 3x<sup>2</sup>" },
          { prompt: "Find f′(x) if f(x) = 2x − 6 ln x.", answer: "f′(x) = 2 − 6/x" }
        ] },
      { quiz: 5, title: "Product Rule (Polynomials and Trig Functions)",
        topics: ["Product Rule (Level 1) (No Negative Exponents)", "Product Rule (Level 1) (Negative Exponents Present)", "Product Rule (Level 2) (Form: (polynomial) · trig)", "Product Rule (Level 2) (Form: ax<sup>n</sup> · trig)", "Product Rule (Level 2) (Form: (radical) · trig)", "Product Rule (Level 2) (Form: (term + term) · trig)"],
        problems: [
          { prompt: "Find f′(x) if f(x) = (x<sup>2</sup> + 3)(x<sup>3</sup> − 2x).", answer: "f′(x) = 2x(x<sup>3</sup> − 2x) + (x<sup>2</sup> + 3)(3x<sup>2</sup> − 2) = 5x<sup>4</sup> + 3x<sup>2</sup> − 6" },
          { prompt: "Find f′(x) if f(x) = (x<sup>−2</sup> + 4x)(x<sup>3</sup> + 1).", answer: "f′(x) = (−2x<sup>−3</sup> + 4)(x<sup>3</sup> + 1) + (x<sup>−2</sup> + 4x)(3x<sup>2</sup>) = 16x<sup>3</sup> + 5 − 2x<sup>−3</sup>" },
          { prompt: "Find f′(x) if f(x) = (x<sup>2</sup> − 3x + 2) sin x.", answer: "f′(x) = (2x − 3) sin x + (x<sup>2</sup> − 3x + 2) cos x" },
          { prompt: "Find f′(x) if f(x) = 4x<sup>3</sup> cos x.", answer: "f′(x) = 12x<sup>2</sup> cos x − 4x<sup>3</sup> sin x" },
          { prompt: "Find f′(x) if f(x) = √x tan x.", answer: "f′(x) = (1/(2√x)) tan x + √x sec<sup>2</sup>x" },
          { prompt: "Find f′(x) if f(x) = (5x − x<sup>4</sup>) sec x.", answer: "f′(x) = (5 − 4x<sup>3</sup>) sec x + (5x − x<sup>4</sup>) sec x tan x" }
        ] },
      { quiz: 6, title: "Product Rule (e<sup>x</sup> and ln x)",
        topics: ["(3) Derivative of e<sup>x</sup> (No Chain Rule) (Product)", "(3) Derivative of ln x (No Chain Rule) (Product)"],
        problems: [
          { prompt: "Find f′(x) if f(x) = x<sup>2</sup>e<sup>x</sup>.", answer: "f′(x) = 2xe<sup>x</sup> + x<sup>2</sup>e<sup>x</sup> = e<sup>x</sup>(x<sup>2</sup> + 2x)" },
          { prompt: "Find f′(x) if f(x) = (3x − 1)e<sup>x</sup>.", answer: "f′(x) = 3e<sup>x</sup> + (3x − 1)e<sup>x</sup> = e<sup>x</sup>(3x + 2)" },
          { prompt: "Find f′(x) if f(x) = √x · e<sup>x</sup>.", answer: "f′(x) = e<sup>x</sup>/(2√x) + √x e<sup>x</sup>" },
          { prompt: "Find f′(x) if f(x) = x<sup>3</sup> ln x.", answer: "f′(x) = 3x<sup>2</sup> ln x + x<sup>3</sup>(1/x) = 3x<sup>2</sup> ln x + x<sup>2</sup>" },
          { prompt: "Find f′(x) if f(x) = (x<sup>2</sup> + 1) ln x.", answer: "f′(x) = 2x ln x + (x<sup>2</sup> + 1)/x" },
          { prompt: "Find f′(x) if f(x) = e<sup>x</sup> ln x.", answer: "f′(x) = e<sup>x</sup> ln x + e<sup>x</sup>/x" }
        ] },
      { quiz: 7, title: "Quotient Rule",
        topics: ["Quotient Rule", "Derivative of e<sup>x</sup> (No Chain Rule) (Quotient)", "Derivative of ln x (No Chain Rule) (Quotient)"],
        problems: [
          { prompt: "Find f′(x) if f(x) = (x<sup>2</sup> + 1)/(x − 3).", answer: "f′(x) = [2x(x − 3) − (x<sup>2</sup> + 1)(1)]/(x − 3)<sup>2</sup> = (x<sup>2</sup> − 6x − 1)/(x − 3)<sup>2</sup>" },
          { prompt: "Find f′(x) if f(x) = e<sup>x</sup>/(x<sup>2</sup> + 4).", answer: "f′(x) = [e<sup>x</sup>(x<sup>2</sup> + 4) − e<sup>x</sup>(2x)]/(x<sup>2</sup> + 4)<sup>2</sup> = e<sup>x</sup>(x<sup>2</sup> − 2x + 4)/(x<sup>2</sup> + 4)<sup>2</sup>" },
          { prompt: "Find f′(x) if f(x) = (ln x)/x<sup>3</sup>.", answer: "f′(x) = [(1/x)x<sup>3</sup> − (ln x)(3x<sup>2</sup>)]/x<sup>6</sup> = (1 − 3 ln x)/x<sup>4</sup>" }
        ] },
      { quiz: 8, title: "Trig Derivatives",
        topics: ["(6) All Trig Derivatives (Chain Rule Not Required)"],
        problems: [
          { prompt: "Find f′(x) if f(x) = 4 cos x.", answer: "f′(x) = −4 sin x" },
          { prompt: "Find f′(x) if f(x) = tan x − x.", answer: "f′(x) = sec<sup>2</sup>x − 1" },
          { prompt: "Find f′(x) if f(x) = 2 sec x.", answer: "f′(x) = 2 sec x tan x" },
          { prompt: "Find f′(x) if f(x) = −5 csc x.", answer: "f′(x) = 5 csc x cot x" },
          { prompt: "Find f′(x) if f(x) = 3 cot x.", answer: "f′(x) = −3 csc<sup>2</sup>x" },
          { prompt: "Find f′(x) if f(x) = x<sup>2</sup> + sin x.", answer: "f′(x) = 2x + cos x" }
        ] },
      { quiz: 9, title: "Chain Rule Level 1",
        topics: ["(5) Chain Rule Level 1"],
        problems: [
          { prompt: "Find f′(x) if f(x) = (3x + 2)<sup>5</sup>.", answer: "f′(x) = 5(3x + 2)<sup>4</sup>(3) = 15(3x + 2)<sup>4</sup>" },
          { prompt: "Find f′(x) if f(x) = (x<sup>2</sup> − 4x)<sup>3</sup>.", answer: "f′(x) = 3(x<sup>2</sup> − 4x)<sup>2</sup>(2x − 4)" },
          { prompt: "Find f′(x) if f(x) = √(5x − 1).", answer: "f′(x) = 5/(2√(5x − 1))" },
          { prompt: "Find f′(x) if f(x) = (x<sup>4</sup> + 1)<sup>−2</sup>.", answer: "f′(x) = −2(x<sup>4</sup> + 1)<sup>−3</sup>(4x<sup>3</sup>) = −8x<sup>3</sup>/(x<sup>4</sup> + 1)<sup>3</sup>" },
          { prompt: "Find f′(x) if f(x) = (7 − 2x)<sup>4</sup>.", answer: "f′(x) = 4(7 − 2x)<sup>3</sup>(−2) = −8(7 − 2x)<sup>3</sup>" }
        ] },
      { quiz: 10, title: "Chain Rule Level 2",
        topics: ["Chain Rule Level 2 (Outer power in numerator)", "Chain Rule Level 2 (Outer power in denominator)", "Chain Rule Level 2 (Outer radical in numerator)", "Chain Rule Level 2 (Outer radical in denominator)"],
        problems: [
          { prompt: "Find f′(x) if f(x) = 4(x<sup>3</sup> + 2x)<sup>5</sup>.", answer: "f′(x) = 20(x<sup>3</sup> + 2x)<sup>4</sup>(3x<sup>2</sup> + 2)" },
          { prompt: "Find f′(x) if f(x) = 6/(x<sup>2</sup> + 1)<sup>3</sup>.", answer: "f(x) = 6(x<sup>2</sup> + 1)<sup>−3</sup>, so f′(x) = −18(x<sup>2</sup> + 1)<sup>−4</sup>(2x) = −36x/(x<sup>2</sup> + 1)<sup>4</sup>" },
          { prompt: "Find f′(x) if f(x) = 3√(x<sup>2</sup> + 5x).", answer: "f′(x) = 3(2x + 5)/(2√(x<sup>2</sup> + 5x))" },
          { prompt: "Find f′(x) if f(x) = 10/√(4x − 1).", answer: "f(x) = 10(4x − 1)<sup>−1/2</sup>, so f′(x) = −5(4x − 1)<sup>−3/2</sup>(4) = −20/(4x − 1)<sup>3/2</sup>" }
        ] },
      { quiz: 11, title: "Chain Rule Level 3",
        topics: ["(1) All Trig Derivatives (Chain Rule Not Required)", "(2) All Trig Derivatives (Multiple of x)", "(2) All Trig Derivatives (Trig Function to a Power)"],
        problems: [
          { prompt: "Find f′(x) if f(x) = sec x.", answer: "f′(x) = sec x tan x" },
          { prompt: "Find f′(x) if f(x) = tan(3x).", answer: "f′(x) = 3 sec<sup>2</sup>(3x)" },
          { prompt: "Find f′(x) if f(x) = 2 cos(5x).", answer: "f′(x) = −10 sin(5x)" },
          { prompt: "Find f′(x) if f(x) = sin<sup>3</sup>x.", answer: "f(x) = (sin x)<sup>3</sup>, so f′(x) = 3 sin<sup>2</sup>x cos x" },
          { prompt: "Find f′(x) if f(x) = cos<sup>4</sup>x.", answer: "f′(x) = 4 cos<sup>3</sup>x (−sin x) = −4 cos<sup>3</sup>x sin x" }
        ] },
      { quiz: 12, title: "Chain Rule Level 4",
        topics: ["(1) Form a·√(trig(x))", "(1) Form a·trig<sup>n</sup>(x)", "(1) Form a·trig(polynomial)", "(1) Form a·trig(b√x)"],
        problems: [
          { prompt: "Find f′(x) if f(x) = 6√(sin x).", answer: "f′(x) = 6 · cos x/(2√(sin x)) = 3 cos x/√(sin x)" },
          { prompt: "Find f′(x) if f(x) = 5 cos<sup>3</sup>x.", answer: "f′(x) = 15 cos<sup>2</sup>x (−sin x) = −15 cos<sup>2</sup>x sin x" },
          { prompt: "Find f′(x) if f(x) = 2 sin(x<sup>2</sup> + 3x).", answer: "f′(x) = 2(2x + 3) cos(x<sup>2</sup> + 3x)" },
          { prompt: "Find f′(x) if f(x) = 4 tan(3√x).", answer: "f′(x) = 4 sec<sup>2</sup>(3√x) · 3/(2√x) = 6 sec<sup>2</sup>(3√x)/√x" }
        ] },
      { quiz: 13, title: "Chain Rule Level 5 (e<sup>x</sup> and ln x)",
        topics: ["(3) Derivative of e<sup>(inside)</sup>", "(3) Derivative of ln(inside)"],
        problems: [
          { prompt: "Find f′(x) if f(x) = e<sup>5x</sup>.", answer: "f′(x) = 5e<sup>5x</sup>" },
          { prompt: "Find f′(x) if f(x) = e<sup>x<sup>2</sup> − 3x</sup>.", answer: "f′(x) = (2x − 3)e<sup>x<sup>2</sup> − 3x</sup>" },
          { prompt: "Find f′(x) if f(x) = 4e<sup>√x</sup>.", answer: "f′(x) = 4e<sup>√x</sup> · 1/(2√x) = 2e<sup>√x</sup>/√x" },
          { prompt: "Find f′(x) if f(x) = ln(3x + 1).", answer: "f′(x) = 3/(3x + 1)" },
          { prompt: "Find f′(x) if f(x) = ln(x<sup>2</sup> + 4).", answer: "f′(x) = 2x/(x<sup>2</sup> + 4)" },
          { prompt: "Find f′(x) if f(x) = 5 ln(x<sup>3</sup> − x).", answer: "f′(x) = 5(3x<sup>2</sup> − 1)/(x<sup>3</sup> − x)" }
        ] },
      { quiz: 14, title: "Chain Rule Level 6 (Other Bases and Logs)",
        topics: ["(2) Derivative of a base that is not e", "(2) Derivative of log"],
        problems: [
          { prompt: "Find f′(x) if f(x) = 3<sup>x</sup>. (Remember d/dx[a<sup>x</sup>] = a<sup>x</sup> ln a.)", answer: "f′(x) = 3<sup>x</sup> ln 3" },
          { prompt: "Find f′(x) if f(x) = 5<sup>2x</sup>.", answer: "f′(x) = 5<sup>2x</sup>(ln 5)(2) = 2 ln 5 · 5<sup>2x</sup>" },
          { prompt: "Find f′(x) if f(x) = log<sub>2</sub> x. (Remember d/dx[log<sub>a</sub> x] = 1/(x ln a).)", answer: "f′(x) = 1/(x ln 2)" },
          { prompt: "Find f′(x) if f(x) = log(x<sup>2</sup> + 1). (Base 10.)", answer: "f′(x) = 2x/((x<sup>2</sup> + 1) ln 10)" }
        ] },
      { quiz: 15, title: "Chain Rule Level 7",
        topics: ["(1) Form a·trig<sup>n</sup>(polynomial)", "(1) Form a·trig((polynomial)<sup>n</sup>)", "(1) Form a·trig((polynomial)<sup>n</sup>) OR a·trig<sup>n</sup>(polynomial)"],
        problems: [
          { prompt: "Find f′(x) if f(x) = 3 sin<sup>2</sup>(4x + 1).", answer: "f′(x) = 3 · 2 sin(4x + 1) · cos(4x + 1) · 4 = 24 sin(4x + 1) cos(4x + 1)" },
          { prompt: "Find f′(x) if f(x) = 2 cos((3x − 1)<sup>4</sup>).", answer: "f′(x) = −2 sin((3x − 1)<sup>4</sup>) · 4(3x − 1)<sup>3</sup>(3) = −24(3x − 1)<sup>3</sup> sin((3x − 1)<sup>4</sup>)" },
          { prompt: "Find f′(x) if f(x) = 5 tan((x<sup>2</sup> + 1)<sup>3</sup>).", answer: "f′(x) = 5 sec<sup>2</sup>((x<sup>2</sup> + 1)<sup>3</sup>) · 3(x<sup>2</sup> + 1)<sup>2</sup>(2x) = 30x(x<sup>2</sup> + 1)<sup>2</sup> sec<sup>2</sup>((x<sup>2</sup> + 1)<sup>3</sup>)" },
          { prompt: "Find f′(x) if f(x) = cos<sup>3</sup>(x<sup>2</sup> − x).", answer: "f′(x) = 3 cos<sup>2</sup>(x<sup>2</sup> − x) · (−sin(x<sup>2</sup> − x)) · (2x − 1) = −3(2x − 1) cos<sup>2</sup>(x<sup>2</sup> − x) sin(x<sup>2</sup> − x)" }
        ] },
      { quiz: 16, title: "Chain Rule Level 8",
        topics: ["(1) Form a·√(trig(polynomial))", "(1) Form a·trig(√(polynomial))", "(1) Form a·√(trig(polynomial)) OR a·trig(√(polynomial))"],
        problems: [
          { prompt: "Find f′(x) if f(x) = 4√(sin(x<sup>2</sup>)).", answer: "f′(x) = 4 · cos(x<sup>2</sup>)(2x)/(2√(sin(x<sup>2</sup>))) = 4x cos(x<sup>2</sup>)/√(sin(x<sup>2</sup>))" },
          { prompt: "Find f′(x) if f(x) = 3 cos(√(x<sup>2</sup> + 1)).", answer: "f′(x) = −3 sin(√(x<sup>2</sup> + 1)) · x/√(x<sup>2</sup> + 1) = −3x sin(√(x<sup>2</sup> + 1))/√(x<sup>2</sup> + 1)" },
          { prompt: "Find f′(x) if f(x) = 2√(tan(5x)).", answer: "f′(x) = 2 · 5 sec<sup>2</sup>(5x)/(2√(tan(5x))) = 5 sec<sup>2</sup>(5x)/√(tan(5x))" },
          { prompt: "Find f′(x) if f(x) = sin(√(3x − 2)).", answer: "f′(x) = cos(√(3x − 2)) · 3/(2√(3x − 2))" }
        ] },
      { quiz: 17, title: "Multiple Derivatives A (No Trig)",
        topics: ["(1) Product and Chain Rules (No Trig)", "(1) Quotient and Chain Rules (No Trig)"],
        problems: [
          { prompt: "Find f′(x) if f(x) = x<sup>2</sup>(3x − 1)<sup>4</sup>.", answer: "f′(x) = 2x(3x − 1)<sup>4</sup> + x<sup>2</sup> · 4(3x − 1)<sup>3</sup>(3) = 2x(3x − 1)<sup>3</sup>(9x − 1)" },
          { prompt: "Find f′(x) if f(x) = (x + 1)/(2x − 3)<sup>3</sup>.", answer: "f′(x) = [(2x − 3)<sup>3</sup> − (x + 1) · 3(2x − 3)<sup>2</sup>(2)]/(2x − 3)<sup>6</sup> = (−4x − 9)/(2x − 3)<sup>4</sup>" }
        ] },
      { quiz: 18, title: "Multiple Derivatives B (With Trig)",
        topics: ["(1) Product and Chain Rules (With Trig)", "(1) Quotient and Chain Rules (With Trig)"],
        problems: [
          { prompt: "Find f′(x) if f(x) = x<sup>3</sup> sin(2x).", answer: "f′(x) = 3x<sup>2</sup> sin(2x) + 2x<sup>3</sup> cos(2x)" },
          { prompt: "Find f′(x) if f(x) = cos(3x)/x<sup>2</sup>.", answer: "f′(x) = [−3 sin(3x) · x<sup>2</sup> − cos(3x) · 2x]/x<sup>4</sup> = (−3x sin(3x) − 2 cos(3x))/x<sup>3</sup>" }
        ] },
      { quiz: 19, title: "Derivatives from Limit Notation",
        topics: ["(4) Find the Derivative from the Limit Definition"],
        problems: [
          { prompt: "The limit below is the derivative of some function f(x). Find it: lim<sub>h→0</sub> [(x + h)<sup>3</sup> − x<sup>3</sup>]/h", answer: "This is f′(x) for f(x) = x<sup>3</sup>, so the limit is 3x<sup>2</sup>." },
          { prompt: "Evaluate by recognizing a derivative: lim<sub>h→0</sub> [√(4 + h) − 2]/h", answer: "This is f′(4) for f(x) = √x. f′(x) = 1/(2√x), so f′(4) = 1/4." },
          { prompt: "Evaluate by recognizing a derivative: lim<sub>x→2</sub> (x<sup>4</sup> − 16)/(x − 2)", answer: "This is f′(2) for f(x) = x<sup>4</sup>. f′(x) = 4x<sup>3</sup>, so f′(2) = 32." },
          { prompt: "Evaluate by recognizing a derivative: lim<sub>h→0</sub> [sin(π/6 + h) − sin(π/6)]/h", answer: "This is f′(π/6) for f(x) = sin x. f′(x) = cos x, so the limit is cos(π/6) = √3/2." }
        ] },
      { quiz: 20, title: "Implicit Differentiation A (Derivative Notation)",
        topics: ["(2) Derivative Notation (Level 1)", "(2) Derivative Notation (Level 2)"],
        problems: [
          { prompt: "Find d/dx[y<sup>3</sup>]. (y is a function of x.)", answer: "3y<sup>2</sup> · dy/dx" },
          { prompt: "Find d/dx[5y].", answer: "5 · dy/dx" },
          { prompt: "Find d/dx[x<sup>2</sup>y].", answer: "Product rule: 2xy + x<sup>2</sup> · dy/dx" },
          { prompt: "Find d/dx[xy<sup>2</sup>].", answer: "Product rule: y<sup>2</sup> + x · 2y · dy/dx = y<sup>2</sup> + 2xy · dy/dx" },
          { prompt: "Find d/dx[sin y].", answer: "cos y · dy/dx" }
        ] },
      { quiz: 21, title: "Implicit Differentiation B",
        topics: ["(2) Implicit Differentiation (Level 1)"],
        problems: [
          { prompt: "Find dy/dx if x<sup>2</sup> + y<sup>2</sup> = 25.", answer: "2x + 2y(dy/dx) = 0, so dy/dx = −x/y" },
          { prompt: "Find dy/dx if x<sup>2</sup> + 4y<sup>2</sup> = 20.", answer: "2x + 8y(dy/dx) = 0, so dy/dx = −x/(4y)" },
          { prompt: "Find dy/dx if y<sup>2</sup> = 6x.", answer: "2y(dy/dx) = 6, so dy/dx = 3/y" }
        ] },
      { quiz: 22, title: "Implicit Differentiation C",
        topics: ["(2) Implicit Differentiation (Level 2)"],
        problems: [
          { prompt: "Find dy/dx if x<sup>2</sup>y + y<sup>3</sup> = 10.", answer: "2xy + x<sup>2</sup>(dy/dx) + 3y<sup>2</sup>(dy/dx) = 0, so dy/dx = −2xy/(x<sup>2</sup> + 3y<sup>2</sup>)" },
          { prompt: "Find dy/dx if xy + y<sup>2</sup> = 5x.", answer: "y + x(dy/dx) + 2y(dy/dx) = 5, so dy/dx = (5 − y)/(x + 2y)" },
          { prompt: "Find dy/dx if x<sup>3</sup> + y<sup>3</sup> = 6xy.", answer: "3x<sup>2</sup> + 3y<sup>2</sup>(dy/dx) = 6y + 6x(dy/dx), so dy/dx = (2y − x<sup>2</sup>)/(y<sup>2</sup> − 2x)" }
        ] },
      { quiz: 23, title: "Implicit Differentiation D",
        topics: ["(1) Implicit Differentiation (Level 3)", "(1) Implicit Differentiation (Level 1)"],
        problems: [
          { prompt: "Find dy/dx if sin(xy) = x.", answer: "cos(xy) · (y + x(dy/dx)) = 1, so dy/dx = (1 − y cos(xy))/(x cos(xy))" },
          { prompt: "Find dy/dx if e<sup>y</sup> = x + y.", answer: "e<sup>y</sup>(dy/dx) = 1 + dy/dx, so dy/dx(e<sup>y</sup> − 1) = 1 and dy/dx = 1/(e<sup>y</sup> − 1)" },
          { prompt: "Find dy/dx if x<sup>2</sup> − y<sup>2</sup> = 9.", answer: "2x − 2y(dy/dx) = 0, so dy/dx = x/y" },
          { prompt: "Find the slope of the tangent line to x<sup>2</sup> + y<sup>2</sup> = 25 at the point (3, 4).", answer: "dy/dx = −x/y, so the slope at (3, 4) is −3/4." }
        ] },
      { quiz: 24, title: "Derivatives of Inverse Functions",
        topics: ["(2) Derivatives of Inverse Functions (Table)", "(2) Derivatives of Inverse Functions (Equation)"],
        problems: [
          { prompt: "A function f has f(1) = 2, f(2) = 5, f(3) = 7, f(4) = 10 and f′(1) = 4, f′(2) = 3, f′(3) = 6, f′(4) = 2. Find (f<sup>−1</sup>)′(5).", answer: "f<sup>−1</sup>(5) = 2, so (f<sup>−1</sup>)′(5) = 1/f′(2) = 1/3." },
          { prompt: "Using the same table, find (f<sup>−1</sup>)′(7).", answer: "f<sup>−1</sup>(7) = 3, so (f<sup>−1</sup>)′(7) = 1/f′(3) = 1/6." },
          { prompt: "Let f(x) = x<sup>3</sup> + x + 1. Find (f<sup>−1</sup>)′(3).", answer: "Solve f(a) = 3: a = 1. f′(x) = 3x<sup>2</sup> + 1, so f′(1) = 4 and (f<sup>−1</sup>)′(3) = 1/4." },
          { prompt: "Let f(x) = 2x + e<sup>x</sup>. Find (f<sup>−1</sup>)′(1).", answer: "Solve f(a) = 1: a = 0. f′(x) = 2 + e<sup>x</sup>, so f′(0) = 3 and (f<sup>−1</sup>)′(1) = 1/3." }
        ] },
      { quiz: 25, title: "Inverse Trig Functions",
        topics: ["(2) Derivatives of Inverse Trig Functions (Function notation, evaluate f′(a))", "(2) Derivatives of Inverse Trig Functions (Function notation, f′(x) using the chain rule)"],
        problems: [
          { prompt: "If f(x) = sin<sup>−1</sup>(x), find f′(1/2).", answer: "f′(x) = 1/√(1 − x<sup>2</sup>), so f′(1/2) = 1/√(3/4) = 2/√3 = 2√3/3." },
          { prompt: "If f(x) = tan<sup>−1</sup>(x), find f′(1).", answer: "f′(x) = 1/(1 + x<sup>2</sup>), so f′(1) = 1/2." },
          { prompt: "Find f′(x) if f(x) = sin<sup>−1</sup>(3x).", answer: "f′(x) = 3/√(1 − 9x<sup>2</sup>)" },
          { prompt: "Find f′(x) if f(x) = tan<sup>−1</sup>(x<sup>2</sup>).", answer: "f′(x) = 2x/(1 + x<sup>4</sup>)" }
        ] }
    ],

    // ---- Prerequisite skills review — not tied to a specific unit. Add more
    // skill categories or problems any time; each renders as its own
    // reveal-answer section on the AP Calc tab. ----
    prereqSkills: [
      {
        name: "Factoring",
        problems: [
          { prompt: "Factor completely: x² - 5x - 14", answer: "(x - 7)(x + 2)" },
          { prompt: "Factor completely: 4x² - 25", answer: "(2x - 5)(2x + 5) — difference of squares." },
          { prompt: "Factor completely: 2x³ - 16", answer: "2(x³ - 8) = 2(x - 2)(x² + 2x + 4) — factor out the GCF first, then use the difference of cubes." },
          { prompt: "Factor by grouping: x³ + 3x² - 4x - 12", answer: "x²(x + 3) - 4(x + 3) = (x + 3)(x² - 4) = (x + 3)(x - 2)(x + 2)" },
          { prompt: "Factor completely: 6x² + 7x - 3", answer: "(2x + 3)(3x - 1)" }
        ]
      },
      {
        name: "Unit Circle",
        problems: [
          { prompt: "Evaluate exactly: sin(π/3)", answer: "√3/2" },
          { prompt: "Evaluate exactly: cos(5π/6)", answer: "-√3/2" },
          { prompt: "Evaluate exactly: tan(π/4)", answer: "1" },
          { prompt: "Evaluate exactly: sin(3π/2)", answer: "-1" },
          { prompt: "Evaluate exactly: cos(7π/4)", answer: "√2/2" },
          { prompt: "Find all θ in [0, 2π) where sin(θ) = -1/2", answer: "θ = 7π/6 and θ = 11π/6" }
        ]
      },
      {
        name: "Log and Exponent Rules",
        problems: [
          { prompt: "Simplify: log₂(8) + log₂(4)", answer: "log₂(8) = 3 and log₂(4) = 2, so the sum is 5. (Equivalently, log₂(8·4) = log₂(32) = 5.)" },
          { prompt: "Simplify: 2³ · 2⁻⁵", answer: "2^(3 + (-5)) = 2⁻² = 1/4" },
          { prompt: "Solve for x: 3^(x+1) = 27", answer: "27 = 3³, so x + 1 = 3 → x = 2" },
          { prompt: "Simplify: ln(e⁴) - ln(e²)", answer: "4 - 2 = 2 (using ln(eᵏ) = k)" },
          { prompt: "Solve for x: log(x) + log(x - 3) = 1", answer: "log(x(x-3)) = 1 → x(x-3) = 10 → x² - 3x - 10 = 0 → (x-5)(x+2) = 0 → x = 5 or x = -2. Reject x = -2 (log of a negative number is undefined), so x = 5." },
          { prompt: "Simplify using exponent rules: (x³y⁻²)² / (x⁻¹y⁴)", answer: "x⁶y⁻⁴ / (x⁻¹y⁴) = x^(6-(-1)) · y^(-4-4) = x⁷y⁻⁸ = x⁷/y⁸" }
        ]
      },
      {
        name: "Rationalizing Radical Expressions",
        problems: [
          { prompt: "Rationalize the denominator: 5 / (√7 - 2)", answer: "Multiply by (√7 + 2)/(√7 + 2): 5(√7 + 2) / (7 - 4) = 5(√7 + 2)/3" },
          { prompt: "Rationalize the numerator and simplify: (√x - 3) / (x - 9)", answer: "x - 9 = (√x - 3)(√x + 3), so the expression simplifies to 1/(√x + 3), for x ≠ 9." },
          { prompt: "Rationalize the numerator and simplify: (√(x + 9) - 3) / x", answer: "Multiply by (√(x+9) + 3)/(√(x+9) + 3): numerator becomes (x+9) - 9 = x, giving x / [x(√(x+9) + 3)] = 1/(√(x+9) + 3)." },
          { prompt: "Rationalize the numerator and simplify: (√(x + h) - √x) / h — this is exactly the setup you'll use to find the derivative of √x.", answer: "Multiply by (√(x+h) + √x)/(√(x+h) + √x): numerator becomes (x+h) - x = h, giving h / [h(√(x+h) + √x)] = 1/(√(x+h) + √x)." }
        ]
      },
      {
        name: "Difference Quotients & Simplifying Rational Expressions",
        problems: [
          { prompt: "Simplify the difference quotient [f(x+h) - f(x)] / h for f(x) = x²", answer: "[(x+h)² - x²]/h = [2xh + h²]/h = 2x + h" },
          { prompt: "Simplify the difference quotient [f(x+h) - f(x)] / h for f(x) = 3x + 5", answer: "[3(x+h)+5 - (3x+5)]/h = 3h/h = 3" },
          { prompt: "Simplify the difference quotient [f(x+h) - f(x)] / h for f(x) = 1/x", answer: "[1/(x+h) - 1/x]/h = [(x - (x+h)) / (x(x+h))]/h = [-h / (x(x+h))]/h = -1 / (x(x+h))" },
          { prompt: "Simplify: (x² - 9) / (x² + x - 12)", answer: "(x-3)(x+3) / [(x+4)(x-3)] = (x+3)/(x+4), for x ≠ 3" }
        ]
      },
      {
        name: "Point-Slope Form & Equations of Lines",
        problems: [
          { prompt: "Write the equation of the line through (2, 5) with slope 3.", answer: "y - 5 = 3(x - 2), or y = 3x - 1" },
          { prompt: "A curve passes through (1, 4) with slope -2 at that point. Write the equation of the tangent line there.", answer: "y - 4 = -2(x - 1), or y = -2x + 6" },
          { prompt: "Find the slope of the line through (-1, 3) and (4, -7).", answer: "m = (-7 - 3)/(4 - (-1)) = -10/5 = -2" },
          { prompt: "Write the equation of the line through (0, -3) parallel to y = ½x + 7.", answer: "Parallel lines share a slope: y = ½x - 3" },
          { prompt: "Write the equation of the line through (3, 2) perpendicular to y = -¼x + 1.", answer: "Perpendicular slope is the negative reciprocal: 4. y - 2 = 4(x - 3), or y = 4x - 10" }
        ]
      },
      {
        name: "Piecewise Functions",
        problems: [
          { prompt: "For f(x) = { x² if x < 1 ; 2x + 1 if x ≥ 1 }, find f(1), f(-2), and f(3).", answer: "f(1) = 2(1)+1 = 3 (use the x ≥ 1 piece). f(-2) = (-2)² = 4. f(3) = 2(3)+1 = 7." },
          { prompt: "Is the function from the previous problem continuous at x = 1?", answer: "As x → 1⁻, x² → 1. But f(1) = 3 from the other piece. Since 1 ≠ 3, there's a jump discontinuity — not continuous at x = 1." },
          { prompt: "Describe f(x) = { -x if x < 0 ; x² if x ≥ 0 } at x = 0. Is it continuous there?", answer: "Both pieces approach 0 as x → 0, and f(0) = 0, so yes — continuous at x = 0. (The left piece is a line with negative slope; the right piece is the right half of an upward parabola.)" },
          { prompt: "Find the value of k that makes f(x) = { kx + 1 if x ≤ 2 ; x² - 3 if x > 2 } continuous at x = 2.", answer: "Left side: 2k + 1. Right side: (2)² - 3 = 1. Set them equal: 2k + 1 = 1 → k = 0." }
        ]
      },
      {
        name: "Solving Polynomial & Rational Inequalities",
        problems: [
          { prompt: "Solve: x² - x - 6 > 0", answer: "Factor: (x - 3)(x + 2) > 0. Critical points x = -2, 3. Testing intervals: x < -2 or x > 3." },
          { prompt: "Solve: (x - 1) / (x + 2) ≤ 0", answer: "Critical points: x = 1 (zero), x = -2 (undefined, excluded). Testing intervals: -2 < x ≤ 1." },
          { prompt: "Solve: x³ - 4x ≤ 0", answer: "Factor: x(x - 2)(x + 2) ≤ 0. Critical points -2, 0, 2. Testing intervals: x ≤ -2 or 0 ≤ x ≤ 2." },
          { prompt: "Solve: (x² - 9) / (x - 1) > 0", answer: "Critical points: x = -3, 1, 3. Testing intervals: -3 < x < 1 or x > 3." }
        ]
      },
      {
        name: "Trig Identities",
        problems: [
          { prompt: "Simplify using a Pythagorean identity: 1 - sin²(x)", answer: "cos²(x)" },
          { prompt: "Simplify: sin(x)/cos(x) + cos(x)/sin(x)", answer: "Combine over a common denominator: (sin²x + cos²x) / (sinx · cosx) = 1 / (sinx · cosx), using the Pythagorean identity in the numerator." },
          { prompt: "Use a double-angle identity to rewrite sin(2x).", answer: "2 sin(x) cos(x)" },
          { prompt: "Use a double-angle identity to rewrite cos(2x) in terms of cos(x) only.", answer: "2cos²(x) - 1" },
          { prompt: "Verify the identity: (1 - cos(2x)) / 2 = sin²(x)", answer: "Substitute cos(2x) = 1 - 2sin²(x): (1 - (1 - 2sin²x)) / 2 = (2sin²x)/2 = sin²(x). ✓" }
        ]
      }
    ],

    // ---- Parent function recognition — reuses the same reference graph images
    // as Honors Unit 1 (images/graphs/), just as a standalone quick-recall drill. ----
    parentFunctionPractice: [
      { image: "images/graphs/linear.png", prompt: "Which parent function is this?", answer: "Linear parent function: f(x) = x" },
      { image: "images/graphs/quadratic.png", prompt: "Which parent function is this?", answer: "Quadratic parent function: f(x) = x²" },
      { image: "images/graphs/cubic.png", prompt: "Which parent function is this?", answer: "Cubic parent function: f(x) = x³" },
      { image: "images/graphs/absolute_value.png", prompt: "Which parent function is this?", answer: "Absolute value parent function: f(x) = |x|" },
      { image: "images/graphs/square_root.png", prompt: "Which parent function is this?", answer: "Square root parent function: f(x) = √x" },
      { image: "images/graphs/cube_root.png", prompt: "Which parent function is this?", answer: "Cube root parent function: f(x) = ∛x" },
      { image: "images/graphs/reciprocal.png", prompt: "Which parent function is this?", answer: "Reciprocal parent function: f(x) = 1/x" },
      { image: "images/graphs/exponential.png", prompt: "Which parent function is this?", answer: "Exponential parent function: f(x) = 2ˣ" },
      { image: "images/graphs/logarithmic.png", prompt: "Which parent function is this?", answer: "Logarithmic parent function: f(x) = log(x)" },
      { image: "images/graphs/sine.png", prompt: "Which parent function is this?", answer: "Sine parent function: f(x) = sin(x)" },
      { image: "images/graphs/cosine.png", prompt: "Which parent function is this?", answer: "Cosine parent function: f(x) = cos(x)" },
      { image: "images/graphs/step_function.png", prompt: "Which parent function is this?", answer: "Step (greatest integer) parent function: f(x) = ⌊x⌋" },
      { image: "images/graphs/constant.svg", prompt: "Which parent function is this?", answer: "Constant function: f(x) = c (a horizontal line)" },
      { image: "images/graphs/reciprocal_squared.svg", prompt: "Which parent function is this?", answer: "Reciprocal of a square: f(x) = 1/x²" },
      { image: "images/graphs/semicircle.svg", prompt: "Which parent function is this?", answer: "Semicircle: f(x) = √(r² - x²)" },
      { image: "images/graphs/exponential_decay.svg", prompt: "Which parent function is this?", answer: "Exponential decay: f(x) = (1/2)ˣ" },
      { image: "images/graphs/arctan.svg", prompt: "Which parent function is this?", answer: "Arctangent: f(x) = arctan(x)" },
      { image: "images/graphs/abs_x_over_x.svg", prompt: "Which parent function is this?", answer: "Absolute value of x over x: f(x) = |x|/x (equals 1 for x > 0, -1 for x < 0, undefined at x = 0)" }
    ]
  }
};
