import type {
  AIConfigSettings,
  AIGenerationLog,
  Achievement,
  AdminProfile,
  CategoryItem,
  Course,
  Enquiry,
  FacultyMember,
  TestAdminSettings,
  Testimonial,
  TopperStory,
  WebsiteContent,
} from "@/types";

export const SEED_CATEGORIES: CategoryItem[] = [
  {
    id: "quantitative-aptitude",
    name: "Quantitative Aptitude",
    shortName: "Quant",
    description:
      "Percentages, ratios, profit & loss, time-speed-distance, interest, and data interpretation.",
    enabled: true,
    iconName: "calculator",
    color: "#315EFB",
  },
  {
    id: "logical-reasoning",
    name: "Logical Reasoning",
    shortName: "Logic",
    description:
      "Number series, coding-decoding, syllogisms, blood relations, seating, and pattern puzzles.",
    enabled: true,
    iconName: "brain",
    color: "#142B4A",
  },
  {
    id: "verbal-ability",
    name: "Verbal Ability",
    shortName: "Verbal",
    description:
      "Vocabulary, synonyms, grammar correction, sentence completion, idioms, and comprehension.",
    enabled: true,
    iconName: "book-open",
    color: "#FF9F43",
  },
  {
    id: "foundation-mathematics",
    name: "Foundation Mathematics",
    shortName: "Foundation Math",
    description:
      "Algebra, geometry, trigonometry, probability, number systems, and quadratic equations.",
    enabled: true,
    iconName: "sigma",
    color: "#0F766E",
  },
  {
    id: "programming-aptitude",
    name: "Programming Aptitude",
    shortName: "Coding Logic",
    description:
      "Algorithmic thinking, time complexity, output tracing, data structures, and bitwise logic.",
    enabled: true,
    iconName: "code",
    color: "#6D28D9",
  },
  {
    id: "competitive-prep",
    name: "Competitive Exam Prep",
    shortName: "Competitive",
    description:
      "Mixed high-yield aptitude questions modeled on CAT, GATE, SSC, CUET, and campus placements.",
    enabled: true,
    iconName: "trophy",
    color: "#B45309",
  },
];

