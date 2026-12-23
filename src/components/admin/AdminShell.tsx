"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  Bot,
  ClipboardList,
  ExternalLink,
  FileQuestion,
  Globe,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings,
  ShieldAlert,
  X,
} from "lucide-react";
import { SiteLogo } from "@/components/layout/SiteLogo";
import { useDemoData } from "@/components/common/DemoDataProvider";
import { cn } from "@/lib/utils";

const ADMIN_NAV = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Courses", href: "/admin/courses", icon: BookOpen },
  { label: "Question Bank", href: "/admin/questions", icon: FileQuestion },
  { label: "AI Configuration", href: "/admin/ai-config", icon: Bot },
  { label: "Test Management", href: "/admin/tests", icon: ClipboardList },
  { label: "Results & Reports", href: "/admin/results", icon: BarChart3 },
  { label: "Enquiries", href: "/admin/enquiries", icon: Mail },
  { label: "Website Content", href: "/admin/website", icon: Globe },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { state, hydrated, isAdminAuthenticated, logoutAdmin } = useDemoData();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (hydrated && !isAdminAuthenticated) {
      router.replace("/admin/login");
    }
  }, [hydrated, isAdminAuthenticated, router]);

  if (!hydrated || !isAdminAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas text-sm text-ink-muted">
        Checking demo admin session...
      </div>
    );
  }

  const handleLogout = () => {
    logoutAdmin();
    router.push("/admin/login");
  };

  const navContent = (
    <div className="flex h-full flex-col bg-navy text-slate-200">
      <div className="flex h-[74px] items-center justify-between border-b border-white/10 px-5">
        <Link href="/admin/dashboard" onClick={() => setSidebarOpen(false)}>
          <SiteLogo
            variant="light"
            instituteName={state.website.shortName}
            tagline="Admin Console"
          />
        </Link>
        <button
          type="button"
          className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-royal text-white shadow-sm"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>

      <div className="border-t border-white/10 p-4">
        <div className="mb-3 rounded-xl border border-amber-accent/30 bg-amber-accent/10 p-3 text-[11px] text-amber-200">
          <p className="flex items-center gap-1.5 font-bold text-amber-accent">
            <ShieldAlert className="h-3.5 w-3.5" />
            Frontend Demo Mode
          </p>
          <p className="mt-0.5 leading-snug text-slate-300">
            Data persists in browser storage. Not production auth.
          </p>
        </div>

        <Link
          href="/"
          className="mb-2 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          View Public Website
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-rose-600 hover:text-white"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-canvas">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 max-w-[85vw] shadow-2xl">{navContent}</div>
          <div
            className="flex-1 bg-navy/50 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex min-h-[74px] flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-slate-200 p-2 text-navy lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-lg font-extrabold text-navy sm:text-xl">{title}</h1>
              {subtitle && <p className="text-xs text-ink-muted">{subtitle}</p>}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {actions}
            <div className="hidden items-center gap-2.5 rounded-full border border-slate-200 bg-canvas py-1 pl-1 pr-3 sm:flex">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-xs font-bold text-amber-accent">
                {state.adminProfile.name.charAt(0)}
              </span>
              <span className="text-xs font-semibold text-navy">
                {state.adminProfile.name}
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
