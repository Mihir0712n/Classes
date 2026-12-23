import React from "react";
import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

interface DemoBadgeProps {
  label?: string;
  className?: string;
}

export function DemoBadge({
  label = "Demo Mode • Simulated AI",
  className,
}: DemoBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-amber-border bg-amber-soft px-3 py-1 text-xs font-semibold text-amber-800",
        className
      )}
    >
      <FlaskConical className="h-3.5 w-3.5 text-amber-600" />
      {label}
    </span>
  );
}
