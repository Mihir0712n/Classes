"use client";

import React, { useState } from "react";
import { Edit2, Plus, Search, Trash2, X } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useDemoData } from "@/components/common/DemoDataProvider";
import type { Course } from "@/types";
import { slugify } from "@/lib/utils";

interface CourseFormState {
  title: string;
  category: string;
  badge: string;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  eligibility: string;
  fees: string;
  schedule: string;
  batchSize: string;
  mode: "Offline" | "Online" | "Hybrid";
  active: boolean;
}

const EMPTY_FORM: CourseFormState = {
  title: "",
  category: "Aptitude",
  badge: "New Batch",
  shortDescription: "",
  fullDescription: "",
  duration: "12 Weeks (72 Hours)",
  eligibility: "Undergraduates & Graduates",
  fees: "₹12,000",
  schedule: "Mon / Wed / Fri • 6:00 PM – 8:00 PM",
  batchSize: "Max 22 Students",
  mode: "Hybrid",
  active: true,
};

export default function AdminCoursesPage() {
  const { state, addCourse, updateCourse, deleteCourse } = useDemoData();
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CourseFormState>(EMPTY_FORM);

  const filtered = state.courses.filter((c) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q)
    );
  });

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (course: Course) => {
    setEditingId(course.id);
    setForm({
      title: course.title,
      category: course.category,
      badge: course.badge,
      shortDescription: course.shortDescription,
      fullDescription: course.fullDescription,
      duration: course.duration,
      eligibility: course.eligibility,
      fees: course.fees,
      schedule: course.schedule,
      batchSize: course.batchSize,
      mode: course.mode,
      active: course.active,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    if (editingId) {
      updateCourse(editingId, {
        ...form,
        slug: slugify(form.title),
      });
    } else {
      addCourse({
        ...form,
        slug: slugify(form.title) || `course-${Date.now()}`,
        popular: true,
        image: "/images/gallery-classroom.jpg",
        highlights: [
          "Structured weekly concept sessions & worksheets",
          "Timed practice tests with detailed performance analytics",
          "Dedicated doubt resolution & mentor feedback",
        ],
        syllabus: [
          {
            module: "Core Foundations",
            topics: ["Concept Review", "Guided Practice", "Timed Drills"],
          },
        ],
      });
    }
    setModalOpen(false);
  };

  return (
    <AdminShell
      title="Course Management"
      subtitle="Add, edit, toggle active status, or remove demo catalog courses"
      actions={
        <button type="button" onClick={openAdd} className="vc-btn-primary px-4 py-2 text-xs">
          <Plus className="h-4 w-4" />
          Add Course
        </button>
      }
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses by title or category..."
            className="vc-input pl-10"
          />
        </div>
        <span className="text-xs font-semibold text-ink-muted">
          Showing {filtered.length} of {state.courses.length} courses
        </span>
      </div>

      <div className="vc-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-canvas text-ink-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">Course Title</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Duration</th>
                <th className="px-4 py-3 font-semibold">Fees</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((course) => (
                <tr key={course.id} className="border-t border-slate-100 hover:bg-canvas/50">
                  <td className="px-5 py-3.5">
                    <p className="font-bold text-navy">{course.title}</p>
                    <p className="text-[11px] text-ink-muted">{course.eligibility}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="rounded-full bg-royal-soft px-2.5 py-0.5 font-semibold text-royal">
                      {course.category}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-ink-secondary">{course.duration}</td>
                  <td className="px-4 py-3.5 font-bold text-navy">{course.fees}</td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => updateCourse(course.id, { active: !course.active })}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                        course.active
                          ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                          : "bg-slate-200 text-slate-600 hover:bg-slate-300"
                      }`}
                    >
                      {course.active ? "Active" : "Inactive"}
                    </button>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(course)}
                        className="rounded-lg border border-slate-200 p-1.5 text-navy hover:bg-navy-soft"
                        title="Edit course"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCourse(course.id)}
                        className="rounded-lg border border-slate-200 p-1.5 text-rose-600 hover:bg-rose-50"
                        title="Delete course"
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

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-extrabold text-navy">
                {editingId ? "Edit Course" : "Add New Course"}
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
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="vc-label">Course Title *</label>
                  <input
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="vc-input"
                  />
                </div>
                <div>
                  <label className="vc-label">Category</label>
                  <input
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="vc-input"
                  />
                </div>
                <div>
                  <label className="vc-label">Fees</label>
                  <input
                    value={form.fees}
                    onChange={(e) => setForm({ ...form, fees: e.target.value })}
                    className="vc-input"
                  />
                </div>
                <div>
                  <label className="vc-label">Duration</label>
                  <input
                    value={form.duration}
                    onChange={(e) => setForm({ ...form, duration: e.target.value })}
                    className="vc-input"
                  />
                </div>
                <div>
                  <label className="vc-label">Mode</label>
                  <select
                    value={form.mode}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        mode: e.target.value as CourseFormState["mode"],
                      })
                    }
                    className="vc-input"
                  >
                    <option value="Hybrid">Hybrid</option>
                    <option value="Offline">Offline</option>
                    <option value="Online">Online</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="vc-label">Eligibility</label>
                  <input
                    value={form.eligibility}
                    onChange={(e) => setForm({ ...form, eligibility: e.target.value })}
                    className="vc-input"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="vc-label">Short Description</label>
                  <textarea
                    rows={2}
                    value={form.shortDescription}
                    onChange={(e) =>
                      setForm({ ...form, shortDescription: e.target.value })
                    }
                    className="vc-input"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="vc-label">Full Description</label>
                  <textarea
                    rows={3}
                    value={form.fullDescription}
                    onChange={(e) =>
                      setForm({ ...form, fullDescription: e.target.value })
                    }
                    className="vc-input"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold text-navy">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={(e) => setForm({ ...form, active: e.target.checked })}
                  className="h-4 w-4 rounded border-slate-300 text-royal"
                />
                Visible / Active on Public Website
              </label>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="vc-btn-outline"
                >
                  Cancel
                </button>
                <button type="submit" className="vc-btn-primary">
                  {editingId ? "Save Changes" : "Create Course"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
