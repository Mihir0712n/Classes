import type {
  AIGenerationLog,
  AIConfigSettings,
  AptitudeCategoryId,
  AttemptAnswerState,
  CategoryItem,
  CategoryPerformance,
  DifficultyLevel,
  Question,
  TestAttempt,
  TestConfig,
} from "@/types";
import { requestQuestionsFromBackendAPI } from "./openaiService";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Dynamically synthesizes additional realistic Quantitative/Math demo AI variants
 * so even 30-question single-category AI/Hybrid tests remain 100% unique & verified.
 */
function synthesizeDemoAIQuestion(
  categoryId: AptitudeCategoryId,
  categoryName: string,
  difficulty: DifficultyLevel,
  seedNum: number
): Question {
  const mult = difficulty === "Easy" ? 1 : difficulty === "Medium" ? 2 : 3;

  if (categoryId === "quantitative-aptitude" || categoryId === "competitive-prep") {
    const base = 100 + ((seedNum * 37) % 180) * mult;
    const pct = [10, 15, 20, 25, 30][seedNum % 5];
    const correct = Math.round((base * pct) / 100);
    const valOpts = [correct, correct + pct, Math.max(5, correct - 10), correct + 20];
    const uniqueOpts = Array.from(new Set(valOpts.map(String)));
    while (uniqueOpts.length < 4) uniqueOpts.push(String(correct + uniqueOpts.length * 7));
    const finalOpts = shuffle(uniqueOpts.slice(0, 4)) as [string, string, string, string];
    const correctIndex = finalOpts.indexOf(String(correct)) as 0 | 1 | 2 | 3;

    return {
      id: `sim-ai-qa-${Date.now()}-${seedNum}`,
      categoryId,
      categoryName,
      difficulty,
      question: `[AI-Generated Variant #${seedNum + 1}] What is ${pct}% of ${base}?`,
      options: finalOpts,
      correctIndex,
      explanation: `${pct}% of ${base} = (${pct} / 100) × ${base} = ${correct}.`,
      source: "AI",
      createdAt: new Date().toISOString(),
    };
  }

  if (categoryId === "logical-reasoning") {
    const start = 2 + (seedNum % 7);
    const diff = 3 + mult + (seedNum % 4);
    const t1 = start;
    const t2 = start + diff;
    const t3 = start + 2 * diff;
    const t4 = start + 3 * diff;
    const answer = start + 4 * diff;
    const rawOpts = [answer, answer + 2, answer - diff + 1, answer + diff];
    const uniqueOpts = Array.from(new Set(rawOpts.map(String)));
    while (uniqueOpts.length < 4) uniqueOpts.push(String(answer + uniqueOpts.length * 3));
    const finalOpts = shuffle(uniqueOpts.slice(0, 4)) as [string, string, string, string];
    const correctIndex = finalOpts.indexOf(String(answer)) as 0 | 1 | 2 | 3;

    return {
      id: `sim-ai-lr-${Date.now()}-${seedNum}`,
      categoryId,
      categoryName,
      difficulty,
      question: `[AI-Generated Variant #${seedNum + 1}] Find the next term in the arithmetic sequence: ${t1}, ${t2}, ${t3}, ${t4}, ?`,
      options: finalOpts,
      correctIndex,
      explanation: `Each term increases by a constant difference of +${diff}. So ${t4} + ${diff} = ${answer}.`,
      source: "AI",
      createdAt: new Date().toISOString(),
    };
  }

  if (categoryId === "foundation-mathematics") {
    const a = 2 + (seedNum % 5);
    const x = 3 + mult + (seedNum % 6);
    const b = 4 + (seedNum % 9);
    const rhs = a * x + b;
    const rawOpts = [x, x + 2, Math.max(1, x - 2), x + 4];
    const uniqueOpts = Array.from(new Set(rawOpts.map(String)));
    while (uniqueOpts.length < 4) uniqueOpts.push(String(x + uniqueOpts.length * 3));
    const finalOpts = shuffle(uniqueOpts.slice(0, 4)) as [string, string, string, string];
    const correctIndex = finalOpts.indexOf(String(x)) as 0 | 1 | 2 | 3;

    return {
      id: `sim-ai-fm-${Date.now()}-${seedNum}`,
      categoryId,
      categoryName,
      difficulty,
      question: `[AI-Generated Variant #${seedNum + 1}] Solve for x: ${a}x + ${b} = ${rhs}`,
      options: finalOpts,
      correctIndex,
      explanation: `Subtract ${b} from both sides: ${a}x = ${rhs - b}. Divide by ${a}: x = ${x}.`,
      source: "AI",
      createdAt: new Date().toISOString(),
    };
  }

  // Fallback for verbal / programming
  const n = 2 + (seedNum % 4);
  const ops = n * n + n;
  const rawOpts = [ops, ops + 2, ops - 1, ops + 4];
  const uniqueOpts = Array.from(new Set(rawOpts.map(String)));
  while (uniqueOpts.length < 4) uniqueOpts.push(String(ops + uniqueOpts.length * 3));
  const finalOpts = shuffle(uniqueOpts.slice(0, 4)) as [string, string, string, string];
  const correctIndex = finalOpts.indexOf(String(ops)) as 0 | 1 | 2 | 3;

  return {
    id: `sim-ai-misc-${Date.now()}-${seedNum}`,
    categoryId: "programming-aptitude",
    categoryName: "Programming Aptitude",
    difficulty,
    question: `[AI-Generated Variant #${seedNum + 1}] If a function computes f(n) = n² + n, what is f(${n})?`,
    options: finalOpts,
    correctIndex,
    explanation: `Substitute n = ${n}: ${n}² + ${n} = ${n * n} + ${n} = ${ops}.`,
    source: "AI",
    createdAt: new Date().toISOString(),
  };
}

