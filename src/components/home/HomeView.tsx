"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  Laptop,
  Layers,
  Quote,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { useDemoData } from "@/components/common/DemoDataProvider";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DemoBadge } from "@/components/common/DemoBadge";
import {
  METHODOLOGY_STEPS,
  SEED_TOPPER_STORIES,
  WHY_CHOOSE_US,
} from "@/services/mock/seedData";

function WhyIcon({ name }: { name: string }) {
  const cls = "h-5 w-5 text-royal";
  switch (name) {
    case "sparkles":
      return <Sparkles className={cls} />;
    case "users":
      return <Users className={cls} />;
    case "award":
      return <Award className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "file-text":
      return <FileText className={cls} />;
    case "laptop":
      return <Laptop className={cls} />;
    default:
      return <CheckCircle2 className={cls} />;
  }
}

export function HomeView() {
  const { state } = useDemoData();
  const { website, courses, achievements, testimonials } = state;
  const activeCourses = courses.filter((c) => c.active);
  const popularCourses = activeCourses.filter((c) => c.popular).slice(0, 6);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-royal/5 blur-3xl"
        />
        <div className="vc-container grid items-center gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-royal-border bg-royal-soft px-3.5 py-1.5 text-xs font-semibold text-royal">
              <Sparkles className="h-3.5 w-3.5" />
              {website.heroEyebrow}
            </span>
            <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-navy sm:text-4xl lg:text-[46px]">
              {website.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[17px]">
              {website.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/courses" className="vc-btn-primary px-6 py-3.5 text-sm">
                Explore Courses
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/aptitude-test" className="vc-btn-amber px-6 py-3.5 text-sm">
                <Sparkles className="h-4 w-4" />
                Take Free Aptitude Test
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-ink-muted sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                No registration required for tests
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Instant PDF score reports
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Small batches (Max 22)
              </span>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-navy-soft shadow-elevated">
              <Image
                src="/images/hero-classroom.jpg"
                alt="Students learning in a structured classroom at VidyaCrest Academy"
                width={760}
                height={520}
                priority
                className="h-[320px] w-full object-cover sm:h-[420px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
                <div className="rounded-2xl border border-white/20 bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-soft text-amber-accent">
                      <TrendingUp className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-navy">98.4% Top Score</p>
                      <p className="text-[11px] font-medium text-ink-muted">
                        Tracked Student Cohort 2026
                      </p>
                    </div>
                  </div>
                </div>
                <DemoBadge
                  label="AI Test Ready • No Login"
                  className="bg-white/95 shadow-md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INSTITUTE STATISTICS */}
      <section className="border-b border-slate-200/70 bg-navy py-10 text-white">
        <div className="vc-container grid grid-cols-2 gap-6 lg:grid-cols-4">
          {website.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-5 text-center sm:text-left"
            >
              <p className="text-2xl font-extrabold text-amber-accent sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-white">{stat.label}</p>
              <p className="mt-0.5 text-xs text-slate-300">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. POPULAR COURSES */}
      <section className="py-16 sm:py-20">
        <div className="vc-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Structured Programs"
              title="Popular Courses & Tracks"
              description="Expert-led programs engineered for strong conceptual clarity, exam speed, and measurable assessment gains."
            />
            <Link href="/courses" className="vc-btn-outline shrink-0">
              View All Courses
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {popularCourses.map((course) => (
              <div key={course.id} className="vc-card-hover flex flex-col overflow-hidden">
                {course.image && (
                  <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-navy shadow-sm">
                      {course.category}
                    </span>
                    <span className="absolute right-3 top-3 rounded-full bg-royal px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
                      {course.mode}
                    </span>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold text-royal">
                    <span>{course.badge}</span>
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <Clock className="h-3.5 w-3.5" />
                      {course.duration}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-navy">{course.title}</h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-muted">
                    {course.shortDescription}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wide text-ink-muted">
                        Course Fee
                      </p>
                      <p className="text-base font-extrabold text-navy">{course.fees}</p>
                    </div>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-navy-soft px-3.5 py-2 text-xs font-bold text-navy transition-colors hover:bg-navy hover:text-white"
                    >
                      Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="border-y border-slate-200/70 bg-white py-16 sm:py-20">
        <div className="vc-container">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Built for Measurable Academic Growth"
            description="Every detail—from batch limits to instant diagnostic reports—exists to help students learn with clarity and confidence."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.title} className="vc-card-hover p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-royal-soft">
                  <WhyIcon name={item.icon} />
                </div>
                <h3 className="text-base font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TEACHING METHODOLOGY */}
      <section className="py-16 sm:py-20">
        <div className="vc-container">
          <SectionHeading
            eyebrow="Our Methodology"
            title="A Proven 4-Step Learning Cycle"
            description="Structured diagnostics, focused teaching, adaptive practice, and clear mentor feedback eliminate guesswork."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY_STEPS.map((step) => (
              <div
                key={step.number}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-sm font-extrabold text-amber-accent">
                  {step.number}
                </span>
                <h3 className="mt-4 text-base font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. STUDENT ACHIEVEMENTS */}
      <section className="border-y border-slate-200/70 bg-white py-16 sm:py-20">
        <div className="vc-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Results & Merit"
              title="Student Achievements That Speak"
              description="Consistent distinction across board exams, competitive entrances, and technical placement assessments."
            />
            <Link href="/results" className="vc-btn-outline shrink-0">
              See Full Results
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.slice(0, 4).map((ach) => (
              <div
                key={ach.id}
                className="rounded-2xl border border-slate-200 bg-canvas p-6 transition-colors hover:border-royal-border hover:bg-white"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-amber-soft px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                    {ach.year}
                  </span>
                  <GraduationCap className="h-5 w-5 text-royal" />
                </div>
                <p className="mt-4 text-2xl font-extrabold text-navy">{ach.metric}</p>
                <h3 className="mt-1 text-sm font-bold text-ink">{ach.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {ach.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {SEED_TOPPER_STORIES.map((story) => (
              <div
                key={story.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-royal">{story.category}</span>
                  <span className="rounded-lg bg-navy px-2.5 py-1 text-xs font-extrabold text-amber-accent">
                    {story.score}
                  </span>
                </div>
                <h4 className="mt-3 text-base font-bold text-navy">{story.name}</h4>
                <p className="text-xs font-medium text-ink-muted">{story.exam}</p>
                <p className="mt-2 text-xs font-semibold text-emerald-700">
                  {story.highlight}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="py-16 sm:py-20">
        <div className="vc-container">
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by Students & Parents"
            description="Real stories from learners who turned weekly diagnostic feedback into lasting academic confidence."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.slice(0, 4).map((tm) => (
              <article key={tm.id} className="vc-card flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-amber-accent">
                      {Array.from({ length: tm.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-slate-200" />
                  </div>
                  <p className="text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                    &ldquo;{tm.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div>
                    <p className="text-sm font-bold text-navy">{tm.name}</p>
                    <p className="text-xs text-ink-muted">
                      {tm.role} • {tm.context}
                    </p>
                  </div>
                  <span className="rounded-full bg-navy-soft px-2.5 py-1 text-[11px] font-semibold text-navy">
                    {tm.type}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA BANNER */}
      <section className="pb-16 sm:pb-20">
        <div className="vc-container">
          <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-12 text-center shadow-elevated sm:px-12 sm:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-royal/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-amber-accent/20 blur-3xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-amber-accent">
                <Sparkles className="h-3.5 w-3.5" />
                Free Diagnostic • No Account Required
              </span>
              <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
                Ready to Discover Your Aptitude Score?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Pick a category, difficulty, and mode (AI, Question Bank, or Hybrid). Complete your timed test and download a detailed PDF performance report in minutes.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link href="/aptitude-test" className="vc-btn-amber px-6 py-3.5">
                  Start Free Aptitude Test
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Talk to an Advisor
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
