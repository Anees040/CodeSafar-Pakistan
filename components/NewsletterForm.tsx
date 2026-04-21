"use client";

import { FormEvent, useState } from "react";

import { Mail } from "lucide-react";

interface NewsletterFormProps {
  compact?: boolean;
}

interface StoredSignup {
  email: string;
  submittedAt: string;
}

export default function NewsletterForm({ compact = false }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) {
      setStatus("error");
      return;
    }

    setIsSubmitting(true);

    try {
      const key = "newsletter_submissions";
      const previous = localStorage.getItem(key);
      const entries: StoredSignup[] = previous ? JSON.parse(previous) : [];

      entries.push({
        email: email.trim().toLowerCase(),
        submittedAt: new Date().toISOString(),
      });

      localStorage.setItem(key, JSON.stringify(entries));
      console.info("Newsletter signup captured", entries[entries.length - 1]);
      setStatus("success");
      setEmail("");
    } catch (error) {
      console.error("Newsletter storage error", error);
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`mx-auto w-full ${compact ? "max-w-2xl" : "max-w-xl"}`}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 dark:text-zinc-500" />
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            required
            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 dark:bg-zinc-900 dark:border-zinc-600 pl-12 pr-4 text-base text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 outline-none ring-purple-500/15 transition focus:ring-2 focus:border-purple-400 dark:focus:border-purple-500"
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="h-12 rounded-xl bg-purple-600 hover:bg-purple-700 dark:bg-purple-600 dark:hover:bg-purple-500 px-6 text-sm font-semibold text-white transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/25 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Subscribing..." : "Subscribe"}
        </button>
      </div>

      {status === "success" && (
        <p className="mt-2 text-sm text-emerald-600 dark:text-emerald-400">
          ✓ You are subscribed. We will notify you when a new article is published.
        </p>
      )}
      {status === "error" && (
        <p className="mt-2 text-sm text-rose-600 dark:text-rose-400">
          Subscription failed. Please try again.
        </p>
      )}
    </form>
  );
}
