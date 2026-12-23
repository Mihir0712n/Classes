export interface NavLink {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail?: string;
}

export interface CourseItem {
  slug: string;
  title: string;
  badge: string;
  gradeRange: string;
  shortDescription: string;
  fullDescription: string;
  subjects: string[];
  batchSize: string;
  duration: string;
  schedule: string;
  feeNote: string;
  highlights: string[];
  syllabus: {
    subject: string;
    topics: string[];
  }[];
  iconName: "book" | "compass" | "atom" | "calculator";
}

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  subjects: string;
  experience: string;
  qualification: string;
  bio: string;
  image: string;
}

export interface TopperRecord {
  id: string;
  name: string;
  score: string;
  exam: string;
  year: string;
  stream: "Class 10" | "Class 12 Science" | "Class 12 Commerce";
  highlight: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  metric: string;
  description: string;
  year: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Classrooms" | "Activities" | "Events";
  caption: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  context: string;
  quote: string;
  rating: number;
  type: "Student" | "Parent";
}

export const INSTITUTE = {
  name: "Mihir Academy",
  shortName: "Mihir",
  tagline: "Academic Coaching & Board Preparation",
  foundedYear: "2011",
  email: "nhelanimihir7@gmail.com",
  phone: "+91 76220 76428",
  phoneHref: "tel:+917622076428",
  /** Digits only with country code, used for wa.me links */
  whatsappNumber: "917622076428",
  whatsappDefaultMessage:
    "Hello Mihir Academy, I would like to enquire about admissions and batch timings.",
  addressLine1: "3rd Floor, Saraswati Commercial Plaza",
  addressLine2: "Near City Library, MG Road, Pune - 411001, Maharashtra",
  hours: "Mon - Sat: 7:30 AM - 8:30 PM | Sun: 9:00 AM - 1:00 PM",
  /** Replace with your institute's exact Google Maps embed URL */
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=MG+Road+Pune+Maharashtra&output=embed",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=MG+Road+Pune+Maharashtra",
  /** Optional: set a Formspree/Web3Forms endpoint here to enable direct email submission alongside WhatsApp */
  externalFormEndpoint: "",
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    linkedin: "https://linkedin.com",
  },
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Courses", href: "/#courses" },
  { label: "Faculty", href: "/#faculty" },
  { label: "Results", href: "/#results" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#contact" },
];

export const HERO_DATA = {
  eyebrow: "Admissions Open 2026-27 • CBSE, ICSE & State Boards",
  headline: "Strong Foundations. Consistent Board Excellence.",
  description:
    "Structured classroom coaching for Classes 6 to 12 in Science and Commerce. Small batches, dedicated subject mentors, and regular parent updates that turn steady effort into top results.",
  primaryCta: "Explore Courses",
  secondaryCta: "Contact Us",
  image: "/images/hero-classroom.jpg",
  imageAlt: "Students learning attentively in a modern Mihir Academy classroom",
  floatingBadgeTitle: "98.4% Top Score",
  floatingBadgeSub: "Board Examinations 2026",
  stats: [
    { value: "4,800+", label: "Students Mentored", detail: "Since 2011" },
    { value: "18+", label: "Expert Faculty", detail: "Subject Specialists" },
    { value: "15+", label: "Years Experience", detail: "Trusted Locally" },
    { value: "96.8%", label: "Distinction Rate", detail: "Class 10 & 12 Boards" },
  ] as StatItem[],
};

