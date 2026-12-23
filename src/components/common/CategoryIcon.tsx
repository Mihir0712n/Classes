import React from "react";
import {
  BookOpen,
  Brain,
  Calculator,
  Code2,
  Sigma,
  Trophy,
} from "lucide-react";
import type { CategoryItem } from "@/types";

export function CategoryIcon({
  name,
  className = "h-5 w-5",
}: {
  name: CategoryItem["iconName"];
  className?: string;
}) {
  switch (name) {
    case "calculator":
      return <Calculator className={className} />;
    case "brain":
      return <Brain className={className} />;
    case "book-open":
      return <BookOpen className={className} />;
    case "sigma":
      return <Sigma className={className} />;
    case "code":
      return <Code2 className={className} />;
    case "trophy":
      return <Trophy className={className} />;
    default:
      return <BookOpen className={className} />;
  }
}
