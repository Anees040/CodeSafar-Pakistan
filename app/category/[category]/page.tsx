import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeft } from "lucide-react";
import BlogGrid from "@/components/BlogGrid";
import { getCategorySlugs, getPostsByCategory } from "@/lib/posts";
import { getAbsoluteUrl, getCategoryMeta, isCategorySlug, siteConfig } from "@/lib/utils";

export const dynamicParams = false;
export const dynamic = "force-static";

interface CategoryPageProps {
  params: {
    category: string;
  };
}

export function generateStaticParams() {
  return getCategorySlugs().map((category) => ({
    category,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  if (!isCategorySlug(params.category)) {
    return {
      title: "Category",
      description: "Category page",
    };
  }

  const categoryMeta = getCategoryMeta(params.category);

  return {
    title: `${categoryMeta.name}`,
    description: categoryMeta.description,
    alternates: {
      canonical: getAbsoluteUrl(`/category/${params.category}`),
    },
    openGraph: {
      title: `${categoryMeta.name} | ${siteConfig.name}`,
      description: categoryMeta.description,
      url: getAbsoluteUrl(`/category/${params.category}`),
      type: "website",
      images: [
        {
          url: getAbsoluteUrl("/images/og-default.png"),
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} category`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${categoryMeta.name} | ${siteConfig.name}`,
      description: categoryMeta.description,
      images: [getAbsoluteUrl("/images/og-default.png")],
    },
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  if (!isCategorySlug(params.category)) {
    notFound();
  }

  const categoryMeta = getCategoryMeta(params.category);
  const posts = getPostsByCategory(params.category);

  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden bg-slate-50 dark:bg-zinc-950 py-20 px-4 border-b border-slate-200 dark:border-zinc-800">
        {/* Subtle decorative elements */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-500/5 via-transparent to-transparent dark:from-purple-500/10" />

        <div className="relative z-10 mx-auto max-w-7xl text-center px-6">
          <p className="text-sm font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400">
            Category
          </p>
          <h1 className="mt-4 font-heading text-4xl font-bold text-slate-900 dark:text-white md:text-5xl">
            {categoryMeta.name}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-500 dark:text-zinc-400">
            {categoryMeta.description}
          </p>
          <div className="mt-6 inline-flex items-center justify-center rounded-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 px-4 py-1.5 shadow-sm">
            <span className="text-sm font-semibold text-slate-600 dark:text-zinc-400">
              {posts.length} article{posts.length === 1 ? "" : "s"} found
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-16">
        <BlogGrid
          posts={posts}
          emptyMessage="No posts in this category yet. Check back soon."
        />

        <div className="mt-10">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] px-5 py-2 text-sm font-medium text-[var(--text-secondary)] transition-all duration-200 hover:border-brand-400 hover:text-brand-500"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to all articles
          </Link>
        </div>
      </div>
    </>
  );
}
