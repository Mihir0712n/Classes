"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { useDemoData } from "@/components/common/DemoDataProvider";
import { AttemptReportView } from "@/components/results/AttemptReportView";

export default function ResultDetailPage() {
  const params = useParams<{ id: string }>();
  const { state, hydrated } = useDemoData();
  const attempt = state.attempts.find((a) => a.id === params.id);

  return (
    <PublicShell>
      <section className="py-10 sm:py-14">
        <div className="vc-container">
          {!hydrated ? (
            <div className="vc-card p-12 text-center text-sm text-ink-muted">
              Loading assessment report...
            </div>
          ) : !attempt ? (
            <div className="vc-card mx-auto max-w-lg p-10 text-center">
              <h1 className="text-xl font-extrabold text-navy">
                Assessment Report Not Found
              </h1>
              <p className="mt-2 text-sm text-ink-muted">
                This test attempt may have been cleared from local browser storage.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/results" className="vc-btn-outline">
                  <ArrowLeft className="h-4 w-4" />
                  Results Page
                </Link>
                <Link href="/aptitude-test" className="vc-btn-royal">
                  <Sparkles className="h-4 w-4" />
                  Take New Test
                </Link>
              </div>
            </div>
          ) : (
            <AttemptReportView attempt={attempt} />
          )}
        </div>
      </section>
    </PublicShell>
  );
}
