"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
  Database,
  Eraser,
  Flag,
  Layers,
  LayoutGrid,
  Loader2,
  Play,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { DemoBadge } from "@/components/common/DemoBadge";
import { CategoryIcon } from "@/components/common/CategoryIcon";
import { useDemoData } from "@/components/common/DemoDataProvider";
import {
  assembleTestQuestions,
  evaluateTestAttempt,
} from "@/services/ai/questionGenerator";
import type {
  AptitudeCategoryId,
  AttemptAnswerState,
  DifficultyLevel,
  Question,
  QuestionGenerationMode,
  TestConfig,
} from "@/types";
import { cn, formatDuration } from "@/lib/utils";

type TestPhase = "setup" | "generating" | "active";

const OPTION_LABELS = ["A", "B", "C", "D"] as const;

const GEN_STEPS = [
  "Analyzing selected category & difficulty profile",
  "Generating structured MCQ candidates (demo simulation)",
  "Validating four unique options & answer keys",
  "Deduplicating prompts & balancing topic mix",
  "Launching examination environment",
];

function AptitudeTestInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { state, addAttempt, addAILog } = useDemoData();

  const enabledCategories = useMemo(
    () => state.categories.filter((c) => c.enabled),
    [state.categories]
  );

  const paramCategory = searchParams.get("category") as AptitudeCategoryId | null;

  // Config state
  const [phase, setPhase] = useState<TestPhase>("setup");
  const [categoryId, setCategoryId] = useState<AptitudeCategoryId | "mixed">(
    paramCategory && enabledCategories.some((c) => c.id === paramCategory)
      ? paramCategory
      : "mixed"
  );
  const [difficulty, setDifficulty] = useState<DifficultyLevel>("Medium");
  const [questionCount, setQuestionCount] = useState<10 | 20 | 30>(10);
  const [durationMinutes, setDurationMinutes] = useState<number>(
    state.testSettings.defaultDurationMinutes || 15
  );
  const [mode, setMode] = useState<QuestionGenerationMode>(
    state.testSettings.defaultMode || "Hybrid"
  );
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studentPhone, setStudentPhone] = useState("");

  // Generation animation
  const [genStepIdx, setGenStepIdx] = useState(0);

  // Active exam state
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, AttemptAnswerState>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(900);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const startedAtRef = useRef<number>(Date.now());
  const activeConfigRef = useRef<TestConfig | null>(null);
  const autoSubmittedRef = useRef(false);

  const finalizeAndSubmit = useCallback(
    (autoSubmitted = false) => {
      if (isSubmitting || !activeConfigRef.current || questions.length === 0) return;
      setIsSubmitting(true);
      const elapsed = Math.min(
        activeConfigRef.current.durationMinutes * 60,
        Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000))
      );

      const attempt = evaluateTestAttempt({
        config: activeConfigRef.current,
        questions,
        answers,
        timeTakenSeconds: elapsed,
        autoSubmitted,
        categories: state.categories,
        negativeMarking: state.testSettings.negativeMarking,
        negativeMarkValue: state.testSettings.negativeMarkValue,
      });

      addAttempt(attempt);
      router.push(`/results/${attempt.id}`);
    },
    [
      isSubmitting,
      questions,
      answers,
      state.categories,
      state.testSettings.negativeMarking,
      state.testSettings.negativeMarkValue,
      addAttempt,
      router,
    ]
  );

  // Countdown timer during active test
  useEffect(() => {
    if (phase !== "active") return;
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          if (!autoSubmittedRef.current) {
            autoSubmittedRef.current = true;
            window.setTimeout(() => finalizeAndSubmit(true), 0);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [phase, finalizeAndSubmit]);

  // Mark current question as visited
  useEffect(() => {
    if (phase !== "active" || !questions[currentIdx]) return;
    const qId = questions[currentIdx].id;
    setAnswers((prev) => {
      const existing = prev[qId];
      if (existing?.visited) return prev;
      return {
        ...prev,
        [qId]: {
          selectedIndex: existing?.selectedIndex ?? null,
          markedForReview: existing?.markedForReview ?? false,
          visited: true,
        },
      };
    });
  }, [phase, currentIdx, questions]);

  // Keyboard shortcuts during exam
  useEffect(() => {
    if (phase !== "active" || submitModalOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      const q = questions[currentIdx];
      if (!q) return;

      if (e.key === "ArrowRight") {
        setCurrentIdx((i) => Math.min(questions.length - 1, i + 1));
      } else if (e.key === "ArrowLeft") {
        setCurrentIdx((i) => Math.max(0, i - 1));
      } else {
        const keyMap: Record<string, number> = {
          "1": 0,
          "2": 1,
          "3": 2,
          "4": 3,
          a: 0,
          b: 1,
          c: 2,
          d: 3,
        };
        const mapped = keyMap[e.key.toLowerCase()];
        if (mapped !== undefined) {
          setAnswers((prev) => ({
            ...prev,
            [q.id]: {
              selectedIndex: mapped,
              markedForReview: prev[q.id]?.markedForReview ?? false,
              visited: true,
            },
          }));
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [phase, submitModalOpen, questions, currentIdx]);

  const handleStartTest = async () => {
    const config: TestConfig = {
      categoryId,
      difficulty,
      questionCount,
      durationMinutes,
      mode,
      studentName: studentName.trim(),
      studentEmail: studentEmail.trim(),
      studentPhone: studentPhone.trim(),
    };
    activeConfigRef.current = config;
    autoSubmittedRef.current = false;
    setPhase("generating");
    setGenStepIdx(0);

    // Smooth demo loading steps
    const stepTimer = window.setInterval(() => {
      setGenStepIdx((prev) => Math.min(GEN_STEPS.length - 1, prev + 1));
    }, 340);

    const [bundle] = await Promise.all([
      assembleTestQuestions({
        config,
        questionBank: state.questions,
        categories: state.categories,
        aiConfig: state.aiConfig,
      }),
      new Promise((resolve) => setTimeout(resolve, mode === "Bank" ? 950 : 1850)),
    ]);

    window.clearInterval(stepTimer);
    if (bundle.log) {
      addAILog(bundle.log);
    }

    const initAnswers: Record<string, AttemptAnswerState> = {};
    bundle.questions.forEach((q, idx) => {
      initAnswers[q.id] = {
        selectedIndex: null,
        markedForReview: false,
        visited: idx === 0,
      };
    });

    setQuestions(bundle.questions);
    setAnswers(initAnswers);
    setCurrentIdx(0);
    setRemainingSeconds(durationMinutes * 60);
    startedAtRef.current = Date.now();
    setPhase("active");
  };

  const selectOption = (qId: string, idx: number) => {
    setAnswers((prev) => ({
      ...prev,
      [qId]: {
        selectedIndex: idx,
        markedForReview: prev[qId]?.markedForReview ?? false,
        visited: true,
      },
    }));
  };

  const clearResponse = (qId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [qId]: {
        selectedIndex: null,
        markedForReview: prev[qId]?.markedForReview ?? false,
        visited: true,
      },
    }));
  };

  const toggleReview = (qId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [qId]: {
        selectedIndex: prev[qId]?.selectedIndex ?? null,
        markedForReview: !(prev[qId]?.markedForReview ?? false),
        visited: true,
      },
    }));
  };

  const counts = useMemo(() => {
    let answered = 0;
    let marked = 0;
    for (const q of questions) {
      const a = answers[q.id];
      if (a?.selectedIndex !== null && a?.selectedIndex !== undefined) answered += 1;
      if (a?.markedForReview) marked += 1;
    }
    return {
      answered,
      marked,
      unanswered: Math.max(0, questions.length - answered),
    };
  }, [questions, answers]);

  // =================== PHASE 1: SETUP ===================
  if (phase === "setup") {
    return (
      <PublicShell>
        <section className="border-b border-slate-200 bg-white py-12">
          <div className="vc-container">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-royal-border bg-royal-soft px-3 py-1 text-xs font-semibold text-royal">
                    <Sparkles className="h-3.5 w-3.5" />
                    No Registration Required
                  </span>
                  <DemoBadge label="Demo Mode • Simulated AI Questions" />
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                  AI-Powered Aptitude Assessment
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                  Configure your diagnostic test below. Choose AI-generated, predefined Question Bank, or Hybrid mode—and receive instant analytics plus a downloadable PDF report.
                </p>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-canvas px-4 py-3 text-xs text-ink-secondary">
                <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" />
                <span>
                  <strong className="text-navy">OpenAI-Ready Architecture</strong>
                  <br />
                  No API key needed for demo run
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="vc-container grid gap-8 lg:grid-cols-12">
            {/* Configuration Controls */}
            <div className="space-y-6 lg:col-span-8">
              {/* 1. Category */}
              <div className="vc-card p-6">
                <h2 className="text-base font-extrabold text-navy">
                  1. Select Aptitude Category
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => setCategoryId("mixed")}
                    className={cn(
                      "flex flex-col items-start rounded-2xl border p-4 text-left transition-all",
                      categoryId === "mixed"
                        ? "border-royal bg-royal-soft/70 ring-1 ring-royal"
                        : "border-slate-200 bg-white hover:border-navy-border"
                    )}
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-amber-accent">
                      <Layers className="h-4 w-4" />
                    </div>
                    <p className="mt-3 text-sm font-bold text-navy">
                      Mixed All Categories
                    </p>
                    <p className="mt-0.5 text-[11px] text-ink-muted">
                      Balanced diagnostic across all enabled topics
                    </p>
                  </button>

                  {enabledCategories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategoryId(cat.id)}
                      className={cn(
                        "flex flex-col items-start rounded-2xl border p-4 text-left transition-all",
                        categoryId === cat.id
                          ? "border-royal bg-royal-soft/70 ring-1 ring-royal"
                          : "border-slate-200 bg-white hover:border-navy-border"
                      )}
                    >
                      <div
                        className="flex h-9 w-9 items-center justify-center rounded-xl text-white"
                        style={{ backgroundColor: cat.color }}
                      >
                        <CategoryIcon name={cat.iconName} className="h-4 w-4" />
                      </div>
                      <p className="mt-3 text-sm font-bold text-navy">{cat.name}</p>
                      <p className="mt-0.5 line-clamp-2 text-[11px] text-ink-muted">
                        {cat.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Generation Mode */}
              <div className="vc-card p-6">
                <h2 className="text-base font-extrabold text-navy">
                  2. Select Question Generation Mode
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {(
                    [
                      {
                        id: "AI",
                        title: "AI Generated",
                        desc: "Fresh, dynamically assembled MCQs with demo AI simulation.",
                        icon: Bot,
                        badge: "Demo AI",
                      },
                      {
                        id: "Bank",
                        title: "Question Bank",
                        desc: "Randomized questions selected from curated institute bank.",
                        icon: Database,
                        badge: "Verified Bank",
                      },
                      {
                        id: "Hybrid",
                        title: "Hybrid Mode",
                        desc: "Best of both: combines curated bank with simulated AI items.",
                        icon: Sparkles,
                        badge: "Recommended",
                      },
                    ] as const
                  ).map((m) => {
                    const Icon = m.icon;
                    const active = mode === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMode(m.id)}
                        className={cn(
                          "flex flex-col items-start rounded-2xl border p-4 text-left transition-all",
                          active
                            ? "border-royal bg-royal-soft/70 ring-1 ring-royal"
                            : "border-slate-200 bg-white hover:border-navy-border"
                        )}
                      >
                        <div className="flex w-full items-center justify-between">
                          <div
                            className={cn(
                              "flex h-9 w-9 items-center justify-center rounded-xl",
                              active
                                ? "bg-royal text-white"
                                : "bg-navy-soft text-navy"
                            )}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[10px] font-bold text-amber-800">
                            {m.badge}
                          </span>
                        </div>
                        <p className="mt-3 text-sm font-bold text-navy">{m.title}</p>
                        <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">
                          {m.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Difficulty, Count, Duration */}
              <div className="vc-card grid gap-6 p-6 sm:grid-cols-3">
                <div>
                  <p className="vc-label">3. Difficulty Level</p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(["Easy", "Medium", "Hard"] as DifficultyLevel[]).map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDifficulty(d)}
                        className={cn(
                          "rounded-xl border px-2 py-2.5 text-xs font-bold transition-colors",
                          difficulty === d
                            ? "border-navy bg-navy text-white"
                            : "border-slate-200 bg-canvas text-ink-secondary hover:border-navy"
                        )}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="vc-label">4. Number of Questions</p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {([10, 20, 30] as (10 | 20 | 30)[]).map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => {
                          setQuestionCount(count);
                          setDurationMinutes(count === 10 ? 15 : count === 20 ? 25 : 40);
                        }}
                        className={cn(
                          "rounded-xl border px-2 py-2.5 text-xs font-bold transition-colors",
                          questionCount === count
                            ? "border-navy bg-navy text-white"
                            : "border-slate-200 bg-canvas text-ink-secondary hover:border-navy"
                        )}
                      >
                        {count} Qs
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="duration-select" className="vc-label">
                    5. Test Duration
                  </label>
                  <select
                    id="duration-select"
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    className="vc-input mt-2 font-semibold text-navy"
                  >
                    <option value={10}>10 Minutes</option>
                    <option value={15}>15 Minutes</option>
                    <option value={20}>20 Minutes</option>
                    <option value={25}>25 Minutes</option>
                    <option value={30}>30 Minutes</option>
                    <option value={40}>40 Minutes</option>
                    <option value={45}>45 Minutes</option>
                  </select>
                </div>
              </div>

              {/* Optional Candidate Details */}
              <div className="vc-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-extrabold text-navy">
                    Optional: Student Details for Report &amp; Follow-up
                  </h2>
                  <span className="text-[11px] font-semibold text-emerald-700">
                    100% Optional — Skip to start immediately
                  </span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <input
                    type="text"
                    placeholder="Full Name (optional)"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="vc-input"
                  />
                  <input
                    type="email"
                    placeholder="Email (optional)"
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    className="vc-input"
                  />
                  <input
                    type="tel"
                    placeholder="Phone (optional)"
                    value={studentPhone}
                    onChange={(e) => setStudentPhone(e.target.value)}
                    className="vc-input"
                  />
                </div>
              </div>
            </div>

            {/* Sticky Summary Card */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-3xl border border-navy-mid bg-navy p-6 text-white shadow-elevated sm:p-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-amber-accent">
                  <Sparkles className="h-3.5 w-3.5" />
                  Test Summary
                </span>
                <h2 className="mt-4 text-xl font-extrabold text-white">
                  Ready to Begin?
                </h2>

                <dl className="mt-5 space-y-3 border-y border-white/10 py-5 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-300">Category</dt>
                    <dd className="font-bold text-white">
                      {categoryId === "mixed"
                        ? "Mixed All"
                        : enabledCategories.find((c) => c.id === categoryId)?.name}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-300">Difficulty</dt>
                    <dd className="font-bold text-amber-accent">{difficulty}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-300">Questions</dt>
                    <dd className="font-bold text-white">{questionCount} MCQs</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-300">Duration</dt>
                    <dd className="font-bold text-white">{durationMinutes} Minutes</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-300">Mode</dt>
                    <dd className="font-bold text-white">{mode} Mode</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-300">Negative Marking</dt>
                    <dd className="font-bold text-white">
                      {state.testSettings.negativeMarking
                        ? `−${state.testSettings.negativeMarkValue}`
                        : "None"}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleStartTest}
                  className="vc-btn-amber mt-6 w-full py-3.5 text-sm"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Start Aptitude Test
                </button>

                <p className="mt-4 text-center text-[11px] leading-relaxed text-slate-300">
                  Tip: Use keys 1–4 or A–D to answer, and arrow keys to move quickly between questions.
                </p>
              </div>
            </aside>
          </div>
        </section>
      </PublicShell>
    );
  }

  // =================== PHASE 2: GENERATING ===================
  if (phase === "generating") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-elevated">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-royal-soft text-royal">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
          <div className="mt-4 flex justify-center">
            <DemoBadge label="Demo Mode • Simulated AI Engine" />
          </div>
          <h1 className="mt-4 text-xl font-extrabold text-navy">
            Preparing Your {questionCount}-Question Test
          </h1>
          <p className="mt-1 text-xs text-ink-muted">
            {categoryId === "mixed"
              ? "Mixed Categories"
              : state.categories.find((c) => c.id === categoryId)?.name}{" "}
            • {difficulty} • {mode} Mode
          </p>

          <ul className="mt-6 space-y-2.5 text-left">
            {GEN_STEPS.map((step, idx) => {
              const done = idx < genStepIdx;
              const current = idx === genStepIdx;
              return (
                <li
                  key={step}
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-medium transition-all",
                    done
                      ? "bg-emerald-50 text-emerald-800"
                      : current
                      ? "bg-royal-soft text-royal font-semibold"
                      : "bg-slate-50 text-slate-400"
                  )}
                >
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  ) : current ? (
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin text-royal" />
                  ) : (
                    <span className="h-4 w-4 shrink-0 rounded-full border border-slate-300" />
                  )}
                  <span>{step}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    );
  }

  // =================== PHASE 3: ACTIVE EXAM ===================
  const currentQ = questions[currentIdx];
  const currentAns = currentQ ? answers[currentQ.id] : undefined;
  const isCriticalTime = remainingSeconds <= 30;
  const isWarningTime = remainingSeconds <= 120 && !isCriticalTime;
  const progressPct = Math.round((counts.answered / questions.length) * 100);

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      {/* Top Exam Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white shadow-sm">
        <div className="vc-container flex h-16 items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy text-xs font-extrabold text-amber-accent">
              VC
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-navy">
                {activeConfigRef.current?.categoryId === "mixed"
                  ? "Mixed Aptitude Test"
                  : currentQ?.categoryName || "Aptitude Test"}
              </p>
              <p className="truncate text-[11px] text-ink-muted">
                {difficulty} • {mode} Mode • {questions.length} Questions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className={cn(
                "flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-extrabold tabular-nums",
                isCriticalTime
                  ? "border-rose-300 bg-rose-50 text-rose-700 animate-pulse"
                  : isWarningTime
                  ? "border-amber-border bg-amber-soft text-amber-800"
                  : "border-slate-200 bg-canvas text-navy"
              )}
              aria-live="polite"
            >
              <Clock className="h-4 w-4" />
              {formatDuration(remainingSeconds)}
            </div>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-navy lg:hidden"
            >
              <LayoutGrid className="h-4 w-4" />
              Palette
            </button>

            <button
              type="button"
              onClick={() => setSubmitModalOpen(true)}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-emerald-700 sm:text-sm"
            >
              Submit Test
            </button>
          </div>
        </div>
        {/* Thin Progress Bar */}
        <div className="h-1 w-full bg-slate-100">
          <div
            className="h-full bg-royal transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* Main Exam Layout */}
      <div className="vc-container grid flex-1 gap-6 py-6 lg:grid-cols-12">
        {/* Question Area */}
        <main className="flex flex-col gap-5 lg:col-span-8">
          {currentQ && (
            <div className="vc-card flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-navy px-2.5 py-1 text-xs font-bold text-white">
                      Question {currentIdx + 1} of {questions.length}
                    </span>
                    <span className="rounded-full bg-royal-soft px-2.5 py-0.5 text-[11px] font-semibold text-royal">
                      {currentQ.categoryName}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-ink-muted">
                      {currentQ.difficulty}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                      currentQ.source === "AI"
                        ? "bg-amber-soft text-amber-800"
                        : "bg-emerald-50 text-emerald-700"
                    )}
                  >
                    {currentQ.source === "AI" ? "Simulated AI" : "Question Bank"}
                  </span>
                </div>

                <h2 className="mt-6 text-lg font-bold leading-snug text-navy sm:text-xl">
                  {currentQ.question}
                </h2>

                <div className="mt-6 space-y-3">
                  {currentQ.options.map((option, oIdx) => {
                    const selected = currentAns?.selectedIndex === oIdx;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => selectOption(currentQ.id, oIdx)}
                        className={cn(
                          "flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left text-sm transition-all",
                          selected
                            ? "border-royal bg-royal-soft font-semibold text-navy ring-1 ring-royal"
                            : "border-slate-200 bg-white text-ink-secondary hover:border-navy-border hover:bg-slate-50"
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold",
                            selected
                              ? "bg-royal text-white"
                              : "bg-slate-100 text-navy"
                          )}
                        >
                          {OPTION_LABELS[oIdx]}
                        </span>
                        <span className="flex-1">{option}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleReview(currentQ.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors",
                      currentAns?.markedForReview
                        ? "border-amber-border bg-amber-soft text-amber-800"
                        : "border-slate-200 bg-white text-ink-secondary hover:border-amber-border"
                    )}
                  >
                    <Flag className="h-3.5 w-3.5" />
                    {currentAns?.markedForReview ? "Marked for Review" : "Mark for Review"}
                  </button>
                  <button
                    type="button"
                    onClick={() => clearResponse(currentQ.id)}
                    disabled={currentAns?.selectedIndex === null}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink-muted hover:border-slate-300 disabled:opacity-40"
                  >
                    <Eraser className="h-3.5 w-3.5" />
                    Clear
                  </button>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    disabled={currentIdx === 0}
                    className="vc-btn-outline px-4 py-2 text-xs"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Previous
                  </button>
                  {currentIdx < questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
                      }
                      className="vc-btn-royal px-5 py-2 text-xs"
                    >
                      Next
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSubmitModalOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
                    >
                      Finish &amp; Submit
                      <CheckCircle2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Desktop Question Palette */}
        <aside className="hidden lg:col-span-4 lg:block">
          <div className="vc-card sticky top-24 p-6">
            <h3 className="text-sm font-extrabold text-navy">Question Palette</h3>
            <p className="mt-0.5 text-xs text-ink-muted">
              Jump directly to any question
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px]">
              <div className="rounded-xl bg-emerald-50 py-2 text-emerald-800">
                <p className="text-base font-extrabold">{counts.answered}</p>
                <p>Answered</p>
              </div>
              <div className="rounded-xl bg-amber-soft py-2 text-amber-800">
                <p className="text-base font-extrabold">{counts.marked}</p>
                <p>Review</p>
              </div>
              <div className="rounded-xl bg-slate-100 py-2 text-slate-700">
                <p className="text-base font-extrabold">{counts.unanswered}</p>
                <p>Remaining</p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const a = answers[q.id];
                const isAnswered =
                  a?.selectedIndex !== null && a?.selectedIndex !== undefined;
                const isMarked = a?.markedForReview;
                const isCurrent = idx === currentIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={cn(
                      "flex h-10 w-full items-center justify-center rounded-xl border text-xs font-bold transition-all",
                      isCurrent && "ring-2 ring-royal ring-offset-1",
                      isMarked
                        ? "border-amber-border bg-amber-soft text-amber-800"
                        : isAnswered
                        ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                        : "border-slate-200 bg-white text-slate-600 hover:border-navy"
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-4 text-[11px] text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded border border-emerald-300 bg-emerald-50" />
                Answered
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded border border-amber-border bg-amber-soft" />
                Review
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded border border-slate-200 bg-white" />
                Unanswered
              </span>
            </div>

            <button
              type="button"
              onClick={() => setSubmitModalOpen(true)}
              className="mt-5 w-full rounded-xl bg-navy px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-dark"
            >
              Submit Assessment
            </button>
          </div>
        </aside>
      </div>

      {/* Mobile Palette Drawer */}
      {paletteOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-navy/40 backdrop-blur-sm lg:hidden">
          <div className="h-full w-80 max-w-[90vw] overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-navy">Question Palette</h3>
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                className="rounded-lg border border-slate-200 p-1.5 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const a = answers[q.id];
                const isAnswered =
                  a?.selectedIndex !== null && a?.selectedIndex !== undefined;
                const isMarked = a?.markedForReview;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIdx(idx);
                      setPaletteOpen(false);
                    }}
                    className={cn(
                      "flex h-10 items-center justify-center rounded-xl border text-xs font-bold",
                      idx === currentIdx && "ring-2 ring-royal",
                      isMarked
                        ? "border-amber-border bg-amber-soft text-amber-800"
                        : isAnswered
                        ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                        : "border-slate-200 bg-white text-slate-600"
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Submit Confirmation Dialog */}
      {submitModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-soft text-amber-accent">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-xl font-extrabold text-navy">
              Submit Your Aptitude Test?
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              Once submitted, your answers will be scored automatically and your PDF performance report will be generated.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-800">
                <p className="text-lg font-extrabold">{counts.answered}</p>
                <p>Answered</p>
              </div>
              <div className="rounded-xl bg-amber-soft p-3 text-amber-800">
                <p className="text-lg font-extrabold">{counts.marked}</p>
                <p>Marked</p>
              </div>
              <div className="rounded-xl bg-slate-100 p-3 text-slate-700">
                <p className="text-lg font-extrabold">{counts.unanswered}</p>
                <p>Unanswered</p>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setSubmitModalOpen(false)}
                className="vc-btn-outline flex-1"
              >
                Continue Test
              </button>
              <button
                type="button"
                onClick={() => finalizeAndSubmit(false)}
                disabled={isSubmitting}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CheckCircle2 className="h-4 w-4" />
                )}
                Submit Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AptitudeTestPage() {
  return (
    <Suspense
      fallback={
        <PublicShell>
          <div className="vc-container py-20 text-center text-sm text-ink-muted">
            Loading Aptitude Test Platform...
          </div>
        </PublicShell>
      }
    >
      <AptitudeTestInner />
    </Suspense>
  );
}
