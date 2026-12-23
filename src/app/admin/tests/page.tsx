"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Save, Sparkles } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useDemoData } from "@/components/common/DemoDataProvider";
import type { QuestionGenerationMode, TestAdminSettings } from "@/types";
import { formatDate } from "@/lib/utils";

export default function AdminTestsPage() {
  const { state, updateTestSettings, toggleCategory } = useDemoData();
  const [settings, setSettings] = useState<TestAdminSettings>(state.testSettings);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateTestSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AdminShell
      title="Test Management"
      subtitle="Configure exam defaults, enable/disable categories, and manage generation modes"
      actions={
        <Link href="/aptitude-test" className="vc-btn-royal px-4 py-2 text-xs">
          <Sparkles className="h-3.5 w-3.5" />
          Preview Test Flow
        </Link>
      }
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <form onSubmit={handleSave} className="vc-card space-y-5 p-6 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-base font-extrabold text-navy">Exam Defaults</h2>
            {saved && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Saved
              </span>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="vc-label">Default Duration (Minutes)</label>
              <input
                type="number"
                min={5}
                max={90}
                value={settings.defaultDurationMinutes}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    defaultDurationMinutes: Number(e.target.value),
                  })
                }
                className="vc-input"
              />
            </div>

            <div>
              <label className="vc-label">Default Generation Mode</label>
              <select
                value={settings.defaultMode}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    defaultMode: e.target.value as QuestionGenerationMode,
                  })
                }
                className="vc-input"
              >
                <option value="AI">AI Generated</option>
                <option value="Bank">Predefined Question Bank</option>
                <option value="Hybrid">Hybrid (AI + Bank)</option>
              </select>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl bg-canvas p-4">
            <label className="flex items-center justify-between text-xs font-semibold text-navy">
              <span>Enable Negative Marking</span>
              <input
                type="checkbox"
                checked={settings.negativeMarking}
                onChange={(e) =>
                  setSettings({ ...settings, negativeMarking: e.target.checked })
                }
                className="h-4 w-4 rounded border-slate-300 text-royal"
              />
            </label>
            {settings.negativeMarking && (
              <div>
                <label className="vc-label">Penalty per Wrong Answer</label>
                <input
                  type="number"
                  step={0.25}
                  min={0.25}
                  max={1}
                  value={settings.negativeMarkValue}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      negativeMarkValue: Number(e.target.value),
                    })
                  }
                  className="vc-input"
                />
              </div>
            )}
            <label className="flex items-center justify-between text-xs font-semibold text-navy">
              <span>Auto-Submit When Timer Hits Zero</span>
              <input
                type="checkbox"
                checked={settings.autoSubmitOnTimeout}
                onChange={(e) =>
                  setSettings({ ...settings, autoSubmitOnTimeout: e.target.checked })
                }
                className="h-4 w-4 rounded border-slate-300 text-royal"
              />
            </label>
            <label className="flex items-center justify-between text-xs font-semibold text-navy">
              <span>Show Explanations in Post-Test Review</span>
              <input
                type="checkbox"
                checked={settings.showInstantExplanationInReview}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    showInstantExplanationInReview: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded border-slate-300 text-royal"
              />
            </label>
          </div>

          <button type="submit" className="vc-btn-primary">
            <Save className="h-4 w-4" />
            Save Test Settings
          </button>
        </form>

        {/* Enable/Disable Categories */}
        <div className="vc-card p-6 lg:col-span-6">
          <h2 className="text-base font-extrabold text-navy">Aptitude Categories</h2>
          <p className="mt-0.5 text-xs text-ink-muted">
            Disabled categories are hidden from the public aptitude test setup screen.
          </p>
          <div className="mt-4 space-y-2.5">
            {state.categories.map((cat) => {
              const count = state.questions.filter((q) => q.categoryId === cat.id).length;
              return (
                <div
                  key={cat.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-canvas px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-bold text-navy">{cat.name}</p>
                    <p className="text-[11px] text-ink-muted">{count} bank questions</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCategory(cat.id)}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                      cat.enabled
                        ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                        : "bg-slate-200 text-slate-600 hover:bg-slate-300"
                    }`}
                  >
                    {cat.enabled ? "Enabled" : "Disabled"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Attempts Log */}
      <div className="vc-card mt-6 overflow-hidden">
        <div className="border-b border-slate-100 px-6 py-4">
          <h2 className="text-base font-extrabold text-navy">Latest Test Attempts</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-canvas text-ink-muted">
              <tr>
                <th className="px-6 py-3 font-semibold">Candidate</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Difficulty</th>
                <th className="px-4 py-3 font-semibold">Mode</th>
                <th className="px-4 py-3 font-semibold">Score</th>
                <th className="px-6 py-3 text-right font-semibold">Submitted</th>
              </tr>
            </thead>
            <tbody>
              {state.attempts.slice(0, 8).map((att) => (
                <tr key={att.id} className="border-t border-slate-100">
                  <td className="px-6 py-3 font-bold text-navy">{att.studentName}</td>
                  <td className="px-4 py-3">{att.categoryLabel}</td>
                  <td className="px-4 py-3">{att.difficulty}</td>
                  <td className="px-4 py-3">{att.mode}</td>
                  <td className="px-4 py-3 font-bold text-royal">{att.percentage}%</td>
                  <td className="px-6 py-3 text-right text-ink-muted">
                    {formatDate(att.submittedAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
