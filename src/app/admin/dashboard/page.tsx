"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  ClipboardList,
  Mail,
  Sparkles,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AdminShell } from "@/components/admin/AdminShell";
import { useDemoData } from "@/components/common/DemoDataProvider";
import { formatDate, getPerformanceBand } from "@/lib/utils";

const ACTIVITY_SERIES = [
  { day: "Mon", attempts: 12 },
  { day: "Tue", attempts: 19 },
  { day: "Wed", attempts: 16 },
  { day: "Thu", attempts: 24 },
  { day: "Fri", attempts: 28 },
  { day: "Sat", attempts: 35 },
  { day: "Sun", attempts: 22 },
];

export default function AdminDashboardPage() {
  const { state } = useDemoData();

  const avgScore = useMemo(() => {
    if (state.attempts.length === 0) return 0;
    return Math.round(
      state.attempts.reduce((acc, a) => acc + a.percentage, 0) / state.attempts.length
    );
  }, [state.attempts]);

  const categoryPerf = useMemo(() => {
    const map = new Map<string, { name: string; totalPct: number; count: number }>();
    for (const att of state.attempts) {
      for (const c of att.categoryBreakdown) {
        const cur = map.get(c.categoryName) ?? {
          name: c.categoryName,
          totalPct: 0,
          count: 0,
        };
        cur.totalPct += c.accuracy;
        cur.count += 1;
        map.set(c.categoryName, cur);
      }
    }
    return Array.from(map.values()).map((e) => ({
      name: e.name.length > 14 ? `${e.name.slice(0, 12)}…` : e.name,
      avg: Math.round(e.totalPct / e.count),
    }));
  }, [state.attempts]);

  const newEnquiriesCount = state.enquiries.filter((e) => e.status === "New").length;

  return (
    <AdminShell
      title="Dashboard Overview"
      subtitle="Live summary of aptitude test activity, enquiries, courses, and performance"
      actions={
        <Link href="/aptitude-test" className="vc-btn-royal px-4 py-2 text-xs">
          <Sparkles className="h-3.5 w-3.5" />
          Launch Student Test
        </Link>
      }
    >
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="vc-card p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Total Test Attempts
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-royal-soft text-royal">
              <ClipboardList className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-navy">{state.attempts.length}</p>
          <p className="mt-1 text-xs text-emerald-700">Includes live browser submissions</p>
        </div>

        <div className="vc-card p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Total Enquiries
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-soft text-amber-accent">
              <Mail className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-navy">{state.enquiries.length}</p>
          <p className="mt-1 text-xs font-medium text-amber-700">
            {newEnquiriesCount} awaiting follow-up
          </p>
        </div>

        <div className="vc-card p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Active Courses
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-soft text-navy">
              <BookOpen className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-navy">
            {state.courses.filter((c) => c.active).length}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {state.courses.length} total • {state.questions.length} bank questions
          </p>
        </div>

        <div className="vc-card p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Average Test Score
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Award className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-navy">{avgScore}%</p>
          <p className="mt-1 text-xs text-ink-muted">Across all stored attempts</p>
        </div>
      </div>

      {/* Charts */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="vc-card p-6 lg:col-span-7">
          <h2 className="text-base font-extrabold text-navy">Weekly Test Activity</h2>
          <p className="text-xs text-ink-muted">
            Simulated 7-day student attempt volume trend
          </p>
          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ACTIVITY_SERIES} margin={{ top: 10, right: 12, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="actGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#315EFB" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#315EFB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: "#475569", fontSize: 12 }} />
                <YAxis tick={{ fill: "#475569", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid #E2E8F0", fontSize: 12 }}
                />
                <Area
                  type="monotone"
                  dataKey="attempts"
                  stroke="#315EFB"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#actGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="vc-card p-6 lg:col-span-5">
          <h2 className="text-base font-extrabold text-navy">
            Category Performance
          </h2>
          <p className="text-xs text-ink-muted">
            Average accuracy computed from stored attempts
          </p>
          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryPerf} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "#475569", fontSize: 10 }} />
                <YAxis domain={[0, 100]} tick={{ fill: "#475569", fontSize: 11 }} />
                <Tooltip
                  formatter={(v) => [`${v ?? 0}%`, "Avg Accuracy"]}
                  contentStyle={{ borderRadius: 12, border: "1px solid #E2E8F0", fontSize: 12 }}
                />
                <Bar dataKey="avg" fill="#142B4A" radius={[8, 8, 0, 0]} maxBarSize={42} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Attempts & Enquiries */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="vc-card overflow-hidden lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <h2 className="text-base font-extrabold text-navy">Recent Test Attempts</h2>
            <Link
              href="/admin/results"
              className="inline-flex items-center gap-1 text-xs font-semibold text-royal hover:underline"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-canvas text-ink-muted">
                <tr>
                  <th className="px-6 py-3 font-semibold">Student</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Mode</th>
                  <th className="px-4 py-3 font-semibold">Score</th>
                  <th className="px-6 py-3 text-right font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {state.attempts.slice(0, 5).map((att) => {
                  const band = getPerformanceBand(att.percentage);
                  return (
                    <tr key={att.id} className="border-t border-slate-100 hover:bg-canvas/50">
                      <td className="px-6 py-3 font-semibold text-navy">
                        <Link href={`/results/${att.id}`} className="hover:text-royal">
                          {att.studentName}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-ink-secondary">{att.categoryLabel}</td>
                      <td className="px-4 py-3">
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                          {att.mode}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${band.bgClass} ${band.colorClass}`}
                        >
                          {att.percentage}%
                        </span>
                      </td>
                      <td className="px-6 py-3 text-right text-ink-muted">
                        {formatDate(att.submittedAt)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="vc-card lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <h2 className="text-base font-extrabold text-navy">Recent Enquiries</h2>
            <Link
              href="/admin/enquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-royal hover:underline"
            >
              Manage
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {state.enquiries.slice(0, 5).map((enq) => (
              <div key={enq.id} className="flex items-start justify-between gap-3 px-6 py-3.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-navy">{enq.name}</p>
                  <p className="truncate text-xs text-ink-muted">{enq.courseInterest}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {enq.source} • {formatDate(enq.createdAt)}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    enq.status === "New"
                      ? "bg-amber-soft text-amber-800"
                      : enq.status === "Enrolled"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {enq.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