export const ABOUT_DATA = {
  eyebrow: "About Mihir Academy",
  title: "Personal Attention Built Into Every Classroom",
  intro:
    "Founded in 2011 by experienced board educators, Mihir Academy was built on a simple conviction: students excel when concepts are made clear, doubts are resolved the same week, and batch sizes stay small enough for every learner to be noticed.",
  secondaryIntro:
    "Across 15 academic years, we have guided middle school, secondary, and senior secondary learners across CBSE, ICSE, and State Board curricula with disciplined study plans and supportive mentorship.",
  image: "/images/about-mentoring.jpg",
  imageAlt: "Teacher guiding two high school students during a mentoring session",
  mission: {
    title: "Our Mission",
    text: "To deliver clear, concept-driven classroom instruction with regular testing and timely mentorship so every student gains genuine academic confidence.",
  },
  vision: {
    title: "Our Vision",
    text: "To be the region's most trusted neighborhood coaching institute—known for academic integrity, measurable student growth, and caring teachers.",
  },
  approachSteps: [
    {
      number: "01",
      title: "Diagnostic Start",
      description: "Initial concept check identifies strengths and gaps before the term begins.",
    },
    {
      number: "02",
      title: "Concept-First Lectures",
      description: "Interactive board-aligned sessions backed by crisp printed study modules.",
    },
    {
      number: "03",
      title: "Weekly Assessment",
      description: "Topic-wise tests every weekend build accuracy, speed, and writing discipline.",
    },
    {
      number: "04",
      title: "Feedback & Doubt Clinics",
      description: "Dedicated doubt hours and monthly parent progress reviews keep learners on track.",
    },
  ],
  whyChooseUs: [
    {
      title: "Small Batch Strength",
      description: "Maximum 22 students per batch for genuine individual focus.",
    },
    {
      title: "Dedicated Faculty",
      description: "Experienced full-time teachers who stay with the batch all year.",
    },
    {
      title: "Structured Study Material",
      description: "Concise chapter notes, solved examples, and past board question banks.",
    },
    {
      title: "Regular Parent Updates",
      description: "Attendance alerts and monthly performance summaries via WhatsApp.",
    },
    {
      title: "Board Mock Series",
      description: "Full-syllabus pre-board exams evaluated with marking-scheme feedback.",
    },
    {
      title: "Calm Learning Space",
      description: "Air-conditioned classrooms and a quiet supervised reading room.",
    },
  ],
};

