"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles, ShieldCheck } from "lucide-react";
import { SiteLogo } from "./SiteLogo";
import { useDemoData } from "@/components/common/DemoDataProvider";
import { cn } from "@/lib/utils";

const PUBLIC_NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Aptitude Test", href: "/aptitude-test" },
  { label: "Results", href: "/results" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { state } = useDemoData();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="vc-container flex h-[74px] items-center justify-between gap-4">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <SiteLogo
            instituteName={state.website.instituteName}
            tagline={state.website.tagline}
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {PUBLIC_NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-navy-soft font-semibold text-navy"
                    : "text-ink-secondary hover:bg-slate-100 hover:text-navy"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/admin/login"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-ink-secondary transition-colors hover:border-navy hover:text-navy"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-royal" />
            Admin Demo
          </Link>
          <Link
            href="/aptitude-test"
            className="inline-flex items-center gap-1.5 rounded-xl bg-royal px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-royal-hover hover:shadow-md"
          >
            <Sparkles className="h-4 w-4" />
            Free Aptitude Test
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-navy lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="vc-container flex flex-col gap-1 py-4">
            {PUBLIC_NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-navy-soft font-semibold text-navy"
                      : "text-ink-secondary hover:bg-slate-50"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 grid grid-cols-1 gap-2 border-t border-slate-100 pt-3 sm:grid-cols-2">
              <Link
                href="/aptitude-test"
                onClick={() => setOpen(false)}
                className="vc-btn-royal w-full"
              >
                <Sparkles className="h-4 w-4" />
                Take Free Test
              </Link>
              <Link
                href="/admin/login"
                onClick={() => setOpen(false)}
                className="vc-btn-outline w-full"
              >
                <ShieldCheck className="h-4 w-4 text-royal" />
                Admin Dashboard
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
