"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { TocHeading } from "@/lib/types";

interface TableOfContentsProps {
  headings: TocHeading[];
}

const MAX_VISIBLE = 8;

export default function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);

  /* Deduplicate by id */
  const uniqueHeadings = headings.filter(
    (heading, index, self) => index === self.findIndex((h) => h.id === heading.id)
  );

  const visibleHeadings = uniqueHeadings.slice(0, MAX_VISIBLE);
  const extraCount = uniqueHeadings.length - MAX_VISIBLE;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0.1 }
    );

    uniqueHeadings.forEach((heading) => {
      const el = document.getElementById(heading.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [uniqueHeadings]);

  if (!uniqueHeadings.length) {
    return null;
  }

  return (
    <>
      {/* Desktop TOC */}
      <aside className="sticky top-28 hidden max-h-[calc(100vh-140px)] overflow-y-auto rounded-2xl border border-[var(--border-light)] bg-[var(--bg-card)] p-5 shadow-sm lg:block">
        <p className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
          On This Page
        </p>
        <ul className="mt-4 space-y-1">
          {visibleHeadings.map((heading) => (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                className={`block border-l-2 py-1.5 pl-3 text-sm transition-all duration-200 ${
                  activeId === heading.id
                    ? "border-brand-500 text-brand-600 font-medium dark:text-brand-400"
                    : "border-transparent text-[var(--text-muted)] hover:border-[var(--border-medium)] hover:text-[var(--text-secondary)]"
                }`}
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ul>
        {extraCount > 0 && (
          <p className="mt-3 border-t border-[var(--border-light)] pt-3 text-xs text-[var(--text-subtle)]">
            … and {extraCount} more section{extraCount > 1 ? "s" : ""}
          </p>
        )}
      </aside>

      {/* Mobile TOC */}
      <div className="mb-6 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-card)] lg:hidden">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between p-4 text-sm font-semibold text-[var(--text-secondary)]"
        >
          On This Page
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>
        {isOpen && (
          <ul className="border-t border-[var(--border-light)] p-4 pt-2 space-y-1">
            {visibleHeadings.map((heading) => (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  onClick={() => setIsOpen(false)}
                  className="block py-1.5 text-sm text-[var(--text-muted)] hover:text-brand-500"
                >
                  {heading.text}
                </a>
              </li>
            ))}
            {extraCount > 0 && (
              <li className="text-xs text-[var(--text-subtle)] pt-2">
                … and {extraCount} more section{extraCount > 1 ? "s" : ""}
              </li>
            )}
          </ul>
        )}
      </div>
    </>
  );
}
