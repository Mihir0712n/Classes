import React from "react";
import { INSTITUTE } from "@/data/siteData";

interface LogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function Logo({ variant = "dark", compact = false }: LogoProps) {
  const textColor = variant === "light" ? "#FFFFFF" : "#142C55";
  const subColor =
    variant === "light" ? "rgba(255, 255, 255, 0.72)" : "#5A6B84";
  const shieldFill = variant === "light" ? "#FFFFFF" : "#142C55";
  const innerFill = variant === "light" ? "#142C55" : "#FFFFFF";

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.7rem",
        lineHeight: 1.1,
      }}
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <rect width="40" height="40" rx="10" fill={shieldFill} />
        <path
          d="M10.5 28V13.5L20 22.5L29.5 13.5V28"
          stroke={innerFill}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="11.5" r="2.2" fill="#F5A623" />
      </svg>
      <span style={{ display: "flex", flexDirection: "column" }}>
        <span
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 800,
            fontSize: compact ? "1.05rem" : "1.12rem",
            letterSpacing: "-0.025em",
            color: textColor,
            whiteSpace: "nowrap",
          }}
        >
          {INSTITUTE.name}
        </span>
        {!compact && (
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.7rem",
              fontWeight: 500,
              color: subColor,
              letterSpacing: "0.02em",
              marginTop: "2px",
            }}
          >
            {INSTITUTE.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