export const SEED_COURSES: Course[] = [
  {
    id: "course-quant",
    slug: "quantitative-aptitude",
    title: "Quantitative Aptitude Mastery",
    category: "Aptitude",
    badge: "Most Popular",
    shortDescription:
      "Build speed and accuracy in arithmetic, percentages, profit & loss, data interpretation, and shortcut techniques for exams and placements.",
    fullDescription:
      "Designed for college students, competitive exam aspirants, and ambitious learners, this course transforms slow calculation habits into confident analytical speed. Every topic moves from core conceptual intuition to timed exam-level drills.",
    duration: "12 Weeks (72 Hours)",
    eligibility: "Class 11+, Undergraduates & Graduates",
    fees: "₹12,500",
    schedule: "Mon / Wed / Fri • 6:00 PM – 8:00 PM",
    batchSize: "Max 22 Students",
    mode: "Hybrid",
    active: true,
    popular: true,
    aptitudeCategoryId: "quantitative-aptitude",
    image: "/images/gallery-classroom.jpg",
    highlights: [
      "Speed math & mental calculation workshops every week",
      "600+ graded practice questions with detailed solutions",
      "8 sectional timed tests + 4 full-length mock evaluations",
      "AI-assisted diagnostic tracking for weak sub-topics",
    ],
    syllabus: [
      {
        module: "Module 1: Number Systems & Arithmetic",
        topics: [
          "Divisibility, LCM/HCF & Remainders",
          "Percentages, Ratios & Proportions",
          "Averages, Mixtures & Alligations",
        ],
      },
      {
        module: "Module 2: Commercial Mathematics",
        topics: [
          "Profit, Loss & Marked Price",
          "Simple & Compound Interest",
          "Partnerships & Installments",
        ],
      },
      {
        module: "Module 3: Motion, Work & Interpretation",
        topics: [
          "Time, Speed, Distance, Boats & Trains",
          "Time, Work, Pipes & Cisterns",
          "Tables, Bar Charts, Pie Charts & Caselets",
        ],
      },
    ],
  },
  {
    id: "course-logic",
    slug: "logical-reasoning",
    title: "Logical Reasoning & Analytical Thinking",
    category: "Aptitude",
    badge: "High Demand",
    shortDescription:
      "Master structured deduction, seating arrangements, syllogisms, puzzles, and visual pattern recognition through guided problem labs.",
    fullDescription:
      "Logical reasoning rewards disciplined frameworks over guesswork. Students learn repeatable diagramming methods for complex puzzles, rapid elimination techniques for syllogisms, and pattern analysis for placement and competitive exams.",
    duration: "10 Weeks (60 Hours)",
    eligibility: "Class 10+, Undergraduates & Job Aspirants",
    fees: "₹10,800",
    schedule: "Tue / Thu / Sat • 5:30 PM – 7:30 PM",
    batchSize: "Max 20 Students",
    mode: "Hybrid",
    active: true,
    popular: true,
    aptitudeCategoryId: "logical-reasoning",
    image: "/images/gallery-workshop.jpg",
    highlights: [
      "Visual mapping frameworks for complex seating puzzles",
      "Venn-diagram mastery for syllogisms & deductions",
      "Weekly live puzzle-solving sprints with mentors",
      "Curated past paper archive from top exams",
    ],
    syllabus: [
      {
        module: "Module 1: Pattern & Series Logic",
        topics: [
          "Number & Alphanumeric Series",
          "Coding-Decoding & Analogies",
          "Direction Sense & Blood Relations",
        ],
      },
      {
        module: "Module 2: Deduction & Arrangements",
        topics: [
          "Syllogisms & Statement Assumptions",
          "Linear, Circular & Matrix Seating",
          "Ordering, Ranking & Scheduling Puzzles",
        ],
      },
      {
        module: "Module 3: Critical Reasoning",
        topics: [
          "Cause & Effect, Strong vs Weak Arguments",
          "Data Sufficiency Evaluation",
          "Clocks, Calendars & Cube Logic",
        ],
      },
    ],
  },
  {
    id: "course-verbal",
    slug: "verbal-ability",
    title: "Verbal Ability & Communication",
    category: "Language",
    badge: "Placement Ready",
    shortDescription:
      "Strengthen reading comprehension, grammar accuracy, contextual vocabulary, and confident written/spoken expression for exams and interviews.",
    fullDescription:
      "This program combines exam-focused verbal aptitude with practical communication clarity. Students dissect dense reading passages quickly, spot subtle grammatical errors, and build a durable root-based vocabulary.",
    duration: "8 Weeks (48 Hours)",
    eligibility: "Class 9+, College Students & Professionals",
    fees: "₹9,200",
    schedule: "Tue / Thu • 6:30 PM – 8:30 PM",
    batchSize: "Max 18 Students",
    mode: "Online",
    active: true,
    popular: true,
    aptitudeCategoryId: "verbal-ability",
    image: "/images/gallery-library.jpg",
    highlights: [
      "Root-word & contextual vocabulary building system",
      "Active reading drills for inference-heavy passages",
      "Grammar error-spotting bootcamps with live feedback",
      "Bonus interview & group discussion readiness clinic",
    ],
    syllabus: [
      {
        module: "Module 1: Core Grammar & Usage",
        topics: [
          "Subject-Verb Agreement & Tenses",
          "Modifiers, Parallelism & Prepositions",
          "Sentence Improvement & Error Detection",
        ],
      },
      {
        module: "Module 2: Vocabulary & Semantics",
        topics: [
          "Synonyms, Antonyms & Contextual Usage",
          "Idioms, Phrases & One-Word Substitutions",
          "Cloze Tests & Fill-in-the-Blanks",
        ],
      },
      {
        module: "Module 3: Reading & Structure",
        topics: [
          "Main Idea, Tone & Inference Questions",
          "Para-jumbles & Summary Completion",
          "Timed Comprehension Mock Practice",
        ],
      },
    ],
  },
  {
    id: "course-comp",
    slug: "competitive-exam-preparation",
    title: "Competitive Exam Preparation",
    category: "Exam Prep",
    badge: "Comprehensive Track",
    shortDescription:
      "Integrated preparation for CUET, SSC, Banking, CAT Foundation, and campus placement assessments with weekly full-length mocks.",
    fullDescription:
      "A flagship end-to-end cohort blending Quantitative Aptitude, Logical Reasoning, Verbal Ability, and General Awareness under disciplined weekly testing schedules and personalized mentor review sessions.",
    duration: "24 Weeks (160 Hours)",
    eligibility: "Final Year Undergraduates & Graduates",
    fees: "₹24,000",
    schedule: "Mon – Fri • 7:00 AM – 9:00 AM or 6:00 PM – 8:00 PM",
    batchSize: "Max 22 Students",
    mode: "Hybrid",
    active: true,
    popular: true,
    aptitudeCategoryId: "competitive-prep",
    image: "/images/hero-classroom.jpg",
    highlights: [
      "20 full-length simulated computer-based mock tests",
      "Individual mentor reviews after every major mock",
      "Printed module set covering Quant, LRDI & Verbal",
      "Unlimited access to our AI Aptitude Test practice portal",
    ],
    syllabus: [
      {
        module: "Module 1: Aptitude Core",
        topics: [
          "Arithmetic, Algebra & Modern Math",
          "Analytical Puzzles & Data Interpretation",
          "Verbal Logic & Reading Comprehension",
        ],
      },
      {
        module: "Module 2: Strategy & Speed Labs",
        topics: [
          "Question Selection & Time Budgeting",
          "Option Elimination & Approximation",
          "Negative Marking Risk Management",
        ],
      },
      {
        module: "Module 3: Mock Series & Feedback",
        topics: [
          "Sectional Mastery Benchmarks",
          "Full-Length Simulated Tests",
          "Post-Test Error Log & Action Plans",
        ],
      },
    ],
  },
  {
    id: "course-math",
    slug: "foundation-mathematics",
    title: "Foundation Mathematics",
    category: "Academic",
    badge: "Concept First",
    shortDescription:
      "Build rock-solid mastery across algebra, geometry, trigonometry, probability, and calculus readiness for Classes 8–12 and Olympiad learners.",
    fullDescription:
      "Strong mathematical intuition pays dividends across board exams, engineering entrances, and future careers. Our faculty replace rote memorization with visual proofs, guided worksheets, and same-week doubt resolution.",
    duration: "16 Weeks (96 Hours)",
    eligibility: "Classes 8 to 12 (CBSE / ICSE / State)",
    fees: "₹14,500",
    schedule: "Mon / Wed / Fri • 4:00 PM – 5:45 PM",
    batchSize: "Max 20 Students",
    mode: "Offline",
    active: true,
    popular: true,
    aptitudeCategoryId: "foundation-mathematics",
    image: "/images/about-mentoring.jpg",
    highlights: [
      "Visual derivations for geometry and trigonometry",
      "NCERT, Exemplar & Olympiad problem progression",
      "Weekly chapter diagnostic tests with parent updates",
      "Dedicated Saturday doubt-clearing clinic",
    ],
    syllabus: [
      {
        module: "Module 1: Algebra & Equations",
        topics: [
          "Polynomials & Factorization",
          "Linear & Quadratic Equations",
          "Progressions, Exponents & Logarithms",
        ],
      },
      {
        module: "Module 2: Geometry & Trigonometry",
        topics: [
          "Triangles, Circles & Similarity Proofs",
          "Coordinate Geometry & Straight Lines",
          "Trigonometric Identities & Heights/Distances",
        ],
      },
      {
        module: "Module 3: Statistics & Probability",
        topics: [
          "Mean, Median, Mode & Dispersion",
          "Combinatorics Basics (P&C)",
          "Classical & Conditional Probability",
        ],
      },
    ],
  },
  {
    id: "course-prog",
    slug: "programming-aptitude",
    title: "Programming Aptitude & Logic",
    category: "Technology",
    badge: "Career Track",
    shortDescription:
      "Sharpen algorithmic thinking, pseudocode tracing, data structures, complexity analysis, and technical assessment problem solving.",
    fullDescription:
      "Crafted specifically for engineering and BCA/MCA students preparing for technical screening rounds. Students learn to trace code mentally, evaluate Big-O complexity, and solve core DSA reasoning problems cleanly.",
    duration: "12 Weeks (72 Hours)",
    eligibility: "Engineering, BCA, B.Sc IT & CS Students",
    fees: "₹15,000",
    schedule: "Sat & Sun • 10:00 AM – 1:00 PM",
    batchSize: "Max 20 Students",
    mode: "Hybrid",
    active: true,
    popular: true,
    aptitudeCategoryId: "programming-aptitude",
    image: "/images/gallery-science.jpg",
    highlights: [
      "Pseudocode output tracing for C, Java & Python styles",
      "Hands-on Big-O time & space complexity drills",
      "Placement-oriented arrays, stacks, queues & trees",
      "Mock technical MCQ tests modeled on top tech firms",
    ],
    syllabus: [
      {
        module: "Module 1: Core Logic & Tracing",
        topics: [
          "Flowcharts, Loops & Conditionals",
          "Recursion Trees & Stack Frames",
          "Bitwise Operators & Number Bases",
        ],
      },
      {
        module: "Module 2: Data Structures Reasoning",
        topics: [
          "Arrays, Strings & Hashing",
          "Linked Lists, Stacks & Queues",
          "Binary Trees, Heaps & Graph Basics",
        ],
      },
      {
        module: "Module 3: Algorithms & Complexity",
        topics: [
          "Searching & Sorting Trade-offs",
          "Greedy vs Dynamic Programming Intuition",
          "Asymptotic Notation (Big-O, Theta, Omega)",
        ],
      },
    ],
  },
];