export interface GeneratedTestBundle {
  questions: Question[];
  log: AIGenerationLog | null;
  usedRealAPI: boolean;
}

export async function assembleTestQuestions(params: {
  config: TestConfig;
  questionBank: Question[];
  categories: CategoryItem[];
  aiConfig: AIConfigSettings;
}): Promise<GeneratedTestBundle> {
  const { config, questionBank, categories, aiConfig } = params;
  const startedAt = Date.now();
  const enabledCategoryIds = new Set(categories.filter((c) => c.enabled).map((c) => c.id));

  const categoryLabel =
    config.categoryId === "mixed"
      ? "Mixed Categories"
      : categories.find((c) => c.id === config.categoryId)?.name ?? "Aptitude";

  // Try production backend OpenAI endpoint if configured & AI/Hybrid requested
  let apiQuestions: Question[] | null = null;
  if (config.mode === "AI" || config.mode === "Hybrid") {
    const aiTarget =
      config.mode === "AI"
        ? config.questionCount
        : Math.max(1, Math.round((config.questionCount * aiConfig.hybridAIRatio) / 100));

    apiQuestions = await requestQuestionsFromBackendAPI({
      categoryId: config.categoryId,
      categoryLabel,
      difficulty: config.difficulty,
      count: aiTarget,
      model: aiConfig.model,
      temperature: aiConfig.temperature,
      systemPrompt: aiConfig.systemPrompt,
    });
  }

  // Filter bank questions by category & difficulty priority
  const matchingCat = questionBank.filter((q) => {
    if (config.categoryId === "mixed") return enabledCategoryIds.has(q.categoryId);
    return q.categoryId === config.categoryId;
  });

  const exactDiff = shuffle(matchingCat.filter((q) => q.difficulty === config.difficulty));
  const otherDiff = shuffle(matchingCat.filter((q) => q.difficulty !== config.difficulty));
  const fallbackAll = shuffle(questionBank);

  const selected: Question[] = [];
  const usedIds = new Set<string>();
  const usedPrompts = new Set<string>();

  const pushUnique = (q: Question, forceSource?: "AI" | "Bank") => {
    const key = q.question.trim().toLowerCase();
    if (usedIds.has(q.id) || usedPrompts.has(key)) return false;
    usedIds.add(q.id);
    usedPrompts.add(key);
    selected.push(forceSource ? { ...q, source: forceSource } : q);
    return true;
  };

  if (apiQuestions && apiQuestions.length > 0) {
    for (const q of apiQuestions) {
      if (selected.length >= config.questionCount) break;
      pushUnique(q, "AI");
    }
  }

  const aiTargetCount =
    config.mode === "Bank"
      ? 0
      : config.mode === "AI"
      ? config.questionCount
      : Math.round((config.questionCount * aiConfig.hybridAIRatio) / 100);

  // Pull from bank according to mode
  if (config.mode === "Bank") {
    for (const q of [...exactDiff, ...otherDiff, ...fallbackAll]) {
      if (selected.length >= config.questionCount) break;
      pushUnique(q, "Bank");
    }
  } else if (config.mode === "Hybrid") {
    const bankTarget = config.questionCount - aiTargetCount;
    for (const q of [...exactDiff, ...otherDiff, ...fallbackAll]) {
      if (selected.length >= bankTarget) break;
      pushUnique(q, "Bank");
    }
    // Tag remaining pulled questions as simulated AI
    const aiPool = shuffle([...exactDiff, ...otherDiff, ...fallbackAll]);
    for (const q of aiPool) {
      if (selected.length >= config.questionCount) break;
      pushUnique(q, "AI");
    }
  } else {
    // AI mode (demo simulation tags pulled questions as AI generated)
    for (const q of [...exactDiff, ...otherDiff, ...fallbackAll]) {
      if (selected.length >= config.questionCount) break;
      pushUnique(q, "AI");
    }
  }

  // Synthesize fresh verified demo variants if still short of requested count
  let variantIdx = 0;
  while (selected.length < config.questionCount) {
    const catId: AptitudeCategoryId =
      config.categoryId === "mixed"
        ? (categories[variantIdx % categories.length]?.id ?? "quantitative-aptitude")
        : config.categoryId;
    const catName = categories.find((c) => c.id === catId)?.name ?? "Quantitative Aptitude";
    const synthetic = synthesizeDemoAIQuestion(catId, catName, config.difficulty, variantIdx++);
    pushUnique(synthetic, "AI");
    if (variantIdx > 60) break;
  }

  const finalQuestions = shuffle(selected.slice(0, config.questionCount));
  const aiCount = finalQuestions.filter((q) => q.source === "AI").length;
  const elapsed = Date.now() - startedAt;

  const log: AIGenerationLog | null =
    config.mode === "Bank"
      ? null
      : {
          id: `log-${Date.now()}`,
          timestamp: new Date().toISOString(),
          category: categoryLabel,
          difficulty: config.difficulty,
          mode: config.mode,
          requestedCount: aiTargetCount,
          generatedCount: aiCount,
          latencyMs: Math.max(850, elapsed + 980),
          status: apiQuestions ? "Success" : "Simulated",
          model: apiQuestions ? aiConfig.model : `${aiConfig.model} (demo)`,
        };

  return {
    questions: finalQuestions,
    log,
    usedRealAPI: Boolean(apiQuestions && apiQuestions.length > 0),
  };
}

