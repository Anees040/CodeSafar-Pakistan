import Link from "next/link";

import type { CategorySlug } from "@/lib/types";
import { getCategoryMeta } from "@/lib/utils";

const CATEGORY_STYLE: Record<CategorySlug, { bg: string; text: string; dot: string }> = {
  "web-development": {
    bg: "bg-purple-50",
    text: "text-purple-700",
    dot: "bg-purple-500",
  },
  freelancing: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    dot: "bg-emerald-500",
  },
  "career-guide": {
    bg: "bg-orange-50",
    text: "text-orange-700",
    dot: "bg-orange-500",
  },
  "tools-resources": {
    bg: "bg-cyan-50",
    text: "text-cyan-700",
    dot: "bg-cyan-500",
  },
};

interface CategoryBadgeProps {
  category: CategorySlug;
  withLink?: boolean;
}

export default function CategoryBadge({
  category,
  withLink = true,
}: CategoryBadgeProps) {
  const categoryMeta = getCategoryMeta(category);
  const style = CATEGORY_STYLE[category] || CATEGORY_STYLE["web-development"];

  const badge = (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider transition-transform hover:scale-105 ${style.bg} ${style.text} dark:bg-purple-950/60 dark:text-purple-300 dark:border dark:border-purple-800/40`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {categoryMeta.shortName}
    </span>
  );

  if (!withLink) {
    return badge;
  }

  return (
    <Link href={`/category/${category}`} className="inline-block">
      {badge}
    </Link>
  );
}
