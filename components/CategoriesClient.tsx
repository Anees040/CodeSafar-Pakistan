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
      <section className="relative overflow-hidden bg-ink-950 py-16 md:py-20">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(168,85,247,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.04) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="pointer-events-none absolute -top-20 right-0 h-[400px] w-[400px] rounded-full bg-brand-500/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
          <h1 className="font-heading text-4xl font-bold text-white md:text-5xl">
            Browse by Category
          </h1>
          <p className="mt-4 text-lg text-ink-400">
            Find exactly what you&apos;re looking for
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-12">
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
                    ? `bg-gradient-to-r ${tab.color} text-white border-transparent shadow-lg shadow-brand-500/10`
                    : "bg-[var(--bg-secondary)] text-[var(--text-muted)] border-[var(--border-light)] hover:border-brand-300 hover:text-[var(--text-primary)]"
                }`}
              >
                <span>{tab.icon}</span>
                <span className="whitespace-nowrap">{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[var(--bg-primary)] text-[var(--text-subtle)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Results count */}
        <p className="mt-6 mb-8 text-sm text-[var(--text-muted)]">
          {filteredPosts.length} article{filteredPosts.length !== 1 ? "s" : ""} in{" "}
          <span className="font-semibold text-[var(--text-primary)]">{activeLabel}</span>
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