export const COURSES: CourseItem[] = [
  {
    slug: "class-6-to-8",
    title: "Class 6 to 8",
    badge: "Foundation Program",
    gradeRange: "Grades VI – VIII",
    shortDescription:
      "Builds rock-solid fundamentals in Mathematics, Science, and English while nurturing curiosity, neat presentation, and disciplined study habits.",
    fullDescription:
      "Our middle school foundation program prepares students smoothly for high school academics. Through concept clarity, activity-based explanations, and guided homework support, students develop confidence without exam stress.",
    subjects: ["Mathematics", "Science", "English", "Social Studies"],
    batchSize: "Max 20 Students",
    duration: "Full Academic Year (Apr – Mar)",
    schedule: "Mon – Fri • 4:00 PM to 5:30 PM",
    feeNote: "Flexible quarterly & annual installment plans available.",
    iconName: "book",
    highlights: [
      "Concept-building worksheets after every chapter",
      "Grammar, comprehension, and structured answer writing",
      "Bi-weekly unit tests with encouraging teacher feedback",
      "Olympiad & NTSE readiness basics integrated naturally",
    ],
    syllabus: [
      {
        subject: "Mathematics",
        topics: ["Number Systems & Algebra", "Fractions, Ratios & Commercial Math", "Geometry & Mensuration", "Data Handling & Logical Reasoning"],
      },
      {
        subject: "Science",
        topics: ["Force, Light & Electricity Basics", "Matter, Acids, Bases & Reactions", "Cell Biology & Human Body Systems", "Environment & Scientific Method"],
      },
      {
        subject: "English",
        topics: ["Core Grammar & Sentence Structure", "Reading Comprehension Skills", "Formal & Creative Writing", "Vocabulary & Spoken Confidence"],
      },
      {
        subject: "Social Studies",
        topics: ["Modern History Timelines", "Indian & World Geography", "Civics & Constitution Basics", "Structured Map & Note Making"],
      },
    ],
  },
  {
    slug: "class-9-and-10",
    title: "Class 9 and 10",
    badge: "Board Preparation",
    gradeRange: "Grades IX – X",
    shortDescription:
      "Focused preparation for board examinations with rigorous concept mastery, NCERT & exemplar problem solving, and full-length mock test series.",
    fullDescription:
      "Classes 9 and 10 are defining milestones. Our structured board program emphasizes step-by-step derivations, precise answer framing aligned to board marking schemes, and consistent weekly revision so students walk into finals calm and prepared.",
    subjects: ["Mathematics", "Physics & Chemistry", "Biology", "English"],
    batchSize: "Max 22 Students",
    duration: "Full Academic Year (Apr – Feb)",
    schedule: "Mon – Sat • 5:30 PM to 7:15 PM",
    feeNote: "Scholarship discounts available based on diagnostic test.",
    iconName: "compass",
    highlights: [
      "Complete NCERT, Exemplar & previous 10-year board papers",
      "3 rounds of full-syllabus pre-board examinations",
      "Step-marking evaluation to maximize board scores",
      "Dedicated doubt-clearing clinic every Saturday",
    ],
    syllabus: [
      {
        subject: "Mathematics",
        topics: ["Real Numbers, Polynomials & Quadratics", "Trigonometry & Applications", "Coordinate Geometry & Triangles", "Surface Areas, Statistics & Probability"],
      },
      {
        subject: "Physics & Chemistry",
        topics: ["Motion, Force, Electricity & Magnetism", "Light: Reflection & Refraction", "Chemical Reactions, Carbon & Metals", "Periodic Properties & Numerics Practice"],
      },
      {
        subject: "Biology",
        topics: ["Life Processes & Control Systems", "Heredity & Evolution", "Reproduction & Ecology", "Labeled Diagram Practice"],
      },
      {
        subject: "English",
        topics: ["Literature Theme & Character Analysis", "Analytical Paragraphs & Formal Letters", "Grammar Editing & Transformation", "Timed Mock Answer Writing"],
      },
    ],
  },
  {
    slug: "class-11-and-12-science",
    title: "Class 11 and 12 Science",
    badge: "Senior Secondary • PCM / PCB",
    gradeRange: "Grades XI – XII",
    shortDescription:
      "In-depth coaching for Physics, Chemistry, Mathematics, and Biology designed for outstanding board scores plus strong competitive exam readiness.",
    fullDescription:
      "Led by senior subject specialists, our Science wing bridges board syllabus precision with analytical problem-solving. Students gain deep conceptual mastery through derivation workshops, numerical drills, and structured laboratory theory sessions.",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology"],
    batchSize: "Max 22 Students",
    duration: "2-Year Integrated or 1-Year Target",
    schedule: "Morning & Evening Batches Available",
    feeNote: "Separate PCM and PCB subject combinations supported.",
    iconName: "atom",
    highlights: [
      "Separate specialist faculty for Physics, Chemistry, Maths & Bio",
      "Weekly cumulative numerical & organic reaction tests",
      "Board practical viva & record preparation support",
      "Optional JEE / NEET foundation problem-solving module",
    ],
    syllabus: [
      {
        subject: "Physics",
        topics: ["Mechanics, Rotational Motion & Gravitation", "Electrostatics, Current & Magnetism", "Optics, Waves & Modern Physics", "Derivations & Graded Numericals"],
      },
      {
        subject: "Chemistry",
        topics: ["Physical Chemistry & Thermodynamics", "Coordination & Inorganic Trends", "Organic Mechanisms & Conversions", "Biomolecules & Named Reactions"],
      },
      {
        subject: "Mathematics",
        topics: ["Calculus: Limits, Differentiation & Integration", "Vectors, 3D Geometry & Matrices", "Algebra, Probability & Relations", "Timed Proof & Problem Drills"],
      },
      {
        subject: "Biology",
        topics: ["Human & Plant Physiology", "Genetics, Molecular Basis & Biotech", "Ecology & Biodiversity", "NCERT Line-by-Line Revision"],
      },
    ],
  },
  {
    slug: "class-11-and-12-commerce",
    title: "Class 11 and 12 Commerce",
    badge: "Senior Secondary • Commerce",
    gradeRange: "Grades XI – XII",
    shortDescription:
      "Practical, exam-focused coaching in Accountancy, Economics, Business Studies, and Applied Mathematics mentored by experienced CA & Economics faculty.",
    fullDescription:
      "Our Commerce program builds real financial intuition alongside textbook clarity. Students master ledger formats, case-study interpretation, macro-economic graphing, and crisp business reasoning tailored for top board results and future CA/BBA pursuits.",
    subjects: ["Accountancy", "Economics", "Business Studies", "Mathematics"],
    batchSize: "Max 22 Students",
    duration: "Full Academic Year (Apr – Feb)",
    schedule: "Mon – Sat • 4:00 PM to 6:00 PM",
    feeNote: "Individual subject enrollment also available.",
    iconName: "calculator",
    highlights: [
      "Guided by practicing Chartered Accountant faculty",
      "Real-world balance sheet & case-study workshops",
      "Special practice booklets for Partnership & Company Accounts",
      "Early foundation guidance for CA Foundation & CUET",
    ],
    syllabus: [
      {
        subject: "Accountancy",
        topics: ["Journal, Ledger & Trial Balance", "Partnership & Goodwill Valuation", "Company Accounts & Share Capital", "Financial Statement Analysis & Cash Flow"],
      },
      {
        subject: "Economics",
        topics: ["Microeconomics & Consumer Equilibrium", "National Income & Banking", "Aggregate Demand & Fiscal Policy", "Indian Economic Development"],
      },
      {
        subject: "Business Studies",
        topics: ["Principles & Functions of Management", "Planning, Organizing & Staffing", "Marketing & Financial Management", "Case-Study Answer Framing"],
      },
      {
        subject: "Mathematics",
        topics: ["Financial Math & Annuities", "Matrices, Determinants & Calculus", "Linear Programming & Probability", "Applied Statistical Analysis"],
      },
    ],
  },
];