// Dummy / sample faculty ("sir") data for presentation purposes
export const SEED_FACULTY: FacultyMember[] = [
  {
    id: "rajesh-mehta",
    name: "Dr. Rajesh Mehta",
    role: "Founder & Principal Mentor",
    subjects: "Quantitative Aptitude & Mathematics",
    experience: "18 Years Experience",
    qualification: "Ph.D. Applied Math, M.Sc.",
    bio: "Known for breaking complex derivations and quantitative shortcuts into intuitive mental models, Dr. Mehta has mentored over 2,200 board and competitive exam toppers.",
    image: "/images/faculty-1.jpg",
  },
  {
    id: "ananya-sharma",
    name: "Prof. Ananya Sharma",
    role: "Head of Verbal & Academic Strategy",
    subjects: "Verbal Ability & Logical Reasoning",
    experience: "12 Years Experience",
    qualification: "M.A. English, B.Ed.",
    bio: "Leads our reading comprehension, critical reasoning, and diagnostic assessment design—helping students turn analytical reading into a consistent scoring strength.",
    image: "/images/faculty-2.jpg",
  },
  {
    id: "vikram-deshmukh",
    name: "CA Vikram Deshmukh",
    role: "Senior Aptitude & Exam Mentor",
    subjects: "Data Interpretation & Programming Logic",
    experience: "14 Years Experience",
    qualification: "FCA, M.Com, Cert. Data Analytics",
    bio: "Combines real-world quantitative analysis with structured exam coaching so learners develop speed, calm accuracy, and disciplined mock-test habits.",
    image: "/images/faculty-3.jpg",
  },
];

