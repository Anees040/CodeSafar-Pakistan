import Link from "next/link";
import { Globe, ExternalLink, Send } from "lucide-react";

import { CATEGORIES } from "@/lib/types";
import { siteConfig } from "@/lib/utils";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/start-here", label: "Start Here" },
];

const socialLinks = [
  { href: "https://github.com/Anees040", label: "GitHub", icon: Globe },
  { href: "https://linkedin.com", label: "LinkedIn", icon: ExternalLink },
  { href: "https://twitter.com", label: "Twitter", icon: Send },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-50 dark:bg-zinc-950 border-t border-slate-200 dark:border-zinc-800">
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 text-[11px] font-extrabold text-white">
              CS
            </div>
            <span className="font-heading text-xl font-bold">
              <span className="text-slate-900 dark:text-white">CodeSafar</span>
              <span className="text-purple-600">Pakistan</span>
            </span>
          </div>
          <p className="text-slate-600 dark:text-zinc-400 text-sm mt-2">{siteConfig.tagline}</p>
          <p className="text-slate-400 dark:text-zinc-500 text-xs mt-1">
            🇵🇰 Made for Pakistani students
          </p>

          {/* Social links */}
          <div className="mt-6 flex items-center gap-3">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-zinc-700 bg-slate-100 dark:bg-zinc-800 text-slate-400 dark:text-zinc-500 transition-all duration-200 hover:border-purple-200 dark:hover:border-purple-500/50 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-50 dark:hover:bg-zinc-700 hover:scale-110"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h4 className="text-slate-500 dark:text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-4">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-slate-600 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-200 text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-slate-500 dark:text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-4">
            Categories
          </h4>
          <ul className="space-y-3">
            {CATEGORIES.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/category/${category.slug}`}
                  className="text-slate-600 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-200 text-sm"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative z-10 border-t border-slate-200 dark:border-zinc-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 md:flex-row">
          <p className="text-slate-400 dark:text-zinc-500 text-sm" suppressHydrationWarning>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-slate-400 dark:text-zinc-500 text-sm">Crafted with ☕ and late nights in Pakistan 🇵🇰</p>
        </div>
      </div>
    </footer>
  );
}
