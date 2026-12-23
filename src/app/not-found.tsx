import React from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";

export default function NotFound() {
  return (
    <PublicShell>
      <div className="vc-container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="rounded-full bg-royal-soft px-3.5 py-1 text-xs font-bold text-royal">
          404 • Page Not Found
        </span>
        <h1 className="mt-4 text-3xl font-extrabold text-navy sm:text-4xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-2 max-w-md text-sm text-ink-muted">
          The page you&apos;re looking for may have moved or doesn&apos;t exist. Return to the homepage or start a free aptitude test.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="vc-btn-primary">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link href="/aptitude-test" className="vc-btn-amber">
            <Sparkles className="h-4 w-4" />
            Take Free Aptitude Test
          </Link>
        </div>
      </div>
    </PublicShell>
  );
}