export const SEED_TOPPER_STORIES: TopperStory[] = [
  {
    id: "top-1",
    name: "Aarav Kulkarni",
    score: "98.4%",
    exam: "Board & Quantitative Excellence",
    year: "2026",
    category: "Quantitative Aptitude",
    highlight: "100 in Mathematics • 99 Percentile Quant",
    quote:
      "The diagnostic aptitude test showed I lost marks on time management rather than concepts. Weekly timed drills fixed that completely.",
  },
  {
    id: "top-2",
    name: "Meera Joshi",
    score: "97.6%",
    exam: "Competitive Exam Track",
    year: "2026",
    category: "Logical Reasoning",
    highlight: "99.1 Percentile LRDI • City Merit Rank 3",
    quote:
      "Visualizing seating puzzles with Prof. Ananya's grid method saved me at least 12 minutes in every full-length mock test.",
  },
  {
    id: "top-3",
    name: "Rohan Patil",
    score: "96.8%",
    exam: "Campus Placement Assessment",
    year: "2026",
    category: "Programming Aptitude",
    highlight: "Cleared 4 Tier-1 Technical Screens",
    quote:
      "Pseudocode tracing and complexity workshops gave me the exact edge I needed for product engineering aptitude rounds.",
  },
  {
    id: "top-4",
    name: "Sneha Deshpande",
    score: "96.4%",
    exam: "CUET & Verbal Mastery",
    year: "2025",
    category: "Verbal Ability",
    highlight: "98.5 Percentile English & RC",
    quote:
      "I used to guess on inference questions. Learning structured elimination raised my verbal score from 62% to over 94%.",
  },
];

