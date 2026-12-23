import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "mb-3 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider",
            isDark
              ? "border-amber-accent/40 bg-amber-accent/15 text-amber-accent"
              : "border-royal-border bg-royal-soft text-royal"
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isDark ? "bg-amber-accent" : "bg-royal"
            )}
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl",
          isDark ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 text-sm leading-relaxed sm:text-base",
            isDark ? "text-slate-300" : "text-ink-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
