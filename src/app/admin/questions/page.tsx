"use client";

import React, { useMemo, useState } from "react";
import { Edit2, Plus, Search, Trash2, X } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useDemoData } from "@/components/common/DemoDataProvider";
import type { AptitudeCategoryId, DifficultyLevel, Question } from "@/types";

interface QFormState {
  categoryId: AptitudeCategoryId;
  difficulty: DifficultyLevel;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  source: "Bank" | "AI";
}

const EMPTY_Q: QFormState = {
  categoryId: "quantitative-aptitude",
  difficulty: "Medium",
  question: "",
  optionA: "",
  optionB: "",
  optionC: "",
  optionD: "",
  correctIndex: 0,
  explanation: "",
  source: "Bank",
};

export default function AdminQuestionsPage() {
  const { state, addQuestion, updateQuestion, deleteQuestion } = useDemoData();
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState<string>("all");
  const [diffFilter, setDiffFilter] = useState<string>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<QFormState>(EMPTY_Q);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.questions.filter((item) => {
      const matchCat = catFilter === "all" || item.categoryId === catFilter;
      const matchDiff = diffFilter === "all" || item.difficulty === diffFilter;
      const matchQ =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.explanation.toLowerCase().includes(q);
      return matchCat && matchDiff && matchQ;
    });
  }, [state.questions, search, catFilter, diffFilter]);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_Q);
    setModalOpen(true);
  };

  const openEdit = (item: Question) => {
    setEditingId(item.id);
    setForm({
      categoryId: item.categoryId,
      difficulty: item.difficulty,
      question: item.question,
      optionA: item.options[0],
      optionB: item.options[1],
      optionC: item.options[2],
      optionD: item.options[3],
      correctIndex: item.correctIndex,
      explanation: item.explanation,
      source: item.source,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const catName =
      state.categories.find((c) => c.id === form.categoryId)?.name ??
      "Quantitative Aptitude";
    const payload = {
      categoryId: form.categoryId,
      categoryName: catName,
      difficulty: form.difficulty,
      question: form.question.trim(),
      options: [
        form.optionA.trim(),
        form.optionB.trim(),
        form.optionC.trim(),
        form.optionD.trim(),
      ] as [string, string, string, string],
      correctIndex: form.correctIndex,
      explanation: form.explanation.trim(),
      source: form.source,
    };
    if (editingId) {
      updateQuestion(editingId, payload);
    } else {
      addQuestion(payload);
    }
    setModalOpen(false);
  };

  return (
    <AdminShell
      title="Question Bank Management"
      subtitle="Add, edit, search, and filter MCQs used in Bank & Hybrid aptitude tests"
      actions={
        <button type="button" onClick={openAdd} className="vc-btn-primary px-4 py-2 text-xs">
          <Plus className="h-4 w-4" />
          Add Question
        </button>
      }
    >
      <div className="mb-5 grid gap-3 sm:grid-cols-4">
        <div className="relative sm:col-span-2">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search question text or explanation..."
            className="vc-input pl-10"
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="vc-input"
        >
          <option value="all">All Categories</option>
          {state.categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          value={diffFilter}
          onChange={(e) => setDiffFilter(e.target.value)}
          className="vc-input"
        >
          <option value="all">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      <p className="mb-3 text-xs font-semibold text-ink-muted">
        Showing {filtered.length} of {state.questions.length} questions
      </p>

      <div className="space-y-3">
        {filtered.map((q) => (
          <div key={q.id} className="vc-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-royal-soft px-2.5 py-0.5 text-[11px] font-semibold text-royal">
                  {q.categoryName}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                  {q.difficulty}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    q.source === "AI"
                      ? "bg-amber-soft text-amber-800"
                      : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {q.source}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(q)}
                  className="rounded-lg border border-slate-200 p-1.5 text-navy hover:bg-navy-soft"
                  title="Edit question"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteQuestion(q.id)}
                  className="rounded-lg border border-slate-200 p-1.5 text-rose-600 hover:bg-rose-50"
                  title="Delete question"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <p className="mt-2.5 text-sm font-bold text-navy">{q.question}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {q.options.map((opt, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg border px-3 py-1.5 text-xs ${
                    idx === q.correctIndex
                      ? "border-emerald-300 bg-emerald-50 font-bold text-emerald-900"
                      : "border-slate-200 bg-canvas text-ink-secondary"
                  }`}
                >
                  {["A", "B", "C", "D"][idx]}. {opt}
                </div>
              ))}
            </div>
            <p className="mt-2.5 text-xs text-ink-muted">
              <strong className="text-navy">Explanation:</strong> {q.explanation}
            </p>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-extrabold text-navy">
                {editingId ? "Edit Question" : "Add Question"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-slate-200 p-1.5 text-slate-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="vc-label">Category</label>
                  <select
                    value={form.categoryId}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        categoryId: e.target.value as AptitudeCategoryId,
                      })
                    }
                    className="vc-input"
                  >
                    {state.categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="vc-label">Difficulty</label>
                  <select
                    value={form.difficulty}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        difficulty: e.target.value as DifficultyLevel,
                      })
                    }
                    className="vc-input"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="vc-label">Question Prompt *</label>
                <textarea
                  required
                  rows={2}
                  value={form.question}
                  onChange={(e) => setForm({ ...form, question: e.target.value })}
                  className="vc-input"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="vc-label">Option A *</label>
                  <input
                    required
                    value={form.optionA}
                    onChange={(e) => setForm({ ...form, optionA: e.target.value })}
                    className="vc-input"
                  />
                </div>
                <div>
                  <label className="vc-label">Option B *</label>
                  <input
                    required
                    value={form.optionB}
                    onChange={(e) => setForm({ ...form, optionB: e.target.value })}
                    className="vc-input"
                  />
                </div>
                <div>
                  <label className="vc-label">Option C *</label>
                  <input
                    required
                    value={form.optionC}
                    onChange={(e) => setForm({ ...form, optionC: e.target.value })}
                    className="vc-input"
                  />
                </div>
                <div>
                  <label className="vc-label">Option D *</label>
                  <input
                    required
                    value={form.optionD}
                    onChange={(e) => setForm({ ...form, optionD: e.target.value })}
                    className="vc-input"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="vc-label">Correct Answer</label>
                  <select
                    value={form.correctIndex}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        correctIndex: Number(e.target.value) as 0 | 1 | 2 | 3,
                      })
                    }
                    className="vc-input"
                  >
                    <option value={0}>Option A</option>
                    <option value={1}>Option B</option>
                    <option value={2}>Option C</option>
                    <option value={3}>Option D</option>
                  </select>
                </div>
                <div>
                  <label className="vc-label">Source Tag</label>
                  <select
                    value={form.source}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        source: e.target.value as "Bank" | "AI",
                      })
                    }
                    className="vc-input"
                  >
                    <option value="Bank">Question Bank</option>
                    <option value="AI">AI Sample</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="vc-label">Explanation *</label>
                <textarea
                  required
                  rows={2}
                  value={form.explanation}
                  onChange={(e) => setForm({ ...form, explanation: e.target.value })}
                  className="vc-input"
                />
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="vc-btn-outline"
                >
                  Cancel
                </button>
                <button type="submit" className="vc-btn-primary">
                  {editingId ? "Update Question" : "Save Question"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