export const SEED_ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-1",
    title: "90%+ Scorers in Diagnostics",
    metric: "148 Students",
    description: "Consistent distinction achievers across Quantitative, Verbal, and Foundation tracks.",
    year: "2026",
    studentName: "Cohort 2025–26",
    exam: "Annual Assessment",
  },
  {
    id: "ach-2",
    title: "Average Score Improvement",
    metric: "+21.4%",
    description: "Measured rise from initial free aptitude diagnostic to final mock examination.",
    year: "2026",
    studentName: "Tracked Cohorts",
    exam: "Pre vs Post Test",
  },
  {
    id: "ach-3",
    title: "Placement & Exam Offers",
    metric: "320+ Selections",
    description: "Students cleared university entrances, SSC/Banking exams, and campus aptitude tests.",
    year: "2025",
    studentName: "Alumni Network",
    exam: "Multiple Exams",
  },
  {
    id: "ach-4",
    title: "Best Academic Mentorship",
    metric: "Regional Honor",
    description: "Recognized for transparent reporting, ethical coaching, and measurable learner growth.",
    year: "2025",
    studentName: "Mihir Academy",
    exam: "Education Summit",
  },
];

export const SEED_TESTIMONIALS: Testimonial[] = [
  {
    id: "tm-1",
    name: "Aarav Kulkarni",
    role: "Engineering Sophomore",
    context: "Quantitative Aptitude • 98.4%",
    quote:
      "Taking the free aptitude test first was eye-opening. The category breakdown pinpointed my weak chapters immediately, and after 12 weeks of mentoring I scored 100 in Mathematics.",
    rating: 5,
    type: "Student",
  },
  {
    id: "tm-2",
    name: "Mrs. Sunita Joshi",
    role: "Parent of Meera Joshi",
    context: "Competitive Prep Track",
    quote:
      "What sets Mihir Academy apart is honesty and personal follow-up. Teachers track weekly accuracy trends and share clear improvement steps—not vague promises.",
    rating: 5,
    type: "Parent",
  },
  {
    id: "tm-3",
    name: "Rohan Patil",
    role: "B.Tech Computer Science",
    context: "Programming Aptitude Cohort",
    quote:
      "Vikram Sir teaches logic like a real practitioner. The mock tests and detailed explanations after every question made debugging pseudocode under pressure effortless.",
    rating: 5,
    type: "Student",
  },
  {
    id: "tm-4",
    name: "Mr. Arvind Deshpande",
    role: "Parent of Sneha Deshpande",
    context: "Foundation Mathematics",
    quote:
      "Small batch sizes truly matter. Both of our children built genuine confidence in mathematics here, moving from exam anxiety to steady distinction results.",
    rating: 5,
    type: "Parent",
  },
];

