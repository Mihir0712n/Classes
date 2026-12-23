"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Download, ExternalLink, Search, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useDemoData } from "@/components/common/DemoDataProvider";
import {
  downloadCsv,
  formatDateTime,
  formatReadableDuration,
  getPerformanceBand,
} from "@/lib/utils";

export default function AdminResultsPage() {
  const { state, deleteAttempt } = useDemoData();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.attempts.filter((a) => {
      const matchCat = categoryFilter === "all" || a.categoryId === categoryFilter;
      const matchQ =
        !q ||
        a.studentName.toLowerCase().includes(q) ||
        a.studentEmail.toLowerCase().includes(q) ||
        a.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [state.attempts, search, categoryFilter]);

  const handleExport = () => {
    downloadCsv("mihir-academy-test-results.csv", [
      [
        "Attempt ID",
        "Student Name",
        "Email",
        "Phone",
        "Category",
        "Difficulty",
        "Mode",
        "Score",
        "Total",
        "Percentage",
        "Time Taken",
        "Submitted At",
      ],
      ...filtered.map((a) => [
        a.id,
        a.studentName,
        a.studentEmail,
        a.studentPhone,
        a.categoryLabel,
        a.difficulty,
        a.mode,
        a.score,
        a.totalQuestions,
        `${a.percentage}%`,
        formatReadableDuration(a.timeTakenSeconds),
        a.submittedAt,
      ]),
    ]);
  };

  return (
    <AdminShell
      title="Results Management"
      subtitle="Inspect all student test attempts, individual performance reports, and export CSV data"
      actions={
        <button type="button" onClick={handleExport} className="vc-btn-outline px-4 py-2 text-xs">
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </button>
      }
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-wrap gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student, email or category..."
              className="vc-input pl-10"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="vc-input w-full sm:w-56"
          >
            <option value="all">All Categories</option>
            <option value="mixed">Mixed Categories</option>
            {state.categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <span className="text-xs font-semibold text-ink-muted">
          {filtered.length} attempt(s)
        </span>
      </div>

      <div className="vc-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-canvas text-ink-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">Candidate</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Difficulty / Mode</th>
                <th className="px-4 py-3 font-semibold">Score</th>
                <th className="px-4 py-3 font-semibold">Duration</th>
                <th className="px-4 py-3 font-semibold">Submitted</th>
                <th className="px-5 py-3 text-right font-semibold">Report</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((att) => {
                const band = getPerformanceBand(att.percentage);
                return (
                  <tr key={att.id} className="border-t border-slate-100 hover:bg-canvas/50">
                    <td className="px-5 py-3.5">
                      <p className="font-bold text-navy">{att.studentName}</p>
                      <p className="text-[11px] text-ink-muted">
                        {att.studentEmail || "Guest attempt"}
                        {att.studentPhone ? ` • ${att.studentPhone}` : ""}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-ink-secondary">{att.categoryLabel}</td>
                    <td className="px-4 py-3.5">
                      <span className="font-semibold text-navy">{att.difficulty}</span>
                      <span className="ml-1.5 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                        {att.mode}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${band.bgClass} ${band.colorClass}`}
                      >
                        {att.score}/{att.totalQuestions} ({att.percentage}%)
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-ink-muted">
                      {formatReadableDuration(att.timeTakenSeconds)}
                    </td>
                    <td className="px-4 py-3.5 text-ink-muted">
                      {formatDateTime(att.submittedAt)}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          href={`/results/${att.id}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-royal-soft px-2.5 py-1.5 font-semibold text-royal hover:bg-royal hover:text-white"
                        >
                          View
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => deleteAttempt(att.id)}
                          className="rounded-lg border border-slate-200 p-1.5 text-rose-600 hover:bg-rose-50"
                          title="Delete attempt"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
