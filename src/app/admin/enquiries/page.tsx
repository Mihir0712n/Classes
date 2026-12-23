"use client";

import React, { useMemo, useState } from "react";
import { Eye, Mail, Phone, Search, Trash2, X } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useDemoData } from "@/components/common/DemoDataProvider";
import type { Enquiry, EnquiryStatus } from "@/types";
import { formatDateTime } from "@/lib/utils";

const STATUS_OPTIONS: EnquiryStatus[] = ["New", "Contacted", "Enrolled", "Closed"];

export default function AdminEnquiriesPage() {
  const { state, updateEnquiryStatus, deleteEnquiry } = useDemoData();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selected, setSelected] = useState<Enquiry | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.enquiries.filter((e) => {
      const matchS = statusFilter === "all" || e.status === statusFilter;
      const matchQ =
        !q ||
        e.name.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.courseInterest.toLowerCase().includes(q);
      return matchS && matchQ;
    });
  }, [state.enquiries, search, statusFilter]);

  return (
    <AdminShell
      title="Enquiry Management"
      subtitle="Track contact form submissions, course enquiries, and test follow-up leads"
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-wrap gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, or course..."
              className="vc-input pl-10"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="vc-input w-full sm:w-44"
          >
            <option value="all">All Statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <span className="text-xs font-semibold text-ink-muted">
          {filtered.length} enquiry record(s)
        </span>
      </div>

      <div className="vc-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-canvas text-ink-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">Student</th>
                <th className="px-4 py-3 font-semibold">Course Interest</th>
                <th className="px-4 py-3 font-semibold">Source</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Received</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((enq) => (
                <tr key={enq.id} className="border-t border-slate-100 hover:bg-canvas/50">
                  <td className="px-5 py-3.5">
                    <p className="font-bold text-navy">{enq.name}</p>
                    <p className="text-[11px] text-ink-muted">{enq.email}</p>
                  </td>
                  <td className="px-4 py-3.5 text-ink-secondary">{enq.courseInterest}</td>
                  <td className="px-4 py-3.5">
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                      {enq.source}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <select
                      value={enq.status}
                      onChange={(e) =>
                        updateEnquiryStatus(enq.id, e.target.value as EnquiryStatus)
                      }
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-navy focus:border-royal focus:outline-none"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3.5 text-ink-muted">
                    {formatDateTime(enq.createdAt)}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelected(enq)}
                        className="rounded-lg border border-slate-200 p-1.5 text-navy hover:bg-navy-soft"
                        title="View details"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteEnquiry(enq.id)}
                        className="rounded-lg border border-slate-200 p-1.5 text-rose-600 hover:bg-rose-50"
                        title="Delete enquiry"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-extrabold text-navy">{selected.name}</h2>
                <p className="text-xs text-ink-muted">
                  {selected.source} • {formatDateTime(selected.createdAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-slate-200 p-1.5 text-slate-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm">
              <p className="flex items-center gap-2 text-ink-secondary">
                <Mail className="h-4 w-4 text-royal" />
                {selected.email}
              </p>
              <p className="flex items-center gap-2 text-ink-secondary">
                <Phone className="h-4 w-4 text-royal" />
                {selected.phone}
              </p>
              <div className="rounded-xl bg-canvas p-3">
                <p className="text-[11px] font-bold uppercase text-ink-muted">
                  Course Interest
                </p>
                <p className="mt-0.5 font-semibold text-navy">
                  {selected.courseInterest}
                </p>
              </div>
              <div className="rounded-xl bg-canvas p-3">
                <p className="text-[11px] font-bold uppercase text-ink-muted">Message</p>
                <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                  {selected.message}
                </p>
              </div>
            </div>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="vc-btn-primary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