// Dummy / sample faculty ("sir") data for presentation purposes
export const FACULTY: FacultyMember[] = [
  {
    id: "rajesh-mehta",
    name: "Dr. Rajesh Mehta",
    role: "Founder & Principal Mentor",
    subjects: "Physics & Mathematics",
    experience: "18 Years Experience",
    qualification: "Ph.D. Physics, M.Sc.",
    bio: "Known for breaking complex derivations into intuitive real-world ideas, Dr. Mehta has mentored over 1,500 Science toppers across CBSE and State Boards.",
    image: "/images/faculty-1.jpg",
  },
  {
    id: "ananya-sharma",
    name: "Prof. Ananya Sharma",
    role: "Head of Science & Foundation",
    subjects: "Chemistry, Biology & English",
    experience: "12 Years Experience",
    qualification: "M.Sc. Organic Chemistry, B.Ed.",
    bio: "Specializes in simplifying organic mechanisms, NCERT mastery, and structured answer-writing through clear visual notes and weekly revision clinics.",
    image: "/images/faculty-2.jpg",
  },
  {
    id: "vikram-deshmukh",
    name: "CA Vikram Deshmukh",
    role: "Senior Commerce Faculty",
    subjects: "Accountancy & Economics",
    experience: "14 Years Experience",
    qualification: "FCA, M.Com",
    bio: "Combines real accounting practice with crystal-clear classroom teaching so students score effortlessly in both numericals and case studies.",
    image: "/images/faculty-3.jpg",
  },
];

