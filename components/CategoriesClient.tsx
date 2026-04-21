"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

import BlogGrid from "@/components/BlogGrid";
import { CATEGORIES } from "@/lib/types";
import type { PostPreview } from "@/lib/types";

const categoryTabs = [
  { slug: "all", label: "All Articles", icon: "📚", color: "from-brand-500 to-indigo-500" },
  { slug: "web-development", label: "Web Development", icon: "💻", color: "from-blue-500 to-cyan-500" },
  { slug: "freelancing", label: "Freelancing", icon: "💰", color: "from-emerald-500 to-teal-500" },
  { slug: "career-guide", label: "Career Guide", icon: "🚀", color: "from-orange-500 to-rose-500" },
  { slug: "tools-resources", label: "Tools & Resources", icon: "🛠️", color: "from-violet-500 to-purple-500" },
];

interface CategoriesClientProps {
  posts: PostPreview[];
  categoryCounts: Record<string, number>;
}

export default function CategoriesClient({ posts, categoryCounts }: CategoriesClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeCategory = searchParams.get("category") || "all";

  const filteredPosts = useMemo(() => {
    if (activeCategory === "all") return posts;
    return posts.filter((post) => post.category === activeCategory);
  }, [posts, activeCategory]);

  const handleFilter = (slug: string) => {
    if (slug === "all") {
      router.push("/categories", { scroll: false });
    } else {
      router.push(`/categories?category=${slug}`, { scroll: false });
    }
  };

  const activeTab = categoryTabs.find((t) => t.slug === activeCategory);
  const activeLabel = activeTab?.label || "All Articles";

  return (
    <>
      {/* Hero */}
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-purple-50/30 to-slate-50 dark:bg-gradient-to-br dark:from-zinc-950 dark:via-purple-950/20 dark:to-zinc-950 border-b border-slate-200 dark:border-zinc-800 py-20 px-4">
        <div className="relative z-10 mx-auto max-w-7xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-slate-900 dark:text-white">
            Browse by Category
          </h1>
          <p className="text-center text-slate-500 dark:text-zinc-400 text-lg mt-4 max-w-xl mx-auto">
            Find exactly what you&apos;re looking for
          </p>
        </div>
      </section>

      <div className="bg-white dark:bg-zinc-950 border-b border-slate-100 dark:border-zinc-800/50 py-6 px-4 sticky top-16 z-40 backdrop-blur-md bg-white/95 dark:bg-zinc-950/95">
        <div className="mx-auto max-w-7xl">
          {/* Filter Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar -mx-2 px-2">
            {categoryTabs.map((tab) => {
              const isActive = activeCategory === tab.slug;
              const count = tab.slug === "all" ? posts.length : (categoryCounts[tab.slug] || 0);

              return (
                <button
                  key={tab.slug}
                  type="button"
                  onClick={() => handleFilter(tab.slug)}
                  className={`inline-flex flex-shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 border ${
                    isActive
                      ? "bg-purple-600 text-white border-purple-600 shadow-lg shadow-purple-500/20"
                      : "bg-white border-slate-200 text-slate-600 hover:border-purple-300 hover:text-purple-600 hover:bg-purple-50 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-purple-500/50 dark:hover:text-purple-300 dark:hover:bg-zinc-700/80"
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span className="whitespace-nowrap">{tab.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      isActive
                        ? "bg-purple-500 text-white"
                        : "bg-slate-100 text-slate-500 dark:bg-zinc-700 dark:text-zinc-400"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* Results count */}
        <p className="text-slate-500 dark:text-zinc-500 text-sm font-medium py-4 px-4">
          {filteredPosts.length} article{filteredPosts.length !== 1 ? "s" : ""} in{" "}
          <span className="font-semibold text-slate-900 dark:text-white">{activeLabel}</span>
        </p>

        {/* Posts Grid */}
        {filteredPosts.length > 0 ? (
          <BlogGrid posts={filteredPosts} />
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <span className="text-5xl">📭</span>
            <h2 className="mt-4 font-heading text-2xl font-bold text-[var(--text-primary)]">
              No articles in this category yet
            </h2>
            <p className="mt-2 text-[var(--text-muted)]">
              New articles coming soon. Check back soon! 🚀
            </p>
            <Link
              href="/blog"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white"
            >
              Browse All Articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
