"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  GraduationCap,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DemoBadge } from "@/components/common/DemoBadge";
import { useDemoData } from "@/components/common/DemoDataProvider";
import {
  METHODOLOGY_STEPS,
  SEED_FACULTY,
  WHY_CHOOSE_US,
} from "@/services/mock/seedData";

export default function AboutPage() {
  const { state } = useDemoData();
  const { website, achievements } = state;

  return (
    <PublicShell>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-20">
        <div className="vc-container grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-royal-border bg-royal-soft px-3.5 py-1 text-xs font-semibold text-royal">
              <GraduationCap className="h-3.5 w-3.5" />
              About {website.instituteName}
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[42px]">
              Personal Mentorship Meets Smart Assessment
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {website.aboutIntro}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {website.aboutSecondary}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/courses" className="vc-btn-primary">
                Explore Programs
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/aptitude-test" className="vc-btn-outline">
                <Sparkles className="h-4 w-4 text-royal" />
                Try Free Aptitude Test
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-elevated">
              <Image
                src="/images/about-mentoring.jpg"
                alt="Faculty mentoring students at Mihir Academy"
                width={720}
                height={480}
                className="h-[320px] w-full object-cover sm:h-[400px]"
              />
              <div className="absolute bottom-4 left-4 rounded-2xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-wide text-royal">
                  Established {website.foundedYear}
                </p>
                <p className="text-lg font-extrabold text-navy">
                  15+ Years of Academic Trust
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="vc-container grid gap-6 md:grid-cols-2">
          <div className="vc-card p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-soft text-royal">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-extrabold text-navy">Our Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              {website.mission}
            </p>
          </div>
          <div className="vc-card p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-soft text-amber-accent">
              <Compass className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-extrabold text-navy">Our Vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              {website.vision}
            </p>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="vc-container">
          <SectionHeading
            eyebrow="Teaching Methodology"
            title="How We Turn Potential Into Top Scores"
            description="Every cohort follows our disciplined diagnostic-to-mastery framework."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY_STEPS.map((step) => (
              <div key={step.number} className="rounded-2xl border border-slate-200 bg-canvas p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-sm font-extrabold text-amber-accent">
                  {step.number}
                </span>
                <h3 className="mt-4 text-base font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Students Choose Us */}
      <section className="py-16">
        <div className="vc-container">
          <SectionHeading
            eyebrow="Student First"
            title="Why Students & Parents Choose Us"
            description="Transparent progress reporting, committed mentors, and modern assessment tools."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.title} className="vc-card flex gap-4 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-navy">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="vc-container">
          <SectionHeading
            eyebrow="Leadership & Faculty"
            title="Learn From Dedicated Subject Specialists"
            description="Experienced educators who teach full-time, track student analytics weekly, and stay approachable."
          />
          <div className="mt-4 flex justify-center">
            <DemoBadge label="Sample / Dummy Faculty Data" />
          </div>
          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {SEED_FACULTY.map((member) => (
              <article key={member.id} className="vc-card-hover overflow-hidden">
                <div className="relative h-64 w-full bg-slate-100">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-flex items-center gap-1 rounded-full bg-royal-soft px-2.5 py-0.5 text-[11px] font-semibold text-royal">
                    <Users className="h-3 w-3" />
                    {member.experience}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-navy">{member.name}</h3>
                  <p className="text-xs font-semibold text-amber-700">{member.role}</p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {member.qualification} • {member.subjects}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats & Achievements */}
      <section className="py-16">
        <div className="vc-container">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {website.stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-navy p-6 text-white">
                <p className="text-3xl font-extrabold text-amber-accent">{s.value}</p>
                <p className="mt-1 text-sm font-semibold">{s.label}</p>
                <p className="mt-0.5 text-xs text-slate-300">{s.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((ach) => (
              <div key={ach.id} className="vc-card p-5">
                <Award className="h-5 w-5 text-royal" />
                <p className="mt-3 text-xl font-extrabold text-navy">{ach.metric}</p>
                <h3 className="text-sm font-bold text-ink">{ach.title}</h3>
                <p className="mt-1 text-xs text-ink-muted">{ach.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
