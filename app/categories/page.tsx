import type { Metadata } from "next";
import { Suspense } from "react";

import CategoriesClient from "@/components/CategoriesClient";
import { getAllPosts } from "@/lib/posts";
import { CATEGORIES } from "@/lib/types";
import { getAbsoluteUrl, siteConfig } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Categories",
  description:
    "Browse articles by category: Web Development, Freelancing, Career Guide, and Tools & Resources.",
  alternates: {
    canonical: getAbsoluteUrl("/categories"),
  },
  openGraph: {
    title: `Categories | ${siteConfig.name}`,
    description:
      "Browse articles by category: Web Development, Freelancing, Career Guide, and Tools & Resources.",
    url: getAbsoluteUrl("/categories"),
    type: "website",
  },
};

export default function CategoriesPage() {
  const allPosts = getAllPosts();

  /* Strip heavy fields (content, headings) for the client component */
  const posts = allPosts.map(({ content, headings, ...rest }) => rest);

  /* Pre-compute category counts on server */
  const categoryCounts: Record<string, number> = {};
  for (const cat of CATEGORIES) {
    categoryCounts[cat.slug] = allPosts.filter((p) => p.category === cat.slug).length;
  }

  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <CategoriesClient posts={posts} categoryCounts={categoryCounts} />
    </Suspense>
  );
}
