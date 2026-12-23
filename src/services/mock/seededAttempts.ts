import type { TestAttempt } from "@/types";
import { SEED_QUESTIONS } from "./questionBank";

function buildSeededAttempt(params: {
  id: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  categoryId: TestAttempt["categoryId"];
  categoryLabel: string;
  difficulty: TestAttempt["difficulty"];
  mode: TestAttempt["mode"];
  hoursAgo: number;
  timeTakenSeconds: number;
  correctIndices: number[];
  skippedIndices?: number[];
}): TestAttempt {
  const pool =
    params.categoryId === "mixed"
      ? SEED_QUESTIONS.slice(0, 10)
      : SEED_QUESTIONS.filter((q) => q.categoryId === params.categoryId).slice(0, 10);

  const questions = pool.length >= 10 ? pool : SEED_QUESTIONS.slice(0, 10);
  const answers: TestAttempt["answers"] = {};
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  const byCat = new Map<
    string,
    { categoryId: TestAttempt["categoryId"] & string; categoryName: string; total: number; correct: number; incorrect: number; unanswered: number }
  >();

  questions.forEach((q, idx) => {
    const existing = byCat.get(q.categoryId) ?? {
      categoryId: q.categoryId,
      categoryName: q.categoryName,
      total: 0,
      correct: 0,
      incorrect: 0,
      unanswered: 0,
    };
    existing.total += 1;

    if (params.skippedIndices?.includes(idx)) {
      answers[q.id] = { selectedIndex: null, markedForReview: false, visited: true };
      unansweredCount += 1;
      existing.unanswered += 1;
    } else if (params.correctIndices.includes(idx)) {
      answers[q.id] = { selectedIndex: q.correctIndex, markedForReview: false, visited: true };
      correctCount += 1;
      existing.correct += 1;
    } else {
      const wrongIdx = (q.correctIndex + 1) % 4;
      answers[q.id] = { selectedIndex: wrongIdx, markedForReview: idx % 4 === 0, visited: true };
      incorrectCount += 1;
      existing.incorrect += 1;
    }
    byCat.set(q.categoryId, existing);
  });

  const totalQuestions = questions.length;
  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const categoryBreakdown = Array.from(byCat.values()).map((c) => ({
    ...c,
    categoryId: c.categoryId as TestAttempt["questions"][number]["categoryId"],
    accuracy: c.total > 0 ? Math.round((c.correct / c.total) * 100) : 0,
  }));

  const strengths = categoryBreakdown
    .filter((c) => c.accuracy >= 70)
    .map((c) => `${c.categoryName} (${c.accuracy}% accuracy)`);
  const weaknesses = categoryBreakdown
    .filter((c) => c.accuracy < 60)
    .map((c) => `${c.categoryName} (${c.accuracy}% accuracy — needs focused revision)`);

  return {
    id: params.id,
    studentName: params.studentName,
    studentEmail: params.studentEmail,
    studentPhone: params.studentPhone,
    categoryId: params.categoryId,
    categoryLabel: params.categoryLabel,
    difficulty: params.difficulty,
    mode: params.mode,
    totalQuestions,
    durationMinutes: 15,
    timeTakenSeconds: params.timeTakenSeconds,
    correctCount,
    incorrectCount,
    unansweredCount,
    score: correctCount,
    percentage,
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * params.hoursAgo).toISOString(),
    autoSubmitted: false,
    questions,
    answers,
    categoryBreakdown,
    strengths: strengths.length > 0 ? strengths : ["Consistent pacing across sections"],
    weaknesses:
      weaknesses.length > 0
        ? weaknesses
        : ["No critical weak areas detected — focus on hard-tier speed drills"],
    recommendations: [
      `Review the ${incorrectCount} missed question(s) and note the underlying formula or pattern.`,
      `Practice timed 10-question sprints in ${params.categoryLabel} at ${params.difficulty === "Hard" ? "Hard" : "Medium–Hard"} difficulty.`,
      "Book a complimentary mentor counseling call to turn this diagnostic into a weekly study plan.",
    ],
    aiAnalysisSummary: `Demo AI Summary: ${params.studentName} scored ${percentage}% (${correctCount}/${totalQuestions}) on ${params.categoryLabel} (${params.difficulty}). Accuracy and pacing indicate ${
      percentage >= 80
        ? "strong readiness for advanced mock tests."
        : percentage >= 60
        ? "solid fundamentals with room to sharpen speed and eliminate careless errors."
        : "an opportunity to reinforce core concepts before attempting timed full-length exams."
    }`,
  };
}

export const SEED_ATTEMPTS: TestAttempt[] = [
  buildSeededAttempt({
    id: "att-demo-1001",
    studentName: "Aarav Kulkarni",
    studentEmail: "aarav.k@example.com",
    studentPhone: "+91 98220 12345",
    categoryId: "quantitative-aptitude",
    categoryLabel: "Quantitative Aptitude",
    difficulty: "Medium",
    mode: "Hybrid",
    hoursAgo: 4,
    timeTakenSeconds: 612,
    correctIndices: [0, 1, 2, 3, 4, 5, 6, 7, 8],
  }),
  buildSeededAttempt({
    id: "att-demo-1002",
    studentName: "Arjun Malhotra",
    studentEmail: "arjun.m@example.com",
    studentPhone: "+91 91234 55678",
    categoryId: "mixed",
    categoryLabel: "Mixed Categories",
    difficulty: "Medium",
    mode: "AI",
    hoursAgo: 14,
    timeTakenSeconds: 784,
    correctIndices: [0, 1, 2, 3, 4, 5, 6],
    skippedIndices: [9],
  }),
  buildSeededAttempt({
    id: "att-demo-1003",
    studentName: "Meera Joshi",
    studentEmail: "meera.j@example.com",
    studentPhone: "+91 97600 44129",
    categoryId: "logical-reasoning",
    categoryLabel: "Logical Reasoning",
    difficulty: "Hard",
    mode: "Hybrid",
    hoursAgo: 28,
    timeTakenSeconds: 695,
    correctIndices: [0, 1, 2, 3, 4, 5, 6, 7],
  }),
  buildSeededAttempt({
    id: "att-demo-1004",
    studentName: "Neha Iyer",
    studentEmail: "neha.iyer@example.com",
    studentPhone: "+91 99100 77823",
    categoryId: "verbal-ability",
    categoryLabel: "Verbal Ability",
    difficulty: "Easy",
    mode: "Bank",
    hoursAgo: 52,
    timeTakenSeconds: 482,
    correctIndices: [0, 1, 2, 3, 4, 5, 6, 7],
    skippedIndices: [8],
  }),
  buildSeededAttempt({
    id: "att-demo-1005",
    studentName: "Rohan Patil",
    studentEmail: "rohan.p@example.com",
    studentPhone: "+91 98501 23490",
    categoryId: "programming-aptitude",
    categoryLabel: "Programming Aptitude",
    difficulty: "Hard",
    mode: "AI",
    hoursAgo: 76,
    timeTakenSeconds: 810,
    correctIndices: [0, 1, 2, 3, 4, 6],
    skippedIndices: [9],
  }),
  buildSeededAttempt({
    id: "att-demo-1006",
    studentName: "Tanvi Kulkarni",
    studentEmail: "tanvi.k@example.com",
    studentPhone: "+91 98451 66702",
    categoryId: "foundation-mathematics",
    categoryLabel: "Foundation Mathematics",
    difficulty: "Medium",
    mode: "Bank",
    hoursAgo: 108,
    timeTakenSeconds: 650,
    correctIndices: [0, 1, 2, 3, 5],
    skippedIndices: [8, 9],
  }),
];
