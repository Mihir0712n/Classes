"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Clock, ArrowUpRight, ShieldCheck } from "lucide-react";
import { SiteLogo } from "./SiteLogo";
import { useDemoData } from "@/components/common/DemoDataProvider";

export function Footer() {
  const { state } = useDemoData();
  const { website, courses } = state;

  return (
    <footer className="border-t border-navy-mid bg-navy text-slate-300">
      <div className="vc-container py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <SiteLogo
              variant="light"
              instituteName={website.instituteName}
              tagline={website.tagline}
            />
            <p className="text-sm leading-relaxed text-slate-300">
              Trusted concept-first coaching combined with an instant, no-login AI aptitude assessment platform and personalized diagnostic reporting.
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-amber-accent">
              Client Demo Platform • Simulated AI Mode
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Institute", href: "/about" },
                { label: "All Courses", href: "/courses" },
                { label: "Free Aptitude Test", href: "/aptitude-test" },
                { label: "Results & Achievements", href: "/results" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/admin/login"
                  className="inline-flex items-center gap-1.5 font-medium text-amber-accent hover:text-white"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Admin Dashboard Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Courses */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Popular Programs
            </h3>
            <ul className="space-y-2.5 text-sm">
              {courses
                .filter((c) => c.active)
                .slice(0, 6)
                .map((course) => (
                  <li key={course.id}>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-white"
                    >
                      <span>{course.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-accent" />
                <span>
                  {website.addressLine1}, {website.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber-accent" />
                <a
                  href={`tel:${website.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white"
                >
                  {website.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-amber-accent" />
                <a href={`mailto:${website.email}`} className="break-all hover:text-white">
                  {website.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-accent" />
                <span>{website.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {website.instituteName}. All rights reserved.
          </p>
          <p>
            Presentation demo uses local browser persistence &amp; simulated AI generation.
          </p>
        </div>
      </div>
    </footer>
  );
}