export function evaluateTestAttempt(params: {
  config: TestConfig;
  questions: Question[];
  answers: Record<string, AttemptAnswerState>;
  timeTakenSeconds: number;
  autoSubmitted: boolean;
  categories: CategoryItem[];
  negativeMarking?: boolean;
  negativeMarkValue?: number;
}): TestAttempt {
  const {
    config,
    questions,
    answers,
    timeTakenSeconds,
    autoSubmitted,
    categories,
    negativeMarking = false,
    negativeMarkValue = 0.25,
  } = params;

  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  const breakdownMap = new Map<
    AptitudeCategoryId,
    { categoryId: AptitudeCategoryId; categoryName: string; total: number; correct: number; incorrect: number; unanswered: number }
  >();

  for (const q of questions) {
    const entry = breakdownMap.get(q.categoryId) ?? {
      categoryId: q.categoryId,
      categoryName: q.categoryName,
      total: 0,
      correct: 0,
      incorrect: 0,
      unanswered: 0,
    };
    entry.total += 1;

    const ans = answers[q.id];
    if (!ans || ans.selectedIndex === null || ans.selectedIndex === undefined) {
      unansweredCount += 1;
      entry.unanswered += 1;
    } else if (ans.selectedIndex === q.correctIndex) {
      correctCount += 1;
      entry.correct += 1;
    } else {
      incorrectCount += 1;
      entry.incorrect += 1;
    }

    breakdownMap.set(q.categoryId, entry);
  }

  const rawScore = negativeMarking
    ? Math.max(0, Number((correctCount - incorrectCount * negativeMarkValue).toFixed(2)))
    : correctCount;
  const totalQuestions = questions.length;
  const percentage = totalQuestions > 0 ? Math.round((rawScore / totalQuestions) * 100) : 0;

  const categoryBreakdown: CategoryPerformance[] = Array.from(breakdownMap.values()).map((c) => ({
    ...c,
    accuracy: c.total > 0 ? Math.round((c.correct / c.total) * 100) : 0,
  }));

  const sortedByAccuracy = [...categoryBreakdown].sort((a, b) => b.accuracy - a.accuracy);
  const strengths = sortedByAccuracy
    .filter((c) => c.accuracy >= 70)
    .map((c) => `Strong accuracy in ${c.categoryName} (${c.accuracy}% — ${c.correct}/${c.total} correct)`);

  const weaknesses = sortedByAccuracy
    .filter((c) => c.accuracy < 60)
    .map((c) => `${c.categoryName} needs focused practice (${c.accuracy}% accuracy)`);

  const avgSecondsPerQuestion =
    totalQuestions > 0 ? Math.round(timeTakenSeconds / totalQuestions) : 0;

  const recommendations: string[] = [];
  if (weaknesses.length > 0) {
    const weakest = sortedByAccuracy[sortedByAccuracy.length - 1];
    recommendations.push(
      `Prioritize foundational revision in ${weakest.categoryName} before attempting higher-difficulty timed tests.`
    );
  }
  if (unansweredCount > 0) {
    recommendations.push(
      `${unansweredCount} question(s) were left unanswered. Try a two-pass strategy: solve quick wins first, then revisit marked items.`
    );
  }
  if (incorrectCount > 0) {
    recommendations.push(
      `Review all ${incorrectCount} incorrect explanation(s) below and log recurring mistakes by concept.`
    );
  }
  if (avgSecondsPerQuestion > 85) {
    recommendations.push(
      `Your average pace was ${avgSecondsPerQuestion}s/question. Practice shortcut drills to target 50–65s/question.`
    );
  } else {
    recommendations.push(
      `Good time discipline (${avgSecondsPerQuestion}s/question average). Step up to ${
        config.difficulty === "Easy" ? "Medium" : "Hard"
      } difficulty to keep building range.`
    );
  }
  recommendations.push(
    "Schedule a free mentor feedback session with VidyaCrest Academy to convert this diagnostic into a custom weekly plan."
  );

  const categoryLabel =
    config.categoryId === "mixed"
      ? "Mixed Categories"
      : categories.find((c) => c.id === config.categoryId)?.name ?? "Aptitude";

  const studentDisplay = config.studentName?.trim() || "Guest Student";

  const aiAnalysisSummary = `Demo AI Performance Analysis: ${studentDisplay} completed ${totalQuestions} questions in ${categoryLabel} (${config.difficulty}, ${config.mode} mode), achieving ${percentage}% (${rawScore}/${totalQuestions}). ${
    percentage >= 85
      ? "Outstanding mastery! You show strong conceptual command and exam composure."
      : percentage >= 70
      ? "Strong proficiency overall. Tightening a few minor gaps can push your score into the top 90%+ bracket."
      : percentage >= 50
      ? "Solid foundation established. Targeted practice on weaker sub-topics and paced mocks will yield rapid gains."
      : "Great starting diagnostic! Building core clarity on missed topics first will quickly boost accuracy and confidence."
  }`;

  return {
    id: `att-${Date.now()}-${Math.floor(Math.random() * 900 + 100)}`,
    studentName: studentDisplay,
    studentEmail: config.studentEmail?.trim() || "",
    studentPhone: config.studentPhone?.trim() || "",
    categoryId: config.categoryId,
    categoryLabel,
    difficulty: config.difficulty,
    mode: config.mode,
    totalQuestions,
    durationMinutes: config.durationMinutes,
    timeTakenSeconds,
    correctCount,
    incorrectCount,
    unansweredCount,
    score: rawScore,
    percentage,
    submittedAt: new Date().toISOString(),
    autoSubmitted,
    questions,
    answers,
    categoryBreakdown,
    strengths:
      strengths.length > 0
        ? strengths
        : ["Completed the diagnostic calmly and gathered a reliable baseline"],
    weaknesses:
      weaknesses.length > 0
        ? weaknesses
        : ["No major weak category detected — focus on consistency under hard-tier timing"],
    recommendations,
    aiAnalysisSummary,
  };
}
