"use client";

import React, { useState } from "react";
import { CheckCircle2, RotateCcw, Save, ShieldCheck } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useDemoData } from "@/components/common/DemoDataProvider";
import { formatDateTime } from "@/lib/utils";

export default function AdminSettingsPage() {
  const { state, updateAdminProfile, resetDemoData } = useDemoData();
  const [name, setName] = useState(state.adminProfile.name);
  const [email, setEmail] = useState(state.adminProfile.email);
  const [role, setRole] = useState(state.adminProfile.role);
  const [saved, setSaved] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateAdminProfile({ name, email, role });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    resetDemoData();
    setResetDone(true);
    setTimeout(() => setResetDone(false), 3000);
  };

  return (
    <AdminShell
      title="Settings"
      subtitle="Manage demo admin profile, system info, and local presentation data"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <form onSubmit={handleSave} className="vc-card space-y-5 p-6 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-base font-extrabold text-navy">Admin Profile</h2>
            {saved && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Saved
              </span>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="vc-label">Display Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="vc-input"
              />
            </div>
            <div>
              <label className="vc-label">Role Label</label>
              <input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="vc-input"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="vc-label">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="vc-input"
              />
            </div>
          </div>

          <p className="text-xs text-ink-muted">
            Last demo sign-in: {formatDateTime(state.adminProfile.lastLogin)}
          </p>

          <button type="submit" className="vc-btn-primary">
            <Save className="h-4 w-4" />
            Save Profile
          </button>
        </form>

        <div className="space-y-6 lg:col-span-5">
          <div className="vc-card p-6">
            <div className="flex items-center gap-2 text-navy">
              <ShieldCheck className="h-5 w-5 text-royal" />
              <h2 className="text-base font-extrabold">Platform Info</h2>
            </div>
            <dl className="mt-4 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <dt className="text-ink-muted">Storage Engine</dt>
                <dd className="font-semibold text-navy">Browser localStorage (Demo)</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-muted">Target Database</dt>
                <dd className="font-semibold text-navy">PostgreSQL + Prisma</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-muted">Backend Scaffold</dt>
                <dd className="font-semibold text-navy">Node.js + Express + TS</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-muted">AI Integration</dt>
                <dd className="font-semibold text-navy">OpenAI API (Simulated)</dd>
              </div>
            </dl>
          </div>

          <div className="vc-card border-rose-200 p-6">
            <h2 className="text-base font-extrabold text-navy">Reset Demo Data</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
              Restore all courses, question bank entries, seeded attempts, enquiries, and website content back to the original client presentation snapshot.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 transition-colors hover:bg-rose-100"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Demo Store
            </button>
            {resetDone && (
              <p className="mt-2 text-xs font-semibold text-emerald-700">
                Demo data restored successfully!
              </p>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
