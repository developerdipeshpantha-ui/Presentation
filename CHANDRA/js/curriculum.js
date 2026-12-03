// ============================================================================
// Nepal CDC Latest Grade 9 Compulsory Mathematics Curriculum (20 Chapters)
// Author: Chandra Maya Mishra
// ============================================================================

window.CDC_STRANDS = [
  { id: "arithmetic", name: "Arithmetic", np: "अङ्कगणित", color: "#4f46e5" },
  { id: "mensuration", name: "Mensuration", np: "क्षेत्रमिति", color: "#059669" },
  { id: "algebra", name: "Algebra", np: "बीजगणित", color: "#7c3aed" },
  { id: "geometry", name: "Geometry", np: "ज्यामिति", color: "#d97706" },
  { id: "stats", name: "Statistics & Trigonometry", np: "तथ्याङ्कशास्त्र र त्रिकोणमिति", color: "#db2777" }
];

window.CDC_CHAPTERS = [
  // ==================== 1. ARITHMETIC ====================
  {
    id: 1,
    strand: "arithmetic",
    title: "Sets",
    np: "समूह",
    labId: "sets",
    formulas: [
      { label: "Union of 2 Sets", math: "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$" },
      { label: "Universal Set", math: "$n(U) = n(A \\cup B) + n(\\overline{A \\cup B})$" },
      { label: "Only A", math: "$n_0(A) = n(A) - n(A \\cap B)$" },
      { label: "Union of 3 Sets", math: "$n(A \\cup B \\cup C) = n(A)+n(B)+n(C)-n(A\\cap B)-n(B\\cap C)-n(C\\cap A)+n(A\\cap B\\cap C)$" }
    ],
    example: {
      problem: "In a class of 50 students, 30 like Math ($M$), 25 like Science ($S$), and 10 like both. Find how many like neither.",
      steps: [
        "Given: $n(U) = 50,\\; n(M) = 30,\\; n(S) = 25,\\; n(M \\cap S) = 10$",
        "$n(M \\cup S) = n(M) + n(S) - n(M \\cap S) = 30 + 25 - 10 = 45$",
        "$n(\\overline{M \\cup S}) = n(U) - n(M \\cup S) = 50 - 45 = 5$"
      ]
    },
    quiz: [
      {
        q: "If $n(A) = 20$, $n(B) = 15$, and $n(A \\cap B) = 5$, what is $n(A \\cup B)$?",
        opts: ["30", "35", "40", "25"],
        ans: 0,
        explain: "$20 + 15 - 5 = 30$."
      },
      {
        q: "Which expression represents elements in $A$ only?",
        opts: ["$A \\cup B$", "$A - B$", "$B - A$", "$A'$"],
        ans: 1,
        explain: "$A - B$ (or $n_0(A)$) contains elements in $A$ that are not in $B$."
      }
    ]
  },
  {
    id: 2,
    strand: "arithmetic",
    title: "Tax",
    np: "कर",
    labId: "tax",
    formulas: [
      { label: "Discount Amount", math: "$\\text{Discount} = \\text{MP} \\times \\frac{d\\%}{100}$" },
      { label: "Selling Price (SP)", math: "$\\text{SP} = \\text{MP} - \\text{Discount}$" },
      { label: "VAT Amount (13% in Nepal)", math: "$\\text{VAT} = \\text{SP} \\times \\frac{\\text{VAT}\\%}{100}$" },
      { label: "Price with VAT", math: "$\\text{Total Price} = \\text{SP} + \\text{VAT}$" }
    ],
    example: {
      problem: "Marked Price of a watch is Rs. 2,000. After 10% discount and 13% VAT, find the final price.",
      steps: [
        "$\\text{Discount} = 10\\% \\text{ of } 2000 = \\text{Rs. } 200$",
        "$\\text{SP} = 2000 - 200 = \\text{Rs. } 1800$",
        "$\\text{VAT} = 13\\% \\text{ of } 1800 = \\text{Rs. } 234$",
        "$\\text{Final Price} = 1800 + 234 = \\text{Rs. } 2034$"
      ]
    },
    quiz: [
      {
        q: "What is the standard Value Added Tax (VAT) rate in Nepal?",
        opts: ["10%", "13%", "15%", "18%"],
        ans: 1,
        explain: "Nepal's standard VAT rate is 13%."
      },
      {
        q: "If SP = Rs. 1,000 and VAT = 13%, what is the price including VAT?",
        opts: ["Rs. 1,013", "Rs. 1,130", "Rs. 870", "Rs. 1,300"],
        ans: 1,
        explain: "$1000 + 130 = \\text{Rs. } 1,130$."
      }
    ]
  },
  {
    id: 3,
    strand: "arithmetic",
    title: "Commission & Dividend",
    np: "कमिसन र लाभांश",
    labId: "commission",
    formulas: [
      { label: "Commission", math: "$\\text{Commission} = \\text{Total Sales} \\times \\frac{r\\%}{100}$" },
      { label: "Net Amount to Owner", math: "$\\text{Net} = \\text{Total Sales} - \\text{Commission}$" },
      { label: "Total Dividend", math: "$\\text{Dividend} = \\text{Net Profit} \\times \\frac{d\\%}{100}$" },
      { label: "Dividend per Share", math: "$\\text{Per Share} = \\frac{\\text{Total Dividend}}{\\text{Total Shares}}$" }
    ],
    example: {
      problem: "An agent sells land for Rs. 40,00,000 at 2% commission. Find the commission and net amount.",
      steps: [
        "$\\text{Commission} = 40,00,000 \\times \\frac{2}{100} = \\text{Rs. } 80,000$",
        "$\\text{Net Amount} = 40,00,000 - 80,000 = \\text{Rs. } 39,20,000$"
      ]
    },
    quiz: [
      {
        q: "A company distributes 10% dividend on 1,000 shares of Rs. 100 face value. Total dividend =",
        opts: ["Rs. 1,000", "Rs. 10,000", "Rs. 1,00,000", "Rs. 5,000"],
        ans: 1,
        explain: "Total face value $= 1000 \\times 100 = 1,00,000$. $10\\%$ of $1,00,000 = \\text{Rs. } 10,000$."
      },
      {
        q: "Commission is always calculated on:",
        opts: ["Cost Price", "Total Sales", "Profit Only", "VAT"],
        ans: 1,
        explain: "Commission is a percentage of total sales/transaction amount."
      }
    ]
  },
  {
    id: 4,
    strand: "arithmetic",
    title: "Household Arithmetic",
    np: "घरायसी अङ्कगणित",
    labId: "household",
    formulas: [
      { label: "Consumed Units", math: "$\\text{Units} = \\text{Current Reading} - \\text{Previous Reading}$" },
      { label: "Electricity Bill", math: "$\\text{Bill} = \\text{Service Charge} + \\sum (\\text{Slab Units} \\times \\text{Rate})$" },
      { label: "Taxi Fare", math: "$\\text{Fare} = \\text{Minimum Flag Down} + (\\text{Extra Dist.} \\times \\text{Rate})$" },
      { label: "Telephone Bill", math: "$\\text{Total} = \\text{Min. Charge} + \\text{Extra Calls} + \\text{TSC} + \\text{VAT}$" }
    ],
    example: {
      problem: "Previous meter reading = 1240, Current = 1315. Find consumed units.",
      steps: [
        "$\\text{Consumed Units} = 1315 - 1240 = 75\\text{ kWh (Units)}$",
        "Split across NEA slabs (e.g., 0–20, 21–30, 31–50, 51–100) and add service charge."
      ]
    },
    quiz: [
      {
        q: "If previous reading is 450 and current reading is 520, consumed units =",
        opts: ["70", "80", "970", "60"],
        ans: 0,
        explain: "$520 - 450 = 70$ units."
      },
      {
        q: "1 Unit of electricity equals:",
        opts: ["1 Watt", "1 kWh", "100 Watts", "10 kWh"],
        ans: 1,
        explain: "1 commercial unit of electricity = 1 kilowatt-hour (kWh)."
      }
    ]
  },

  // ==================== 2. MENSURATION ====================
  {
    id: 5,
    strand: "mensuration",
    title: "Area",
    np: "क्षेत्रफल",
    labId: "area",
    formulas: [
      { label: "Triangle (Base & Height)", math: "$A = \\frac{1}{2} \\times b \\times h$" },
      { label: "Equilateral Triangle", math: "$A = \\frac{\\sqrt{3}}{4} a^2$" },
      { label: "Heron's Formula", math: "$A = \\sqrt{s(s-a)(s-b)(s-c)},\\; s = \\frac{a+b+c}{2}$" },
      { label: "Parallelogram / Rhombus", math: "$A_{\\parallel gm} = b \\times h,\\quad A_{\\text{rhombus}} = \\frac{1}{2} d_1 d_2$" }
    ],
    example: {
      problem: "Find the area of a triangle with sides 5 cm, 6 cm, and 7 cm.",
      steps: [
        "$s = \\frac{5 + 6 + 7}{2} = 9\\text{ cm}$",
        "$A = \\sqrt{9(9-5)(9-6)(9-7)} = \\sqrt{9 \\times 4 \\times 3 \\times 2}$",
        "$A = \\sqrt{216} = 6\\sqrt{6} \\approx 14.70\\text{ cm}^2$"
      ]
    },
    quiz: [
      {
        q: "Area of an equilateral triangle with side $4\\text{ cm}$ is:",
        opts: ["$4\\sqrt{3}\\text{ cm}^2$", "$8\\sqrt{3}\\text{ cm}^2$", "$16\\text{ cm}^2$", "$2\\sqrt{3}\\text{ cm}^2$"],
        ans: 0,
        explain: "$\\frac{\\sqrt{3}}{4} \\times 4^2 = 4\\sqrt{3}\\text{ cm}^2$."
      },
      {
        q: "A triangle and parallelogram on the same base and between same parallels have ratio of areas:",
        opts: ["1 : 1", "1 : 2", "2 : 1", "1 : 4"],
        ans: 1,
        explain: "Triangle area is half the parallelogram area ($1 : 2$)."
      }
    ]
  },
  {
    id: 6,
    strand: "mensuration",
    title: "Prism",
    np: "प्रिज्म",
    labId: "prism",
    formulas: [
      { label: "Lateral Surface Area (LSA)", math: "$\\text{LSA} = \\text{Perimeter of Base} \\times h$" },
      { label: "Total Surface Area (TSA)", math: "$\\text{TSA} = \\text{LSA} + 2 \\times \\text{Area of Base}$" },
      { label: "Volume of Prism", math: "$V = \\text{Area of Base} \\times h$" },
      { label: "Cuboid Special Case", math: "$V = l \\times b \\times h,\\quad \\text{TSA} = 2(lb + bh + hl)$" }
    ],
    example: {
      problem: "A triangular prism has base area $24\\text{ cm}^2$, base perimeter $24\\text{ cm}$, and height $10\\text{ cm}$. Find LSA, TSA & Volume.",
      steps: [
        "$\\text{LSA} = P \\times h = 24 \\times 10 = 240\\text{ cm}^2$",
        "$\\text{TSA} = 240 + 2(24) = 288\\text{ cm}^2$",
        "$V = A_{\\text{base}} \\times h = 24 \\times 10 = 240\\text{ cm}^3$"
      ]
    },
    quiz: [
      {
        q: "Volume of any right prism equals:",
        opts: ["Base Perimeter × Height", "Base Area × Height", "2 × Base Area", "LSA × Height"],
        ans: 1,
        explain: "$V = \\text{Area of cross-section (base)} \\times \\text{height}$."
      },
      {
        q: "If a cube has edge $3\\text{ cm}$, its TSA is:",
        opts: ["$27\\text{ cm}^2$", "$36\\text{ cm}^2$", "$54\\text{ cm}^2$", "$18\\text{ cm}^2$"],
        ans: 2,
        explain: "$\\text{TSA} = 6a^2 = 6 \\times 9 = 54\\text{ cm}^2$."
      }
    ]
  },
  {
    id: 7,
    strand: "mensuration",
    title: "Cylinder & Sphere",
    np: "बेलना र गोला",
    labId: "cylinder",
    formulas: [
      { label: "Cylinder CSA & TSA", math: "$\\text{CSA} = 2\\pi r h,\\quad \\text{TSA} = 2\\pi r(r + h)$" },
      { label: "Cylinder Volume", math: "$V = \\pi r^2 h$" },
      { label: "Sphere Surface & Volume", math: "$\\text{TSA} = 4\\pi r^2,\\quad V = \\frac{4}{3}\\pi r^3$" },
      { label: "Hemisphere CSA & TSA", math: "$\\text{CSA} = 2\\pi r^2,\\quad \\text{TSA} = 3\\pi r^2$" }
    ],
    example: {
      problem: "Find the volume and TSA of a cylinder with radius $r = 7\\text{ cm}$ and height $h = 10\\text{ cm}$ ($\\pi = \\frac{22}{7}$).",
      steps: [
        "$V = \\pi r^2 h = \\frac{22}{7} \\times 7^2 \\times 10 = 1540\\text{ cm}^3$",
        "$\\text{TSA} = 2\\pi r(r+h) = 2 \\times \\frac{22}{7} \\times 7 \\times (7+10) = 748\\text{ cm}^2$"
      ]
    },
    quiz: [
      {
        q: "Total Surface Area of a solid hemisphere of radius $r$ is:",
        opts: ["$2\\pi r^2$", "$3\\pi r^2$", "$4\\pi r^2$", "$\\frac{2}{3}\\pi r^3$"],
        ans: 1,
        explain: "Curved part ($2\\pi r^2$) + flat circular base ($\\pi r^2$) $= 3\\pi r^2$."
      },
      {
        q: "If radius of a sphere doubles, its volume becomes:",
        opts: ["2 times", "4 times", "6 times", "8 times"],
        ans: 3,
        explain: "Since $V \\propto r^3$, $(2r)^3 = 8r^3$."
      }
    ]
  },
  {
    id: 8,
    strand: "mensuration",
    title: "Sequence & Series",
    np: "अनुक्रम र श्रेणी",
    labId: "sequence",
    formulas: [
      { label: "Arithmetic Sequence ($n$-th term)", math: "$t_n = a + (n - 1)d$" },
      { label: "Arithmetic Series (Sum)", math: "$S_n = \\frac{n}{2}[2a + (n - 1)d]$" },
      { label: "Geometric Sequence ($n$-th term)", math: "$t_n = a \\cdot r^{n-1}$" },
      { label: "Geometric Series (Sum)", math: "$S_n = \\frac{a(r^n - 1)}{r - 1}\\; (r \\neq 1)$" }
    ],
    example: {
      problem: "Find the 10th term of the AP: $3, 7, 11, 15, \\dots$",
      steps: [
        "First term $a = 3$, Common difference $d = 7 - 3 = 4$, $n = 10$",
        "$t_{10} = a + (10 - 1)d = 3 + 9(4) = 3 + 36 = 39$"
      ]
    },
    quiz: [
      {
        q: "What is the common ratio $r$ in the GP: $2, 6, 18, 54, \\dots$?",
        opts: ["2", "3", "4", "12"],
        ans: 1,
        explain: "$r = \\frac{6}{2} = 3$."
      },
      {
        q: "In an AP, if $a = 5$ and $d = -2$, what is $t_4$?",
        opts: ["-1", "1", "-3", "11"],
        ans: 0,
        explain: "$t_4 = 5 + 3(-2) = -1$."
      }
    ]
  },

  // ==================== 3. ALGEBRA ====================
  {
    id: 9,
    strand: "algebra",
    title: "Factorization",
    np: "खण्डीकरण",
    labId: "factorization",
    formulas: [
      { label: "Difference of Squares", math: "$a^2 - b^2 = (a + b)(a - b)$" },
      { label: "Sum of Cubes", math: "$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$" },
      { label: "Difference of Cubes", math: "$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$" },
      { label: "Quadratic Trinomial", math: "$x^2 + (p+q)x + pq = (x+p)(x+q)$" }
    ],
    example: {
      problem: "Factorize: $x^2 + 7x + 12$",
      steps: [
        "Find two numbers whose sum $= 7$ and product $= 12$: $3$ and $4$.",
        "$x^2 + 3x + 4x + 12 = x(x + 3) + 4(x + 3)$",
        "$= (x + 3)(x + 4)$"
      ]
    },
    quiz: [
      {
        q: "Factorize $x^2 - 25$:",
        opts: ["$(x-5)^2$", "$(x+5)(x-5)$", "$(x+25)(x-1)$", "$(x+5)^2$"],
        ans: 1,
        explain: "$x^2 - 5^2 = (x+5)(x-5)$."
      },
      {
        q: "Factorize $x^3 - 8$:",
        opts: ["$(x-2)(x^2+2x+4)$", "$(x-2)(x^2-2x+4)$", "$(x+2)(x^2-2x+4)$", "$(x-2)^3$"],
        ans: 0,
        explain: "$a^3 - b^3 = (a-b)(a^2+ab+b^2)$ with $a=x, b=2$."
      }
    ]
  },
  {
    id: 10,
    strand: "algebra",
    title: "HCF & LCM",
    np: "म.स. र ल.स.",
    labId: "hcflcm",
    formulas: [
      { label: "HCF (Highest Common Factor)", math: "$\\text{Product of common factors with lowest power}$" },
      { label: "LCM (Lowest Common Multiple)", math: "$\\text{Common factors} \\times \\text{Remaining factors}$" },
      { label: "Fundamental Relation", math: "$P(x) \\times Q(x) = \\text{HCF} \\times \\text{LCM}$" }
    ],
    example: {
      problem: "Find HCF and LCM of $x^2 - 9$ and $x^2 + 5x + 6$.",
      steps: [
        "$1\\text{st expr.} = x^2 - 3^2 = (x + 3)(x - 3)$",
        "$2\\text{nd expr.} = x^2 + 2x + 3x + 6 = (x + 3)(x + 2)$",
        "$\\text{HCF} = (x + 3)$",
        "$\\text{LCM} = (x + 3)(x - 3)(x + 2)$"
      ]
    },
    quiz: [
      {
        q: "What is the HCF of $x^2 - y^2$ and $(x - y)^2$?",
        opts: ["$x + y$", "$x - y$", "$(x-y)^2$", "$x^2 - y^2$"],
        ans: 1,
        explain: "$x^2-y^2 = (x+y)(x-y)$ and $(x-y)^2 = (x-y)(x-y)$, so common is $(x-y)$."
      },
      {
        q: "If $\\text{HCF} = (x+1)$ and $\\text{LCM} = (x+1)(x-1)(x+2)$, and one expr. is $x^2-1$, the other is:",
        opts: ["$(x+1)(x+2)$", "$(x-1)(x+2)$", "$x+2$", "$x^2-1$"],
        ans: 0,
        explain: "$Q = \\frac{\\text{HCF} \\times \\text{LCM}}{P} = \\frac{(x+1)^2(x-1)(x+2)}{(x+1)(x-1)} = (x+1)(x+2)$."
      }
    ]
  },
  {
    id: 11,
    strand: "algebra",
    title: "Linear Equation",
    np: "रेखीय समीकरण",
    labId: "linear",
    formulas: [
      { label: "Standard Form", math: "$a_1x + b_1y = c_1,\\quad a_2x + b_2y = c_2$" },
      { label: "Unique Solution", math: "$\\frac{a_1}{a_2} \\neq \\frac{b_1}{b_2}$ (Intersecting lines)" },
      { label: "No Solution", math: "$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}$ (Parallel lines)" },
      { label: "Infinite Solutions", math: "$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$ (Coincident lines)" }
    ],
    example: {
      problem: "Solve by elimination: $x + y = 7$ and $x - y = 3$.",
      steps: [
        "Add both equations: $(x + y) + (x - y) = 7 + 3 \\implies 2x = 10 \\implies x = 5$",
        "Substitute $x = 5$ in $x + y = 7$: $5 + y = 7 \\implies y = 2$",
        "Solution: $(x, y) = (5, 2)$"
      ]
    },
    quiz: [
      {
        q: "If $2x + y = 8$ and $x = 3$, then $y =$",
        opts: ["1", "2", "3", "4"],
        ans: 1,
        explain: "$2(3) + y = 8 \\implies 6 + y = 8 \\implies y = 2$."
      },
      {
        q: "Two parallel lines on a graph represent:",
        opts: ["1 solution", "No solution", "Infinite solutions", "2 solutions"],
        ans: 1,
        explain: "Parallel lines never intersect, so there is no common solution."
      }
    ]
  },
  {
    id: 12,
    strand: "algebra",
    title: "Indices",
    np: "घाताङ्क",
    labId: "indices",
    formulas: [
      { label: "Product & Quotient Laws", math: "$a^m \\cdot a^n = a^{m+n},\\quad \\frac{a^m}{a^n} = a^{m-n}$" },
      { label: "Power of a Power", math: "$(a^m)^n = a^{mn}$" },
      { label: "Zero & Negative Index", math: "$a^0 = 1\\; (a\\neq 0),\\quad a^{-n} = \\frac{1}{a^n}$" },
      { label: "Fractional Index", math: "$a^{m/n} = \\sqrt[n]{a^m}$" }
    ],
    example: {
      problem: "Solve for $x$: $2^{x+1} = 16$",
      steps: [
        "Express $16$ as a power of $2$: $16 = 2^4$",
        "$2^{x+1} = 2^4$",
        "Equate exponents: $x + 1 = 4 \\implies x = 3$"
      ]
    },
    quiz: [
      {
        q: "What is the value of $(5x)^0$ for $x \\neq 0$?",
        opts: ["0", "1", "5", "$5x$"],
        ans: 1,
        explain: "Any non-zero quantity raised to power $0$ equals $1$."
      },
      {
        q: "Simplify $2^3 \\times 2^4$:",
        opts: ["$2^{12}$", "$4^7$", "$2^7$", "$2^1$"],
        ans: 2,
        explain: "$2^{3+4} = 2^7 = 128$."
      }
    ]
  },

  // ==================== 4. GEOMETRY ====================
  {
    id: 13,
    strand: "geometry",
    title: "Triangle",
    np: "त्रिभुज",
    labId: "triangle",
    formulas: [
      { label: "Angle Sum Property", math: "$\\angle A + \\angle B + \\angle C = 180^\\circ$" },
      { label: "Exterior Angle Theorem", math: "$\\text{Exterior } \\angle = \\text{Sum of 2 opp. interior } \\angle\\text{s}$" },
      { label: "Triangle Inequality", math: "$a + b > c,\\quad |a - b| < c$" },
      { label: "Mid-Point Theorem", math: "$\\text{Line joining midpoints} \\parallel \\text{3rd side and } = \\frac{1}{2}\\text{ of it}$" }
    ],
    example: {
      problem: "In $\\triangle ABC$, $\\angle A = 50^\\circ$ and $\\angle B = 65^\\circ$. Find $\\angle C$ and the exterior angle at $C$.",
      steps: [
        "$\\angle C = 180^\\circ - (50^\\circ + 65^\\circ) = 65^\\circ$",
        "$\\text{Exterior } \\angle \\text{ at } C = \\angle A + \\angle B = 50^\\circ + 65^\\circ = 115^\\circ$"
      ]
    },
    quiz: [
      {
        q: "Can sides $3\\text{ cm}, 4\\text{ cm}, 8\\text{ cm}$ form a triangle?",
        opts: ["Yes", "No", "Only right triangle", "Only isosceles"],
        ans: 1,
        explain: "$3 + 4 = 7 < 8$, which violates the triangle inequality ($a+b > c$)."
      },
      {
        q: "In an isosceles triangle, angles opposite to equal sides are:",
        opts: ["Complementary", "Supplementary", "Equal", "90°"],
        ans: 2,
        explain: "Base angles opposite to equal sides are always equal."
      }
    ]
  },
  {
    id: 14,
    strand: "geometry",
    title: "Quadrilateral",
    np: "चतुर्भुज",
    labId: "quadrilateral",
    formulas: [
      { label: "Interior Angle Sum", math: "$\\angle A + \\angle B + \\angle C + \\angle D = 360^\\circ$" },
      { label: "Parallelogram", math: "$\\text{Opp. sides } \\parallel \\& =, \\text{ Opp. } \\angle\\text{s } =, \\text{ Diagonals bisect}$" },
      { label: "Rhombus", math: "$\\text{All 4 sides } =, \\text{ Diagonals bisect at } 90^\\circ$" },
      { label: "Trapezium", math: "$\\text{One pair of opposite sides parallel}$" }
    ],
    example: {
      problem: "In parallelogram $ABCD$, $\\angle A = 70^\\circ$. Find $\\angle B, \\angle C, \\angle D$.",
      steps: [
        "Opposite angles are equal: $\\angle C = \\angle A = 70^\\circ$",
        "Adjacent angles are supplementary: $\\angle B = 180^\\circ - 70^\\circ = 110^\\circ$",
        "$\\angle D = \\angle B = 110^\\circ$"
      ]
    },
    quiz: [
      {
        q: "Which quadrilateral has all sides equal AND diagonals bisecting at $90^\\circ$?",
        opts: ["Rectangle", "Trapezium", "Rhombus", "Kite only"],
        ans: 2,
        explain: "A rhombus (and square) has all 4 sides equal and perpendicular bisecting diagonals."
      },
      {
        q: "Sum of all interior angles of any quadrilateral is:",
        opts: ["180°", "270°", "360°", "540°"],
        ans: 2,
        explain: "$(4 - 2) \\times 180^\\circ = 360^\\circ$."
      }
    ]
  },
  {
    id: 15,
    strand: "geometry",
    title: "Construction",
    np: "रचना",
    labId: "construction",
    formulas: [
      { label: "Equal Area Principle", math: "$\\text{Same base & between same parallels} \\implies \\text{Equal Area}$" },
      { label: "Triangle = Parallelogram", math: "$\\text{Base of } \\triangle = 2 \\times \\text{Base of } \\parallel gm$" },
      { label: "Quad. to Equal Triangle", math: "$\\text{Join diagonal } AC, \\text{ draw } DE \\parallel AC \\text{ to meet } BC \\text{ ext.}$" }
    ],
    example: {
      problem: "Construct a $\\triangle ABE$ equal in area to quadrilateral $ABCD$.",
      steps: [
        "Draw diagonal $AC$ of quadrilateral $ABCD$.",
        "Through $D$, draw $DE \\parallel AC$ meeting extended $BC$ at $E$.",
        "Join $AE$. Since $\\triangle ACD$ and $\\triangle ACE$ share base $AC$ and lie between $AC \\parallel DE$, $\\text{Area}(\\triangle ABE) = \\text{Area}(ABCD)$."
      ]
    },
    quiz: [
      {
        q: "To construct a triangle equal in area to a parallelogram on the same base, the triangle's height must be:",
        opts: ["Same", "Half", "Double", "Triple"],
        ans: 2,
        explain: "$\\frac{1}{2} b (2h) = bh$, so height must be double."
      },
      {
        q: "Which geometric tools are strictly used in Euclidean construction?",
        opts: ["Protractor & Ruler", "Compass & Straightedge", "Set-square only", "Divider only"],
        ans: 1,
        explain: "Classical constructions use a compass and an unmarked straightedge/ruler."
      }
    ]
  },
  {
    id: 16,
    strand: "geometry",
    title: "Circle",
    np: "वृत्त",
    labId: "circle",
    formulas: [
      { label: "Central vs Inscribed Angle", math: "$\\text{Central } \\angle = 2 \\times \\text{Inscribed } \\angle \\text{ (same arc)}$" },
      { label: "Angle in Semicircle", math: "$\\text{Inscribed } \\angle \\text{ in a semicircle} = 90^\\circ$" },
      { label: "Cyclic Quadrilateral", math: "$\\text{Opposite } \\angle\\text{s sum to } 180^\\circ$" },
      { label: "Tangent & Radius", math: "$\\text{Radius} \\perp \\text{Tangent at point of contact}$" }
    ],
    example: {
      problem: "In a circle with center $O$, inscribed $\\angle ACB = 42^\\circ$. Find central $\\angle AOB$.",
      steps: [
        "Both $\\angle AOB$ and $\\angle ACB$ stand on the same arc $AB$.",
        "$\\angle AOB = 2 \\times \\angle ACB = 2 \\times 42^\\circ = 84^\\circ$"
      ]
    },
    quiz: [
      {
        q: "In a cyclic quadrilateral $PQRS$, if $\\angle P = 75^\\circ$, what is $\\angle R$?",
        opts: ["75°", "105°", "15°", "90°"],
        ans: 1,
        explain: "Opposite angles of a cyclic quadrilateral are supplementary: $180^\\circ - 75^\\circ = 105^\\circ$."
      },
      {
        q: "Perpendicular from the center of a circle to a chord:",
        opts: ["Doubles the chord", "Bisects the chord", "Equals the radius", "Is tangent"],
        ans: 1,
        explain: "A perpendicular from the center always bisects the chord."
      }
    ]
  },

  // ==================== 5. STATISTICS & TRIGONOMETRY ====================
  {
    id: 17,
    strand: "stats",
    title: "Data Presentation",
    np: "तथ्याङ्कको प्रस्तुतीकरण",
    labId: "data",
    formulas: [
      { label: "Class Size / Width", math: "$h = \\text{Upper Limit} - \\text{Lower Limit}$" },
      { label: "Mid-Value (Class Mark)", math: "$m = \\frac{\\text{Lower} + \\text{Upper}}{2}$" },
      { label: "Cumulative Frequency", math: "$cf_k = f_1 + f_2 + \\dots + f_k$" },
      { label: "Ogive Intersection", math: "$\\text{Less-than & More-than Ogives meet at Median}$" }
    ],
    example: {
      problem: "For class interval $20 - 30$ with frequency $12$, find class width and mid-value.",
      steps: [
        "$h = 30 - 20 = 10$",
        "$m = \\frac{20 + 30}{2} = 25$"
      ]
    },
    quiz: [
      {
        q: "In a Histogram, the area/height of each bar represents:",
        opts: ["Cumulative frequency", "Frequency", "Mid-value", "Range"],
        ans: 1,
        explain: "Histogram bars plot class intervals (X) against frequencies (Y)."
      },
      {
        q: "The X-coordinate of the intersection of Less-than and More-than Ogives gives:",
        opts: ["Mean", "Mode", "Median", "Range"],
        ans: 2,
        explain: "The intersection point projects down to the Median on the X-axis."
      }
    ]
  },
  {
    id: 18,
    strand: "stats",
    title: "Central Tendency",
    np: "केन्द्रीय प्रवृत्तिको मापन",
    labId: "central",
    formulas: [
      { label: "Arithmetic Mean", math: "$\\bar{x} = \\frac{\\sum x}{N}\\; (\\text{ungrouped}),\\quad \\bar{x} = \\frac{\\sum fm}{N}\\; (\\text{grouped})$" },
      { label: "Median (Grouped)", math: "$M_d = L + \\frac{\\frac{N}{2} - cf}{f} \\times h$" },
      { label: "Quartiles ($Q_1, Q_3$)", math: "$Q_k = L + \\frac{\\frac{kN}{4} - cf}{f} \\times h\\; (k=1,3)$" },
      { label: "Mode (Most Frequent)", math: "$\\text{Value with highest frequency}$" }
    ],
    example: {
      problem: "Find the Mean and Median of: $4, 8, 6, 10, 12$.",
      steps: [
        "Arrange in ascending order: $4, 6, 8, 10, 12$",
        "$\\bar{x} = \\frac{4 + 6 + 8 + 10 + 12}{5} = \\frac{40}{5} = 8$",
        "Middle term ($\\frac{5+1}{2} = 3\\text{rd}$): $\\text{Median} = 8$"
      ]
    },
    quiz: [
      {
        q: "Which measure of central tendency is affected most by extreme values?",
        opts: ["Mean", "Median", "Mode", "Quartiles"],
        ans: 0,
        explain: "Mean uses every value in its sum, so outliers pull it strongly."
      },
      {
        q: "In data $2, 5, 5, 7, 9, 5, 3$, what is the Mode?",
        opts: ["5", "7", "5.1", "3"],
        ans: 0,
        explain: "$5$ appears 3 times (most frequent)."
      }
    ]
  },
  {
    id: 19,
    strand: "stats",
    title: "Probability",
    np: "सम्भाव्यता",
    labId: "probability",
    formulas: [
      { label: "Theoretical Probability", math: "$P(E) = \\frac{n(E)}{n(S)}$" },
      { label: "Range of Probability", math: "$0 \\le P(E) \\le 1$" },
      { label: "Complement Event", math: "$P(\\overline{E}) = 1 - P(E)$" },
      { label: "Independent Events", math: "$P(A \\text{ and } B) = P(A) \\times P(B)$" }
    ],
    example: {
      problem: "A fair die is rolled once. Find the probability of getting an even number.",
      steps: [
        "Sample space $S = \\{1, 2, 3, 4, 5, 6\\} \\implies n(S) = 6$",
        "Even numbers $E = \\{2, 4, 6\\} \\implies n(E) = 3$",
        "$P(E) = \\frac{3}{6} = \\frac{1}{2} = 0.5$"
      ]
    },
    quiz: [
      {
        q: "If $P(E) = 0.35$, what is $P(\\text{not } E)$?",
        opts: ["0.35", "0.65", "1.35", "0.50"],
        ans: 1,
        explain: "$1 - 0.35 = 0.65$."
      },
      {
        q: "Probability of an impossible event is:",
        opts: ["1", "0.5", "0", "-1"],
        ans: 2,
        explain: "An impossible event has $n(E) = 0$, so $P(E) = 0$."
      }
    ]
  },
  {
    id: 20,
    strand: "stats",
    title: "Trigonometry",
    np: "त्रिकोणमिति",
    labId: "trigonometry",
    formulas: [
      { label: "SOH CAH TOA", math: "$\\sin\\theta = \\frac{p}{h},\\quad \\cos\\theta = \\frac{b}{h},\\quad \\tan\\theta = \\frac{p}{b}$" },
      { label: "Reciprocal Ratios", math: "$\\csc\\theta = \\frac{h}{p},\\quad \\sec\\theta = \\frac{h}{b},\\quad \\cot\\theta = \\frac{b}{p}$" },
      { label: "Pythagorean Identity", math: "$\\sin^2\\theta + \\cos^2\\theta = 1$" },
      { label: "Standard Values", math: "$\\sin 30^\\circ = \\frac{1}{2},\\; \\cos 60^\\circ = \\frac{1}{2},\\; \\tan 45^\\circ = 1$" }
    ],
    example: {
      problem: "From a point $20\\text{ m}$ away from a tree, the angle of elevation to its top is $45^\\circ$. Find the height.",
      steps: [
        "$\\tan 45^\\circ = \\frac{\\text{Height}}{\\text{Distance}} = \\frac{h}{20}$",
        "Since $\\tan 45^\\circ = 1 \\implies 1 = \\frac{h}{20} \\implies h = 20\\text{ m}$"
      ]
    },
    quiz: [
      {
        q: "In a right triangle with $p = 3, b = 4, h = 5$, what is $\\sin\\theta$?",
        opts: ["3/4", "4/5", "3/5", "5/3"],
        ans: 2,
        explain: "$\\sin\\theta = \\frac{\\text{Perpendicular}}{\\text{Hypotenuse}} = \\frac{3}{5}$."
      },
      {
        q: "What is the value of $\\sin^2 30^\\circ + \\cos^2 30^\\circ$?",
        opts: ["0", "0.5", "1", "2"],
        ans: 2,
        explain: "$\\sin^2\\theta + \\cos^2\\theta = 1$ for any angle $\\theta$."
      }
    ]
  }
];
