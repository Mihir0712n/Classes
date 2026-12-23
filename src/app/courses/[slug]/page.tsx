"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  Sparkles,
  Users,
} from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { useDemoData } from "@/components/common/DemoDataProvider";

export default function CourseDetailPage() {
  const params = useParams<{ slug: string }>();
  const { state } = useDemoData();
  const course = state.courses.find((c) => c.slug === params.slug);

  if (!course) {
    return (
      <PublicShell>
        <div className="vc-container py-20 text-center">
          <h1 className="text-2xl font-extrabold text-navy">Course Not Found</h1>
          <p className="mt-2 text-sm text-ink-muted">
            This course may have been renamed or removed from the demo catalog.
          </p>
          <Link href="/courses" className="vc-btn-primary mt-6">
            <ArrowLeft className="h-4 w-4" />
            Back to All Courses
          </Link>
        </div>
      </PublicShell>
    );
  }

  return (
    <PublicShell>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="vc-container">
          <Link
            href="/courses"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-navy"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Courses
          </Link>

          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-royal-soft px-3 py-1 text-xs font-semibold text-royal">
                  {course.category}
                </span>
                <span className="rounded-full bg-amber-soft px-3 py-1 text-xs font-semibold text-amber-800">
                  {course.badge}
                </span>
                <span className="rounded-full bg-navy-soft px-3 py-1 text-xs font-semibold text-navy">
                  {course.mode}
                </span>
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                {course.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {course.fullDescription}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={`/contact?course=${encodeURIComponent(course.title)}`}
                  className="vc-btn-primary"
                >
                  Enquire About This Batch
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={
                    course.aptitudeCategoryId
                      ? `/aptitude-test?category=${course.aptitudeCategoryId}`
                      : "/aptitude-test"
                  }
                  className="vc-btn-amber"
                >
                  <Sparkles className="h-4 w-4" />
                  Take Related Aptitude Test
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-elevated">
                <div className="relative h-52 w-full">
                  <Image
                    src={course.image || "/images/gallery-classroom.jpg"}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4 p-6">
                  <div>
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-ink-muted">
                      <GraduationCap className="h-3.5 w-3.5 text-royal" />
                      Demo Fee
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-navy">{course.fees}</p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-ink-muted">
                      <Clock className="h-3.5 w-3.5 text-royal" />
                      Duration
                    </p>
                    <p className="mt-1 text-sm font-bold text-navy">{course.duration}</p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-ink-muted">
                      <Users className="h-3.5 w-3.5 text-royal" />
                      Batch Size
                    </p>
                    <p className="mt-1 text-sm font-bold text-navy">{course.batchSize}</p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-ink-muted">
                      <Calendar className="h-3.5 w-3.5 text-royal" />
                      Schedule
                    </p>
                    <p className="mt-1 text-xs font-semibold text-navy">{course.schedule}</p>
                  </div>
                  <div className="col-span-2 border-t border-slate-100 pt-3">
                    <p className="text-[11px] font-semibold uppercase text-ink-muted">
                      Eligibility
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-ink">
                      {course.eligibility}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights & Syllabus */}
      <section className="py-14">
        <div className="vc-container grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="vc-card p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-navy">Program Highlights</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {course.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 rounded-xl bg-canvas p-3.5 text-sm text-ink-secondary"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="vc-card p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-navy">Detailed Curriculum</h2>
              <div className="mt-5 space-y-4">
                {course.syllabus.map((mod) => (
                  <div
                    key={mod.module}
                    className="rounded-2xl border border-slate-200 bg-canvas p-5"
                  >
                    <h3 className="text-sm font-bold text-navy">{mod.module}</h3>
                    <ul className="mt-2.5 space-y-1.5">
                      {mod.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-center gap-2 text-sm text-ink-muted"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-royal" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl bg-navy p-6 text-white shadow-elevated">
              <h3 className="text-lg font-extrabold text-white">
                Check Your Readiness First
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Attempt a free timed aptitude test before enrolling to measure your baseline accuracy and speed.
              </p>
              <Link
                href={
                  course.aptitudeCategoryId
                    ? `/aptitude-test?category=${course.aptitudeCategoryId}`
                    : "/aptitude-test"
                }
                className="vc-btn-amber mt-5 w-full"
              >
                <Sparkles className="h-4 w-4" />
                Start Diagnostic Test
              </Link>
            </div>
            <div className="vc-card p-6">
              <h3 className="text-base font-bold text-navy">Need Batch Guidance?</h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                Speak with our academic counselors for demo class slots, fee installment plans, or scholarship details.
              </p>
              <Link
                href={`/contact?course=${encodeURIComponent(course.title)}`}
                className="vc-btn-outline mt-4 w-full"
              >
                Request Callback
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </PublicShell>
  );
}
