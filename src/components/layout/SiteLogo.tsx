import React from "react";

interface SiteLogoProps {
  variant?: "dark" | "light";
  instituteName?: string;
  tagline?: string;
  compact?: boolean;
}

export function SiteLogo({
  variant = "dark",
  instituteName = "VidyaCrest Academy",
  tagline = "Tuition & AI Aptitude Platform",
  compact = false,
}: SiteLogoProps) {
  const isLight = variant === "light";
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="10"
          fill={isLight ? "#FFFFFF" : "#142B4A"}
        />
        <path
          d="M11 13.5L20 28.5L29 13.5"
          stroke={isLight ? "#142B4A" : "#FFFFFF"}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 11.5L20 15.5L25.5 11.5"
          stroke="#FF9F43"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="9.2" r="2" fill="#FF9F43" />
      </svg>
      <span className="flex flex-col leading-tight">
        <span
          className={`text-[15px] font-extrabold tracking-tight sm:text-base ${
            isLight ? "text-white" : "text-navy"
          }`}
        >
          {instituteName}
        </span>
        {!compact && (
          <span
            className={`text-[11px] font-medium ${
              isLight ? "text-slate-300" : "text-ink-muted"
            }`}
          >
            {tagline}
          </span>
        )}
      </span>
    </span>
  );
}
