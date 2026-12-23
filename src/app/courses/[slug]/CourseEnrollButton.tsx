"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useEnquiry } from "@/components/EnquiryProvider";

export function CourseEnrollButton({
  courseTitle,
  className = "btn btn-primary btn-block",
  label = "Enquire for This Course",
}: {
  courseTitle: string;
  className?: string;
  label?: string;
}) {
  const { openEnquiry } = useEnquiry();

  return (
    <button
      type="button"
      className={className}
      onClick={() => openEnquiry(courseTitle)}
    >
      {label}
      <ArrowRight size={17} />
    </button>
  );
}
