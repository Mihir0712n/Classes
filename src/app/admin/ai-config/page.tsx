"use client";

import React, { useState } from "react";
import { Bot, CheckCircle2, KeyRound, Save, ShieldAlert } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { DemoBadge } from "@/components/common/DemoBadge";
import { useDemoData } from "@/components/common/DemoDataProvider";
import type { AIConfigSettings, DifficultyLevel } from "@/types";
import { formatDateTime } from "@/lib/utils";

export default function AdminAIConfigPage() {
  const { state, updateAIConfig } = useDemoData();
  const [form, setForm] = useState<AIConfigSettings>(state.aiConfig);
  const [apiKeyPlaceholder, setApiKeyPlaceholder] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateAIConfig({
      ...form,
      apiKeyConfigured: apiKeyPlaceholder.trim().length > 0 ? false : form.apiKeyConfigured,
      maskedKeyHint: apiKeyPlaceholder.trim()
        ? "Placeholder saved (never stored/exposed in production frontend)"
        : form.maskedKeyHint,
    });
    setApiKeyPlaceholder("");
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AdminShell
      title="AI Configuration"
      subtitle="Configure LLM provider parameters, system prompt, and question generation defaults"
      actions={<DemoBadge label="Simulation Active • No Key Required" />}
    >
      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-border bg-amber-soft p-4 text-xs text-amber-900">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
        <div>
          <p className="font-bold">Security Notice: API Keys Stay Server-Side</p>
          <p className="mt-0.5 leading-relaxed">
            Real OpenAI keys are never exposed in frontend code. In production, configure{" "}
            <code className="rounded bg-white/70 px-1 font-semibold">OPENAI_API_KEY</code>{" "}
            inside <code className="rounded bg-white/70 px-1 font-semibold">backend/.env</code>.
            This UI saves preferences locally for client presentation demo purposes only.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <form onSubmit={handleSave} className="vc-card space-y-5 p-6 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-royal-soft text-royal">
                <Bot className="h-5 w-5" />
              </div>
              <h2 className="text-base font-extrabold text-navy">Provider &amp; Model Settings</h2>
            </div>
            {saved && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Saved
              </span>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="vc-label">AI Provider</label>
              <select
                value={form.provider}
                onChange={(e) =>
                  setForm({
                    ...form,
                    provider: e.target.value as AIConfigSettings["provider"],
                  })
                }
                className="vc-input"
              >
                <option value="OpenAI">OpenAI</option>
                <option value="Azure OpenAI">Azure OpenAI</option>
                <option value="Anthropic (Planned)">Anthropic (Planned)</option>
              </select>
            </div>

            <div>
              <label className="vc-label">Model</label>
              <select
                value={form.model}
                onChange={(e) => setForm({ ...form, model: e.target.value })}
                className="vc-input"
              >
                <option value="gpt-4o-mini">gpt-4o-mini (Fast &amp; Cost-Effective)</option>
                <option value="gpt-4o">gpt-4o (Highest Reasoning)</option>
                <option value="gpt-4.1-mini">gpt-4.1-mini</option>
              </select>
            </div>

            <div>
              <label className="vc-label">Default Difficulty</label>
              <select
                value={form.defaultDifficulty}
                onChange={(e) =>
                  setForm({
                    ...form,
                    defaultDifficulty: e.target.value as DifficultyLevel,
                  })
                }
                className="vc-input"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div>
              <label className="vc-label">Default AI Question Count</label>
              <input
                type="number"
                min={5}
                max={30}
                value={form.defaultAIQuestionCount}
                onChange={(e) =>
                  setForm({
                    ...form,
                    defaultAIQuestionCount: Number(e.target.value),
                  })
                }
                className="vc-input"
              />
            </div>

            <div>
              <label className="vc-label">Temperature ({form.temperature})</label>
              <input
                type="range"
                min={0}
                max={1}
                step={0.1}
                value={form.temperature}
                onChange={(e) =>
                  setForm({ ...form, temperature: Number(e.target.value) })
                }
                className="mt-2 w-full accent-royal"
              />
            </div>

            <div>
              <label className="vc-label">Hybrid AI Share ({form.hybridAIRatio}%)</label>
              <input
                type="range"
                min={20}
                max={80}
                step={10}
                value={form.hybridAIRatio}
                onChange={(e) =>
                  setForm({ ...form, hybridAIRatio: Number(e.target.value) })
                }
                className="mt-2 w-full accent-amber-accent"
              />
            </div>
          </div>

          <div>
            <label className="vc-label">API Key Configuration Placeholder (Server-Only)</label>
            <div className="relative">
              <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                value={apiKeyPlaceholder}
                onChange={(e) => setApiKeyPlaceholder(e.target.value)}
                placeholder="sk-... (stored securely in backend/.env in production)"
                className="vc-input pl-10"
              />
            </div>
            <p className="mt-1 text-[11px] text-ink-muted">Status: {form.maskedKeyHint}</p>
          </div>

          <div>
            <label className="vc-label">System Prompt Template</label>
            <textarea
              rows={5}
              value={form.systemPrompt}
              onChange={(e) => setForm({ ...form, systemPrompt: e.target.value })}
              className="vc-input font-mono text-xs leading-relaxed"
            />
          </div>

          <label className="flex items-center gap-2 text-xs font-semibold text-navy">
            <input
              type="checkbox"
              checked={form.demoSimulationEnabled}
              onChange={(e) =>
                setForm({ ...form, demoSimulationEnabled: e.target.checked })
              }
              className="h-4 w-4 rounded border-slate-300 text-royal"
            />
            Keep Demo Simulation Enabled (no API key required)
          </label>

          <button type="submit" className="vc-btn-primary">
            <Save className="h-4 w-4" />
            Save AI Configuration
          </button>
        </form>

        {/* AI Generation Logs */}
        <div className="vc-card overflow-hidden lg:col-span-5">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="text-base font-extrabold text-navy">
              Recent AI Generation Logs
            </h2>
            <p className="text-xs text-ink-muted">
              Updated live whenever a student launches an AI or Hybrid test
            </p>
          </div>
          <div className="divide-y divide-slate-100">
            {state.aiLogs.slice(0, 12).map((log) => (
              <div key={log.id} className="px-6 py-3.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-navy">{log.category}</span>
                  <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[10px] font-bold text-amber-800">
                    {log.status}
                  </span>
                </div>
                <p className="mt-1 text-ink-muted">
                  {log.mode} • {log.difficulty} • {log.generatedCount} Qs •{" "}
                  {log.latencyMs}ms
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {log.model} • {formatDateTime(log.timestamp)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
