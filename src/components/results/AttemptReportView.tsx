"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  Flag,
  Lightbulb,
  MinusCircle,
  RotateCcw,
  Send,
  Sparkles,
  Target,
  Trophy,
  XCircle,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { TestAttempt } from "@/types";
import { DemoBadge } from "@/components/common/DemoBadge";
import { useDemoData } from "@/components/common/DemoDataProvider";
import { downloadAttemptPdfReport } from "@/lib/pdfReport";
import {
  cn,
  formatDateTime,
  formatReadableDuration,
  getPerformanceBand,
} from "@/lib/utils";

const OPTION_LABELS = ["A", "B", "C", "D"] as const;

export function AttemptReportView({
  attempt,
  backHref = "/results",
  backLabel = "All Results & Achievements",
}: {
  attempt: TestAttempt;
  backHref?: string;
  backLabel?: string;
}) {
  const { state, addEnquiry, updateAttemptStudentInfo } = useDemoData();
  const [reviewFilter, setReviewFilter] = useState<
    "all" | "correct" | "incorrect" | "unanswered"
  >("all");
  const [downloading, setDownloading] = useState(false);
  const [followUpName, setFollowUpName] = useState(
    attempt.studentName === "Guest Student" ? "" : attempt.studentName
  );
  const [followUpEmail, setFollowUpEmail] = useState(attempt.studentEmail || "");
  const [followUpPhone, setFollowUpPhone] = useState(attempt.studentPhone || "");
  const [followUpSaved, setFollowUpSaved] = useState(false);

  const band = getPerformanceBand(attempt.percentage);

  const filteredQuestions = useMemo(() => {
    return attempt.questions.map((q, idx) => ({ q, idx })).filter(({ q }) => {
      const ans = attempt.answers[q.id];
      const isUnanswered =
        !ans || ans.selectedIndex === null || ans.selectedIndex === undefined;
      const isCorrect = !isUnanswered && ans.selectedIndex === q.correctIndex;
      if (reviewFilter === "correct") return isCorrect;
      if (reviewFilter === "incorrect") return !isUnanswered && !isCorrect;
      if (reviewFilter === "unanswered") return isUnanswered;
      return true;
    });
  }, [attempt, reviewFilter]);

  const handleDownloadPdf = async () => {
    try {
      setDownloading(true);
      await downloadAttemptPdfReport(attempt, state.website.instituteName);
    } finally {
      setDownloading(false);
    }
  };

  const handleFollowUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!followUpName.trim() || (!followUpEmail.trim() && !followUpPhone.trim())) {
      return;
    }
    updateAttemptStudentInfo(attempt.id, {
      name: followUpName.trim(),
      email: followUpEmail.trim(),
      phone: followUpPhone.trim(),
    });
    addEnquiry({
      name: followUpName.trim(),
      email: followUpEmail.trim() || "not-provided@example.com",
      phone: followUpPhone.trim() || "Not provided",
      courseInterest: attempt.categoryLabel,
      message: `Requested mentoring follow-up after scoring ${attempt.percentage}% (${attempt.score}/${attempt.totalQuestions}) on ${attempt.categoryLabel} (${attempt.difficulty}, ${attempt.mode} mode).`,
      source: "Test Result Follow-up",
      attemptId: attempt.id,
    });
    setFollowUpSaved(true);
  };

  return (
    <div className="space-y-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-navy"
        >
          <ArrowLeft className="h-4 w-4" />
          {backLabel}
        </Link>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="vc-btn-primary"
          >
            <Download className="h-4 w-4" />
            {downloading ? "Generating PDF..." : "Download PDF Report"}
          </button>
          <Link href="/aptitude-test" className="vc-btn-amber">
            <RotateCcw className="h-4 w-4" />
            Retake Test
          </Link>
        </div>
      </div>

      {/* Hero Score Card */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-elevated">
        <div className="bg-navy px-6 py-7 text-white sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <DemoBadge
                  label="AI Analysis • Demo Mode"
                  className="border-amber-accent/40 bg-amber-accent/15 text-amber-accent"
                />
                {attempt.autoSubmitted && (
                  <span className="rounded-full bg-rose-500/20 px-2.5 py-0.5 text-xs font-semibold text-rose-200">
                    Auto-Submitted on Timer End
                  </span>
                )}
              </div>
              <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
                Aptitude Assessment Report
              </h1>
              <p className="mt-1.5 text-sm text-slate-300">
                Candidate: <strong className="text-white">{attempt.studentName}</strong>{" "}
                • {attempt.categoryLabel} • {attempt.difficulty} • {attempt.mode} Mode •{" "}
                {formatDateTime(attempt.submittedAt)}
              </p>
            </div>

            <div className="flex items-center gap-5 rounded-2xl border border-white/15 bg-white/10 px-6 py-4 backdrop-blur">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-accent text-navy-dark">
                <Trophy className="h-7 w-7" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                  Overall Score
                </p>
                <p className="text-3xl font-extrabold leading-none text-white">
                  {attempt.percentage}%
                </p>
                <p className="mt-1 text-xs font-semibold text-amber-accent">
                  {attempt.score} / {attempt.totalQuestions} • {band.label}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Metric Tiles */}
        <div className="grid grid-cols-2 gap-4 p-6 sm:grid-cols-4 sm:p-8">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Correct Answers
            </p>
            <p className="mt-2 text-2xl font-extrabold text-emerald-800">
              {attempt.correctCount}
            </p>
          </div>
          <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-rose-700">
              <XCircle className="h-4 w-4" />
              Incorrect Answers
            </p>
            <p className="mt-2 text-2xl font-extrabold text-rose-800">
              {attempt.incorrectCount}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <MinusCircle className="h-4 w-4" />
              Unanswered
            </p>
            <p className="mt-2 text-2xl font-extrabold text-navy">
              {attempt.unansweredCount}
            </p>
          </div>
          <div className="rounded-2xl border border-royal-border bg-royal-soft/60 p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-royal">
              <Clock className="h-4 w-4" />
              Time Taken
            </p>
            <p className="mt-2 text-2xl font-extrabold text-navy">
              {formatReadableDuration(attempt.timeTakenSeconds)}
            </p>
          </div>
        </div>
      </div>

      {/* AI Analysis Summary */}
      <div className="rounded-2xl border border-royal-border bg-royal-soft/60 p-6">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal text-white">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-extrabold text-navy">
                Personalized Performance Analysis
              </h2>
              <DemoBadge label="Prepared for OpenAI API • Demo Active" />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {attempt.aiAnalysisSummary}
            </p>
          </div>
        </div>
      </div>

      {/* Charts + Insights */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="vc-card p-6 lg:col-span-7">
          <h2 className="text-lg font-extrabold text-navy">
            Category-Wise Accuracy
          </h2>
          <p className="mt-0.5 text-xs text-ink-muted">
            Percentage of correctly answered questions across tested sections.
          </p>
          <div className="mt-6 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={attempt.categoryBreakdown}
                margin={{ top: 8, right: 16, left: -16, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="categoryName"
                  tick={{ fill: "#475569", fontSize: 11 }}
                  tickFormatter={(v: string) =>
                    v.length > 14 ? `${v.slice(0, 12)}…` : v
                  }
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: "#475569", fontSize: 11 }}
                  tickFormatter={(v: number) => `${v}%`}
                />
                <Tooltip
                  formatter={(value) => [`${value ?? 0}%`, "Accuracy"]}
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #E2E8F0",
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="accuracy" radius={[8, 8, 0, 0]} maxBarSize={56}>
                  {attempt.categoryBreakdown.map((entry, idx) => (
                    <Cell
                      key={entry.categoryId}
                      fill={
                        entry.accuracy >= 70
                          ? "#16A34A"
                          : entry.accuracy >= 50
                          ? "#315EFB"
                          : idx % 2 === 0
                          ? "#FF9F43"
                          : "#E11D48"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-ink-muted">
                  <th className="py-2 pr-3 font-semibold">Category</th>
                  <th className="px-2 py-2 font-semibold">Correct</th>
                  <th className="px-2 py-2 font-semibold">Wrong</th>
                  <th className="px-2 py-2 font-semibold">Skipped</th>
                  <th className="py-2 pl-2 text-right font-semibold">Accuracy</th>
                </tr>
              </thead>
              <tbody>
                {attempt.categoryBreakdown.map((row) => (
                  <tr key={row.categoryId} className="border-b border-slate-100">
                    <td className="py-2.5 pr-3 font-semibold text-navy">
                      {row.categoryName}
                    </td>
                    <td className="px-2 py-2.5 text-emerald-700">{row.correct}</td>
                    <td className="px-2 py-2.5 text-rose-700">{row.incorrect}</td>
                    <td className="px-2 py-2.5 text-ink-muted">{row.unanswered}</td>
                    <td className="py-2.5 pl-2 text-right font-bold text-navy">
                      {row.accuracy}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="vc-card p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-navy">
              <Target className="h-4 w-4 text-emerald-600" />
              Strengths
            </h3>
            <ul className="mt-3 space-y-2">
              {attempt.strengths.map((s) => (
                <li
                  key={s}
                  className="flex items-start gap-2 rounded-xl bg-emerald-50/70 px-3 py-2 text-xs text-emerald-900"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="vc-card p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-navy">
              <AlertTriangle className="h-4 w-4 text-amber-accent" />
              Areas to Improve
            </h3>
            <ul className="mt-3 space-y-2">
              {attempt.weaknesses.map((w) => (
                <li
                  key={w}
                  className="flex items-start gap-2 rounded-xl bg-amber-soft px-3 py-2 text-xs text-amber-900"
                >
                  <Flag className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="vc-card p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-navy">
              <Lightbulb className="h-4 w-4 text-royal" />
              Recommended Next Steps
            </h3>
            <ul className="mt-3 space-y-2">
              {attempt.recommendations.map((rec) => (
                <li
                  key={rec}
                  className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-royal" />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Optional Student Follow-up Capture */}
      <div className="vc-card p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-lg font-extrabold text-navy">
              Want a Free Mentor Review of This Report?
            </h2>
            <p className="mt-1 text-xs text-ink-muted">
              Optional — share your contact details so our academic counselor can send a personalized study plan (saved locally for the Admin Dashboard demo).
            </p>
          </div>
          {followUpSaved && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Follow-up Requested
            </span>
          )}
        </div>
        {!followUpSaved && (
          <form
            onSubmit={handleFollowUpSubmit}
            className="mt-5 grid gap-3 sm:grid-cols-4"
          >
            <input
              type="text"
              required
              placeholder="Your Name"
              value={followUpName}
              onChange={(e) => setFollowUpName(e.target.value)}
              className="vc-input"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={followUpEmail}
              onChange={(e) => setFollowUpEmail(e.target.value)}
              className="vc-input"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={followUpPhone}
              onChange={(e) => setFollowUpPhone(e.target.value)}
              className="vc-input"
            />
            <button type="submit" className="vc-btn-royal">
              <Send className="h-4 w-4" />
              Request Review
            </button>
          </form>
        )}
      </div>

      {/* Question-wise Answer Review */}
      <div className="vc-card p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-extrabold text-navy">
              Question-Wise Answer Review
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              Inspect your selected answers alongside verified solutions and explanations.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: `All (${attempt.totalQuestions})` },
                { id: "correct", label: `Correct (${attempt.correctCount})` },
                { id: "incorrect", label: `Incorrect (${attempt.incorrectCount})` },
                { id: "unanswered", label: `Skipped (${attempt.unansweredCount})` },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setReviewFilter(f.id)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  reviewFilter === f.id
                    ? "bg-navy text-white"
                    : "border border-slate-200 bg-canvas text-ink-secondary hover:border-navy"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {filteredQuestions.map(({ q, idx }) => {
            const ans = attempt.answers[q.id];
            const selectedIdx = ans?.selectedIndex ?? null;
            const isCorrect = selectedIdx === q.correctIndex;
            const isSkipped = selectedIdx === null;

            return (
              <article
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-canvas/60 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-navy text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-navy border border-slate-200">
                      {q.categoryName}
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-ink-muted border border-slate-200">
                      {q.difficulty}
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                        q.source === "AI"
                          ? "bg-royal-soft text-royal"
                          : "bg-slate-200/70 text-slate-700"
                      )}
                    >
                      {q.source === "AI" ? "AI Demo" : "Question Bank"}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold",
                      isSkipped
                        ? "bg-slate-200 text-slate-700"
                        : isCorrect
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-rose-100 text-rose-800"
                    )}
                  >
                    {isSkipped ? (
                      <>
                        <MinusCircle className="h-3.5 w-3.5" />
                        Unanswered
                      </>
                    ) : isCorrect ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Correct
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" />
                        Incorrect
                      </>
                    )}
                  </span>
                </div>

                <p className="mt-3 text-sm font-semibold text-navy sm:text-[15px]">
                  {q.question}
                </p>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, oIdx) => {
                    const isRightOpt = oIdx === q.correctIndex;
                    const isUserOpt = oIdx === selectedIdx;
                    return (
                      <div
                        key={oIdx}
                        className={cn(
                          "flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs",
                          isRightOpt
                            ? "border-emerald-300 bg-emerald-50 font-semibold text-emerald-900"
                            : isUserOpt && !isRightOpt
                            ? "border-rose-300 bg-rose-50 font-semibold text-rose-900"
                            : "border-slate-200 bg-white text-ink-secondary"
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[11px] font-bold",
                            isRightOpt
                              ? "bg-emerald-600 text-white"
                              : isUserOpt && !isRightOpt
                              ? "bg-rose-600 text-white"
                              : "bg-slate-100 text-slate-600"
                          )}
                        >
                          {OPTION_LABELS[oIdx]}
                        </span>
                        <span className="flex-1">{opt}</span>
                        {isRightOpt && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        )}
                        {isUserOpt && !isRightOpt && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 rounded-xl border border-royal-border/60 bg-white p-3 text-xs leading-relaxed text-ink-secondary">
                  <strong className="text-navy">Explanation: </strong>
                  {q.explanation}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