export const SEED_ENQUIRIES: Enquiry[] = [
  {
    id: "enq-101",
    name: "Priya Nair",
    email: "priya.nair@example.com",
    phone: "+91 98230 11204",
    courseInterest: "Quantitative Aptitude Mastery",
    message: "Looking for evening hybrid batch timings starting next month for my final year placement prep.",
    source: "Contact Form",
    status: "New",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
  {
    id: "enq-102",
    name: "Siddharth Rao",
    email: "siddharth.rao@example.com",
    phone: "+91 97654 88321",
    courseInterest: "Programming Aptitude & Logic",
    message: "Interested in weekend DSA reasoning sessions and mock technical assessments.",
    source: "Course Enquiry",
    status: "Contacted",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
  },
  {
    id: "enq-103",
    name: "Kavita Sharma",
    email: "kavita.s@example.com",
    phone: "+91 98901 44512",
    courseInterest: "Foundation Mathematics",
    message: "My son is entering Class 10 CBSE and wants diagnostic feedback plus board math coaching.",
    source: "Contact Form",
    status: "Enrolled",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
  },
  {
    id: "enq-104",
    name: "Arjun Malhotra",
    email: "arjun.m@example.com",
    phone: "+91 91234 55678",
    courseInterest: "Competitive Exam Preparation",
    message: "Scored 70% in the free online aptitude test and would like counseling for the 24-week cohort.",
    source: "Test Result Follow-up",
    status: "New",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 14).toISOString(),
  },
];

export const SEED_AI_CONFIG: AIConfigSettings = {
  provider: "OpenAI",
  model: "gpt-4o-mini",
  temperature: 0.4,
  defaultDifficulty: "Medium",
  defaultAIQuestionCount: 10,
  hybridAIRatio: 50,
  systemPrompt:
    "You are an expert educational assessment author. Generate unambiguous, original multiple-choice questions for the requested category and difficulty. Return strictly valid JSON with exactly 4 distinct options, a zero-based correctIndex, and a concise step-by-step explanation. Avoid duplicates and verify arithmetic before output.",
  apiKeyConfigured: false,
  maskedKeyHint: "Not connected (Demo Simulation Active)",
  demoSimulationEnabled: true,
};

export const SEED_TEST_SETTINGS: TestAdminSettings = {
  defaultDurationMinutes: 15,
  allowedQuestionCounts: [10, 20, 30],
  allowedModes: ["AI", "Bank", "Hybrid"],
  defaultMode: "Hybrid",
  negativeMarking: false,
  negativeMarkValue: 0.25,
  autoSubmitOnTimeout: true,
  showInstantExplanationInReview: true,
};

export const SEED_AI_LOGS: AIGenerationLog[] = [
  {
    id: "log-1",
    timestamp: new Date(Date.now() - 1000 * 60 * 40).toISOString(),
    category: "Quantitative Aptitude",
    difficulty: "Medium",
    mode: "AI",
    requestedCount: 10,
    generatedCount: 10,
    latencyMs: 1420,
    status: "Simulated",
    model: "gpt-4o-mini (demo)",
  },
  {
    id: "log-2",
    timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    category: "Mixed Categories",
    difficulty: "Hard",
    mode: "Hybrid",
    requestedCount: 20,
    generatedCount: 10,
    latencyMs: 1850,
    status: "Simulated",
    model: "gpt-4o-mini (demo)",
  },
  {
    id: "log-3",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(),
    category: "Programming Aptitude",
    difficulty: "Medium",
    mode: "AI",
    requestedCount: 10,
    generatedCount: 10,
    latencyMs: 1290,
    status: "Simulated",
    model: "gpt-4o-mini (demo)",
  },
];

