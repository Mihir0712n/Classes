"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import type { Course } from "@/types";

interface CourseDetailModalProps {
  course: Course | null;
  onClose: () => void;
}

export function CourseDetailModal({ course, onClose }: CourseDetailModalProps) {
  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-100 bg-white px-6 py-5">
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-royal-soft px-2.5 py-0.5 text-xs font-semibold text-royal">
                {course.category}
              </span>
              <span className="rounded-full bg-amber-soft px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                {course.mode}
              </span>
            </div>
            <h2
              id="course-modal-title"
              className="text-xl font-extrabold text-navy sm:text-2xl"
            >
              {course.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-navy"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <p className="text-sm leading-relaxed text-ink-muted">
            {course.fullDescription}
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl bg-canvas p-3">
              <p className="flex items-center gap-1 text-[11px] font-semibold uppercase text-ink-muted">
                <Clock className="h-3.5 w-3.5 text-royal" />
                Duration
              </p>
              <p className="mt-1 text-xs font-bold text-navy">{course.duration}</p>
            </div>
            <div className="rounded-xl bg-canvas p-3">
              <p className="flex items-center gap-1 text-[11px] font-semibold uppercase text-ink-muted">
                <GraduationCap className="h-3.5 w-3.5 text-royal" />
                Fees
              </p>
              <p className="mt-1 text-sm font-extrabold text-navy">{course.fees}</p>
            </div>
            <div className="rounded-xl bg-canvas p-3">
              <p className="flex items-center gap-1 text-[11px] font-semibold uppercase text-ink-muted">
                <Users className="h-3.5 w-3.5 text-royal" />
                Batch
              </p>
              <p className="mt-1 text-xs font-bold text-navy">{course.batchSize}</p>
            </div>
            <div className="rounded-xl bg-canvas p-3">
              <p className="flex items-center gap-1 text-[11px] font-semibold uppercase text-ink-muted">
                <BookOpen className="h-3.5 w-3.5 text-royal" />
                Eligibility
              </p>
              <p className="mt-1 text-xs font-bold text-navy">{course.eligibility}</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-navy">Key Highlights</h3>
            <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {course.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-xs text-ink-secondary">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-navy">Syllabus Snapshot</h3>
            <div className="mt-2.5 space-y-2.5">
              {course.syllabus.map((mod) => (
                <div
                  key={mod.module}
                  className="rounded-xl border border-slate-200 bg-canvas p-3.5"
                >
                  <p className="text-xs font-bold text-navy">{mod.module}</p>
                  <p className="mt-1 text-xs text-ink-muted">{mod.topics.join(" • ")}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
            <Link
              href={`/contact?course=${encodeURIComponent(course.title)}`}
              className="vc-btn-primary flex-1"
              onClick={onClose}
            >
              Enquire Now
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={
                course.aptitudeCategoryId
                  ? `/aptitude-test?category=${course.aptitudeCategoryId}`
                  : "/aptitude-test"
              }
              className="vc-btn-amber flex-1"
              onClick={onClose}
            >
              <Sparkles className="h-4 w-4" />
              Practice Free Test
            </Link>
            <Link
              href={`/courses/${course.slug}`}
              className="vc-btn-outline w-full sm:w-auto"
              onClick={onClose}
            >
              Full Page
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
