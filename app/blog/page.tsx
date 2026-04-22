import type { Metadata } from "next";
import { Suspense } from "react";

import BlogListingClient from "@/components/BlogListingClient";
import { getAllPosts } from "@/lib/posts";
import { getAbsoluteUrl, siteConfig } from "@/lib/utils";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Browse practical coding and freelancing articles written for Pakistani students.",
  alternates: {
    canonical: getAbsoluteUrl("/blog"),
  },
  openGraph: {
    title: `All Articles | ${siteConfig.name}`,
    description:
      "Browse practical coding and freelancing articles written for Pakistani students.",
    url: getAbsoluteUrl("/blog"),
    type: "website",
    images: [
      {
        url: getAbsoluteUrl("/images/og-default.png"),
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} blog listing`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `All Articles | ${siteConfig.name}`,
    description:
      "Browse practical coding and freelancing articles written for Pakistani students.",
    images: [getAbsoluteUrl("/images/og-default.png")],
  },
};

export default function BlogPage() {
  const allPosts = getAllPosts();

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600"></div></div>}>
          <BlogListingClient posts={allPosts} />
        </Suspense>
      </div>
    </div>
  );
}
