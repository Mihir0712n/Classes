"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  FileBarChart2,
  Quote,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PublicShell } from "@/components/layout/PublicShell";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useDemoData } from "@/components/common/DemoDataProvider";
import { SEED_TOPPER_STORIES } from "@/services/mock/seedData";
import { formatDate, getPerformanceBand } from "@/lib/utils";

const PERFORMANCE_TREND = [
  { year: "2021", avgScore: 76, distinctionRate: 68 },
  { year: "2022", avgScore: 79, distinctionRate: 74 },
  { year: "2023", avgScore: 82, distinctionRate: 81 },
  { year: "2024", avgScore: 85, distinctionRate: 87 },
  { year: "2025", avgScore: 88, distinctionRate: 93 },
  { year: "2026", avgScore: 91, distinctionRate: 97 },
];

export default function ResultsPage() {
  const { state } = useDemoData();
  const { achievements, testimonials, attempts, website } = state;

  return (
    <PublicShell>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="vc-container">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              align="left"
              eyebrow="Results & Achievements"
              title="Proven Growth & Student Success Stories"
              description="Explore institute performance milestones, topper journeys, testimonials, and recent demo aptitude reports."
            />
            <Link href="/aptitude-test" className="vc-btn-amber shrink-0">
              <Sparkles className="h-4 w-4" />
              Take Free Aptitude Test
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {website.stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-navy p-5 text-white">
                <p className="text-2xl font-extrabold text-amber-accent sm:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1 text-sm font-semibold">{s.label}</p>
                <p className="mt-0.5 text-xs text-slate-300">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institute Growth Chart */}
      <section className="py-14">
        <div className="vc-container grid gap-6 lg:grid-cols-12">
          <div className="vc-card p-6 sm:p-8 lg:col-span-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-extrabold text-navy">
                  Multi-Year Cohort Performance Trend
                </h2>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Average diagnostic score &amp; distinction rate (illustrative demo data)
                </p>
              </div>
              <TrendingUp className="h-5 w-5 text-emerald-600" />
            </div>
            <div className="mt-6 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={PERFORMANCE_TREND}
                  margin={{ top: 10, right: 16, left: -16, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#315EFB" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#315EFB" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="distGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF9F43" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#FF9F43" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="year" tick={{ fill: "#475569", fontSize: 12 }} />
                  <YAxis
                    domain={[60, 100]}
                    tick={{ fill: "#475569", fontSize: 12 }}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip
                    formatter={(val, name) => [
                      `${val ?? 0}%`,
                      name === "avgScore" ? "Avg Score" : "Distinction Rate",
                    ]}
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #E2E8F0",
                      fontSize: 12,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="distinctionRate"
                    stroke="#FF9F43"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#distGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="avgScore"
                    stroke="#315EFB"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#scoreGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-4">
            {achievements.map((ach) => (
              <div key={ach.id} className="vc-card flex items-start gap-4 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-soft text-amber-accent">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-lg font-extrabold text-navy">{ach.metric}</p>
                  <h3 className="text-sm font-bold text-ink">{ach.title}</h3>
                  <p className="mt-1 text-xs text-ink-muted">{ach.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="border-y border-slate-200 bg-white py-14">
        <div className="vc-container">
          <SectionHeading
            eyebrow="Top Performers"
            title="Student Success Stories"
            description="Highlights from learners who leveraged structured coaching and aptitude diagnostics."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SEED_TOPPER_STORIES.map((story) => (
              <article key={story.id} className="vc-card p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-royal">
                      {story.category} • {story.year}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-navy">{story.name}</h3>
                    <p className="text-xs font-medium text-ink-muted">{story.exam}</p>
                  </div>
                  <span className="rounded-xl bg-navy px-3.5 py-2 text-base font-extrabold text-amber-accent">
                    {story.score}
                  </span>
                </div>
                <p className="mt-3 text-xs font-semibold text-emerald-700">
                  {story.highlight}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Sample & Submitted Reports */}
      <section className="py-14">
        <div className="vc-container">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Interactive Reports"
              title="Recent Aptitude Test Reports"
              description="Click any attempt below to open the full individual report with charts, explanations, and PDF download."
            />
            <Link href="/aptitude-test" className="vc-btn-outline shrink-0">
              Start Your Own Test
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {attempts.slice(0, 6).map((att) => {
              const band = getPerformanceBand(att.percentage);
              return (
                <Link
                  key={att.id}
                  href={`/results/${att.id}`}
                  className="vc-card-hover flex flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${band.bgClass} ${band.colorClass} ${band.borderClass}`}
                      >
                        {att.percentage}% • {band.label}
                      </span>
                      <FileBarChart2 className="h-4 w-4 text-royal" />
                    </div>
                    <h3 className="mt-3 text-base font-bold text-navy">
                      {att.studentName}
                    </h3>
                    <p className="text-xs font-medium text-ink-muted">
                      {att.categoryLabel} • {att.difficulty} • {att.mode}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                    <span className="text-ink-muted">{formatDate(att.submittedAt)}</span>
                    <span className="inline-flex items-center gap-1 font-bold text-royal">
                      View Report
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="vc-container">
          <SectionHeading
            eyebrow="Feedback"
            title="Voices From Our Community"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {testimonials.map((tm) => (
              <div key={tm.id} className="vc-card p-6">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex gap-0.5 text-amber-accent">
                    {Array.from({ length: tm.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-slate-200" />
                </div>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  &ldquo;{tm.quote}&rdquo;
                </p>
                <p className="mt-4 text-sm font-bold text-navy">{tm.name}</p>
                <p className="text-xs text-ink-muted">
                  {tm.role} • {tm.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
