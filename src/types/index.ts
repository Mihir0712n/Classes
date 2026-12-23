export type DifficultyLevel = "Easy" | "Medium" | "Hard";

export type QuestionGenerationMode = "AI" | "Bank" | "Hybrid";

export type AptitudeCategoryId =
  | "quantitative-aptitude"
  | "logical-reasoning"
  | "verbal-ability"
  | "foundation-mathematics"
  | "programming-aptitude"
  | "competitive-prep";

export interface CategoryItem {
  id: AptitudeCategoryId;
  name: string;
  shortName: string;
  description: string;
  enabled: boolean;
  iconName: "calculator" | "brain" | "book-open" | "sigma" | "code" | "trophy";
  color: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  category: string;
  badge: string;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  eligibility: string;
  fees: string;
  schedule: string;
  batchSize: string;
  mode: "Offline" | "Online" | "Hybrid";
  active: boolean;
  popular: boolean;
  aptitudeCategoryId?: AptitudeCategoryId;
  highlights: string[];
  syllabus: {
    module: string;
    topics: string[];
  }[];
  image?: string;
}

export interface Question {
  id: string;
  categoryId: AptitudeCategoryId;
  categoryName: string;
  difficulty: DifficultyLevel;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  source: "Bank" | "AI";
  createdAt: string;
}

export interface TestConfig {
  categoryId: AptitudeCategoryId | "mixed";
  difficulty: DifficultyLevel;
  questionCount: 10 | 20 | 30;
  durationMinutes: number;
  mode: QuestionGenerationMode;
  studentName?: string;
  studentEmail?: string;
  studentPhone?: string;
}

export interface AttemptAnswerState {
  selectedIndex: number | null;
  markedForReview: boolean;
  visited: boolean;
}

export interface CategoryPerformance {
  categoryId: AptitudeCategoryId;
  categoryName: string;
  total: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  accuracy: number;
}

export interface TestAttempt {
  id: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  categoryId: AptitudeCategoryId | "mixed";
  categoryLabel: string;
  difficulty: DifficultyLevel;
  mode: QuestionGenerationMode;
  totalQuestions: number;
  durationMinutes: number;
  timeTakenSeconds: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  score: number;
  percentage: number;
  submittedAt: string;
  autoSubmitted: boolean;
  questions: Question[];
  answers: Record<string, AttemptAnswerState>;
  categoryBreakdown: CategoryPerformance[];
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  aiAnalysisSummary: string;
}

export type EnquiryStatus = "New" | "Contacted" | "Enrolled" | "Closed";

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  courseInterest: string;
  message: string;
  source: "Contact Form" | "Course Enquiry" | "Test Result Follow-up";
  status: EnquiryStatus;
  createdAt: string;
  attemptId?: string;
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

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  context: string;
  quote: string;
  rating: number;
  type: "Student" | "Parent";
}

export interface Achievement {
  id: string;
  title: string;
  metric: string;
  description: string;
  year: string;
  studentName?: string;
  exam?: string;
}

export interface TopperStory {
  id: string;
  name: string;
  score: string;
  exam: string;
  year: string;
  category: string;
  quote: string;
  highlight: string;
}

export interface AIConfigSettings {
  provider: "OpenAI" | "Azure OpenAI" | "Anthropic (Planned)";
  model: string;
  temperature: number;
  defaultDifficulty: DifficultyLevel;
  defaultAIQuestionCount: number;
  hybridAIRatio: number;
  systemPrompt: string;
  apiKeyConfigured: boolean;
  maskedKeyHint: string;
  demoSimulationEnabled: boolean;
}

export interface TestAdminSettings {
  defaultDurationMinutes: number;
  allowedQuestionCounts: (10 | 20 | 30)[];
  allowedModes: QuestionGenerationMode[];
  defaultMode: QuestionGenerationMode;
  negativeMarking: boolean;
  negativeMarkValue: number;
  autoSubmitOnTimeout: boolean;
  showInstantExplanationInReview: boolean;
}

export interface AIGenerationLog {
  id: string;
  timestamp: string;
  category: string;
  difficulty: DifficultyLevel;
  mode: QuestionGenerationMode;
  requestedCount: number;
  generatedCount: number;
  latencyMs: number;
  status: "Simulated" | "Success" | "Fallback";
  model: string;
}

export interface WebsiteContent {
  instituteName: string;
  shortName: string;
  tagline: string;
  foundedYear: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroDescription: string;
  aboutIntro: string;
  aboutSecondary: string;
  mission: string;
  vision: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  addressLine1: string;
  addressLine2: string;
  hours: string;
  stats: {
    value: string;
    label: string;
    detail: string;
  }[];
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
}

export interface AdminProfile {
  name: string;
  email: string;
  role: string;
  lastLogin: string;
}

export interface DemoStoreState {
  courses: Course[];
  categories: CategoryItem[];
  questions: Question[];
  attempts: TestAttempt[];
  enquiries: Enquiry[];
  testimonials: Testimonial[];
  achievements: Achievement[];
  aiConfig: AIConfigSettings;
  testSettings: TestAdminSettings;
  aiLogs: AIGenerationLog[];
  website: WebsiteContent;
  adminProfile: AdminProfile;
}
