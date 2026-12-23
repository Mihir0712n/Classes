"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Clock,
  Eye,
  GraduationCap,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DemoBadge } from "@/components/common/DemoBadge";
import { CourseDetailModal } from "@/components/courses/CourseDetailModal";
import { useDemoData } from "@/components/common/DemoDataProvider";
import type { Course } from "@/types";
import { cn } from "@/lib/utils";

export default function CoursesPage() {
  const { state } = useDemoData();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalCourse, setModalCourse] = useState<Course | null>(null);

  const activeCourses = useMemo(
    () => state.courses.filter((c) => c.active),
    [state.courses]
  );

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(activeCourses.map((c) => c.category)))],
    [activeCourses]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activeCourses.filter((c) => {
      const matchCat = selectedCategory === "All" || c.category === selectedCategory;
      const matchQ =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [activeCourses, search, selectedCategory]);

  return (
    <PublicShell>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="vc-container">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Academic & Aptitude Catalog"
              title="Courses Designed for Real Results"
              description="Browse our structured coaching programs. Filter by category, preview full syllabi, or take a free diagnostic test to find the right starting batch."
            />
            <DemoBadge label="Editable Demo Fees via Admin" />
          </div>

          {/* Search & Filters */}
          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-semibold transition-all",
                    selectedCategory === cat
                      ? "bg-navy text-white shadow-sm"
                      : "border border-slate-200 bg-canvas text-ink-secondary hover:border-navy hover:text-navy"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses..."
                className="vc-input pl-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="py-14">
        <div className="vc-container">
          {filtered.length === 0 ? (
            <div className="vc-card mx-auto max-w-md p-10 text-center">
              <p className="text-base font-bold text-navy">No courses found</p>
              <p className="mt-1.5 text-sm text-ink-muted">
                Try clearing your search term or selecting &ldquo;All&rdquo; categories.
              </p>
              <button
                type="button"
                className="vc-btn-outline mt-5"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((course) => (
                <article key={course.id} className="vc-card-hover flex flex-col overflow-hidden">
                  <div className="relative h-44 w-full bg-slate-100">
                    <Image
                      src={course.image || "/images/gallery-classroom.jpg"}
                      alt={course.title}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-navy shadow-sm">
                      {course.category}
                    </span>
                    <span className="absolute right-3 top-3 rounded-full bg-royal px-2.5 py-1 text-[11px] font-semibold text-white">
                      {course.mode}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold text-royal">{course.badge}</p>
                    <h2 className="mt-1 text-lg font-bold text-navy">{course.title}</h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                      {course.shortDescription}
                    </p>

                    <div className="mt-4 space-y-1.5 rounded-xl bg-canvas p-3 text-xs text-ink-secondary">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-royal" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <GraduationCap className="h-3.5 w-3.5 text-royal" />
                        <span>{course.eligibility}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-3.5 w-3.5 text-royal" />
                        <span>{course.batchSize}</span>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
                          Program Fee
                        </p>
                        <p className="text-lg font-extrabold text-navy">{course.fees}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setModalCourse(course)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-navy hover:border-navy hover:bg-navy-soft"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Quick View
                        </button>
                        <Link
                          href={`/courses/${course.slug}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-navy px-3 py-2 text-xs font-semibold text-white hover:bg-navy-dark"
                        >
                          Details
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Bottom Aptitude Banner */}
          <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl border border-royal-border bg-royal-soft/60 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h3 className="text-xl font-extrabold text-navy">
                Not sure which program fits you best?
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Take a free 10-question diagnostic aptitude test and get personalized recommendations instantly.
              </p>
            </div>
            <Link href="/aptitude-test" className="vc-btn-royal shrink-0">
              <Sparkles className="h-4 w-4" />
              Take Free Aptitude Test
            </Link>
          </div>
        </div>
      </section>

      <CourseDetailModal
        course={modalCourse}
        onClose={() => setModalCourse(null)}
      />
    </PublicShell>
  );
}