export const RESULTS_DATA = {
  eyebrow: "Results & Achievements",
  title: "Consistent Merit Year After Year",
  description:
    "Our strongest proof is steady improvement—students moving from hesitation to distinction across Class 10 and Class 12 board examinations.",
  stats: [
    { value: "98.4%", label: "Highest Board Score", detail: "Class 10 CBSE 2026" },
    { value: "142", label: "Scored 90% & Above", detail: "Last 3 Academic Years" },
    { value: "100%", label: "Pass Percentage", detail: "15 Consecutive Years" },
    { value: "38", label: "Subject Centums (100/100)", detail: "Maths, Science & Accounts" },
  ] as StatItem[],
  toppers: [
    {
      id: "t1",
      name: "Aarav Kulkarni",
      score: "98.4%",
      exam: "Class 10 CBSE",
      year: "2026",
      stream: "Class 10",
      highlight: "100 in Mathematics • 99 in Science",
    },
    {
      id: "t2",
      name: "Meera Joshi",
      score: "97.6%",
      exam: "Class 12 Science",
      year: "2026",
      stream: "Class 12 Science",
      highlight: "99 in Chemistry • 98 in Physics",
    },
    {
      id: "t3",
      name: "Rohan Patil",
      score: "97.2%",
      exam: "Class 12 Commerce",
      year: "2026",
      stream: "Class 12 Commerce",
      highlight: "100 in Accountancy • 97 in Economics",
    },
    {
      id: "t4",
      name: "Sneha Deshpande",
      score: "96.8%",
      exam: "Class 10 ICSE",
      year: "2025",
      stream: "Class 10",
      highlight: "99 in Mathematics • 97 in English",
    },
    {
      id: "t5",
      name: "Kabir Verma",
      score: "96.4%",
      exam: "Class 12 Science",
      year: "2025",
      stream: "Class 12 Science",
      highlight: "99 in Mathematics • 96 in Physics",
    },
    {
      id: "t6",
      name: "Diya Gokhale",
      score: "96.0%",
      exam: "Class 12 Commerce",
      year: "2025",
      stream: "Class 12 Commerce",
      highlight: "98 in Business Studies • 97 in Accounts",
    },
  ] as TopperRecord[],
  achievements: [
    {
      id: "a1",
      title: "City Top 5 Rankers",
      metric: "4 Students",
      description: "Featured in city merit lists across Class 10 and 12 Board examinations.",
      year: "2026",
    },
    {
      id: "a2",
      title: "Average Score Improvement",
      metric: "+18.5%",
      description: "Measured rise from initial diagnostic assessment to final board percentage.",
      year: "2025-26",
    },
    {
      id: "a3",
      title: "Best Academic Mentorship Award",
      metric: "District Honor",
      description: "Recognized for ethical coaching standards and transparent parent communication.",
      year: "2025",
    },
  ] as AchievementItem[],
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Interactive Smart Classroom",
    category: "Classrooms",
    caption: "Concept-first lecture sessions with digital board visuals and structured note-taking.",
    image: "/images/gallery-classroom.jpg",
  },
  {
    id: "g2",
    title: "Practical Science Demonstrations",
    category: "Activities",
    caption: "Guided physics and chemistry experiments that turn textbook theory into clear understanding.",
    image: "/images/gallery-science.jpg",
  },
  {
    id: "g3",
    title: "Supervised Reading Hall",
    category: "Classrooms",
    caption: "A calm, distraction-free study room open to students for pre-board self-revision.",
    image: "/images/gallery-library.jpg",
  },
  {
    id: "g4",
    title: "Annual Excellence Awards",
    category: "Events",
    caption: "Celebrating board toppers, most-improved learners, and proud families each summer.",
    image: "/images/gallery-awards.jpg",
  },
  {
    id: "g5",
    title: "Weekend Doubt-Solving Clinics",
    category: "Activities",
    caption: "Small-group collaborative workshops tackling tough numericals and exam strategy.",
    image: "/images/gallery-workshop.jpg",
  },
  {
    id: "g6",
    title: "Teachers' Day Celebration",
    category: "Events",
    caption: "Warm moments shared by students and mentors building a supportive learning community.",
    image: "/images/gallery-event.jpg",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "tm1",
    name: "Aarav Kulkarni",
    role: "Class 10 Topper (98.4%)",
    context: "CBSE Board 2026",
    quote:
      "Before joining Mihir Academy, Trigonometry and Electricity used to overwhelm me. Weekly tests and Saturday doubt sessions made every chapter feel manageable. I never felt anxious entering my board exam hall.",
    rating: 5,
    type: "Student",
  },
  {
    id: "tm2",
    name: "Mrs. Sunita Joshi",
    role: "Parent of Meera (97.6%)",
    context: "Class 12 Science",
    quote:
      "What sets this institute apart is honesty and care. We received regular attendance updates and clear monthly feedback from Dr. Mehta and Ananya Ma'am. My daughter grew both in marks and in self-belief.",
    rating: 5,
    type: "Parent",
  },
  {
    id: "tm3",
    name: "Rohan Patil",
    role: "Class 12 Commerce (97.2%)",
    context: "Accountancy Centum (100/100)",
    quote:
      "Vikram Sir taught Accountancy like a real practitioner rather than a textbook reader. His step-by-step balance sheet workshops and mock paper reviews helped me score a perfect 100 in Boards.",
    rating: 5,
    type: "Student",
  },
  {
    id: "tm4",
    name: "Mr. Arvind Deshpande",
    role: "Parent of Sneha (96.8%)",
    context: "Class 10 ICSE",
    quote:
      "Small batch size truly makes a difference. Teachers actually know every child's pace and weak areas. Sending both our children to Mihir Academy has been one of our best academic decisions.",
    rating: 5,
    type: "Parent",
  },
];