export const SEED_WEBSITE: WebsiteContent = {
  instituteName: "Mihir Academy",
  shortName: "Mihir",
  tagline: "Tuition & AI Aptitude Platform",
  foundedYear: "2011",
  heroEyebrow: "Trusted Since 2011 • AI-Assisted Learning & Assessment",
  heroHeadline: "Master Concepts. Measure Aptitude. Achieve Top Ranks.",
  heroDescription:
    "Modern coaching for academic foundations, competitive exams, and placement readiness—paired with our instant, no-login AI-powered aptitude testing platform and personalized analytics.",
  aboutIntro:
    "Founded in 2011 by experienced educators, Mihir Academy combines disciplined small-batch classroom teaching with modern diagnostic assessment. We believe students excel when weak areas are spotted early, doubts are resolved the same week, and progress is measured transparently.",
  aboutSecondary:
    "Across 15 academic years, we have mentored thousands of students in mathematics, reasoning, verbal communication, and programming logic—blending human mentorship with smart assessment tools.",
  mission:
    "To deliver crystal-clear, concept-first coaching supported by intelligent diagnostics and timely feedback so every learner builds measurable confidence.",
  vision:
    "To be the most trusted educational platform known for academic integrity, personalized aptitude insights, and consistently strong student outcomes.",
  email: "nhelanimihir7@gmail.com",
  phone: "+91 76220 76428",
  whatsappNumber: "917622076428",
  addressLine1: "3rd Floor, Saraswati Commercial Plaza",
  addressLine2: "Near City Library, MG Road, Pune - 411001, Maharashtra",
  hours: "Mon – Sat: 7:30 AM – 8:30 PM | Sun: 9:00 AM – 1:00 PM",
  stats: [
    { value: "5,200+", label: "Students Mentored", detail: "Since 2011" },
    { value: "96.8%", label: "Distinction Rate", detail: "Tracked Cohorts" },
    { value: "18,400+", label: "Aptitude Tests Taken", detail: "Diagnostic & Mock" },
    { value: "18+", label: "Expert Faculty", detail: "Subject Specialists" },
  ],
  googleMapsEmbedUrl: "https://www.google.com/maps?q=MG+Road+Pune+Maharashtra&output=embed",
  googleMapsDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=MG+Road+Pune+Maharashtra",
};

export const SEED_ADMIN_PROFILE: AdminProfile = {
  name: "Mihir",
  email: "admin@demo.com",
  role: "Demo Administrator",
  lastLogin: new Date().toISOString(),
};

export const METHODOLOGY_STEPS = [
  {
    number: "01",
    title: "AI Diagnostic Test",
    description:
      "Every learner begins with a free, timed aptitude assessment to map exact strengths and skill gaps across topics.",
  },
  {
    number: "02",
    title: "Concept-First Coaching",
    description:
      "Small interactive batches (max 22) focus on deep understanding before speed tricks, backed by curated study notes.",
  },
  {
    number: "03",
    title: "Adaptive Practice Labs",
    description:
      "Weekly sectional tests and AI-generated question sets keep learners challenged at the right difficulty level.",
  },
  {
    number: "04",
    title: "Analytics & Mentorship",
    description:
      "Detailed score reports, downloadable PDFs, and one-on-one mentor reviews translate data into real score jumps.",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Instant Aptitude Diagnostics",
    description: "No login needed to test skills across 6 categories with detailed category-wise analytics.",
    icon: "sparkles",
  },
  {
    title: "Small Batch Mentorship",
    description: "Maximum 22 learners per batch ensures every student receives genuine faculty attention.",
    icon: "users",
  },
  {
    title: "Experienced Full-Time Faculty",
    description: "Subject specialists with 12–18+ years of proven board, competitive, and placement coaching.",
    icon: "award",
  },
  {
    title: "Structured Study Ecosystem",
    description: "Crisp chapter notes, formula booklets, error logs, and full-syllabus mock exam series.",
    icon: "layers",
  },
  {
    title: "Actionable PDF Reports",
    description: "Every completed test generates strengths, weaknesses, explanations, and a downloadable PDF report.",
    icon: "file-text",
  },
  {
    title: "Hybrid Learning Flexibility",
    description: "Attend offline classrooms, live online cohorts, or practice seamlessly from any device.",
    icon: "laptop",
  },
];
