"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, KeyRound, Lock, Mail, ShieldAlert, Sparkles } from "lucide-react";
import { SiteLogo } from "@/components/layout/SiteLogo";
import { useDemoData } from "@/components/common/DemoDataProvider";

export default function AdminLoginPage() {
  const router = useRouter();
  const { state, hydrated, isAdminAuthenticated, loginAdmin } = useDemoData();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (hydrated && isAdminAuthenticated) {
      router.replace("/admin/dashboard");
    }
  }, [hydrated, isAdminAuthenticated, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = loginAdmin(email, password);
    if (res.ok) {
      router.push("/admin/dashboard");
    } else {
      setError(res.error || "Invalid credentials");
    }
  };

  const fillDemo = () => {
    setEmail("admin@demo.com");
    setPassword("Admin@123");
    setError("");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/">
            <SiteLogo
              instituteName={state.website.instituteName}
              tagline={state.website.tagline}
            />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted hover:text-navy"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Site
          </Link>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-elevated sm:p-8">
          <div className="mb-5 flex items-start gap-3 rounded-2xl border border-amber-border bg-amber-soft p-3.5 text-xs text-amber-900">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div>
              <p className="font-bold">Frontend-Only Demo Authentication</p>
              <p className="mt-0.5 text-amber-800">
                For client presentation only. Not production-secure authentication. Real JWT + bcrypt auth is scaffolded in <code>backend/</code>.
              </p>
            </div>
          </div>

          <h1 className="text-2xl font-extrabold text-navy">Admin Dashboard Login</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Sign in with the demo credentials to manage courses, questions, AI settings, test results, and enquiries.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="vc-label">
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@demo.com"
                  className="vc-input pl-10"
                />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className="vc-label">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Admin@123"
                  className="vc-input pl-10"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                {error}
              </p>
            )}

            <button type="submit" className="vc-btn-primary w-full py-3.5">
              <KeyRound className="h-4 w-4" />
              Sign In to Dashboard
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-canvas p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs">
                <p className="font-bold text-navy">Demo Credentials</p>
                <p className="mt-0.5 text-ink-muted">
                  Email: <code className="font-semibold text-navy">admin@demo.com</code>
                </p>
                <p className="text-ink-muted">
                  Pass: <code className="font-semibold text-navy">Admin@123</code>
                </p>
              </div>
              <button
                type="button"
                onClick={fillDemo}
                className="inline-flex items-center gap-1.5 rounded-xl bg-royal-soft px-3 py-2 text-xs font-bold text-royal transition-colors hover:bg-royal hover:text-white"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Auto-Fill
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
