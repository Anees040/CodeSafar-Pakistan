"use client";

import { useState } from "react";
import Link from "next/link";
import { Send, CheckCircle, AlertCircle, MapPin, Clock, Mail } from "lucide-react";

type FormState = "idle" | "submitting" | "success" | "error";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "";

export default function ContactPage() {
  const [state, setState] = useState<FormState>("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [shaking, setShaking] = useState(false);

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!formData.name.trim()) e.name = "Name is required";
    if (!formData.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      e.email = "Enter a valid email address";
    if (!formData.subject.trim()) e.subject = "Subject is required";
    if (!formData.message.trim()) e.message = "Message is required";
    else if (formData.message.trim().length < 20)
      e.message = "Message must be at least 20 characters";
    return e;
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate());
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      setErrors(validate());
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    if (Object.keys(validationErrors).length > 0) {
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      return;
    }

    setState("submitting");

      if (!FORMSPREE_ID || FORMSPREE_ID === "your_form_id_here") {
      const subject = encodeURIComponent(formData.subject);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.open(
        `mailto:muhammadanees0511@gmail.com?subject=${subject}&body=${body}`
      );
      setState("success");
      return;
    }

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _replyto: formData.email,
        }),
      });

      if (response.ok) {
        setState("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTouched({});
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  };

  if (state === "success") {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-6">
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
            <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="mt-6 font-heading text-3xl font-bold text-stone-900 dark:text-white">
            Message Sent! 🎉
          </h1>
          <p className="mt-3 text-stone-600 dark:text-zinc-400">
            Thank you for reaching out. I&apos;ll get back to you within 48
            hours, InshAllah.
          </p>
          <button
            type="button"
            onClick={() => setState("idle")}
            className="mt-8 inline-flex items-center rounded-full bg-gradient-to-r from-brand-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-[1.03] hover:shadow-lg hover:shadow-brand-500/25"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  const inputClass = (field: keyof FormErrors) =>
    `w-full rounded-xl border px-4 py-3 text-base outline-none transition-all duration-200 bg-white border-stone-200 text-stone-900 placeholder-stone-400 focus:border-purple-400 focus:ring-purple-500/20 dark:bg-zinc-800 dark:border-zinc-600 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-purple-500 dark:focus:ring-purple-500/20 ${
      touched[field] && errors[field]
        ? "border-red-500 dark:border-red-400 focus:border-red-500 focus:ring-red-500/20 dark:focus:border-red-400 dark:focus:ring-red-400/20"
        : ""
    }`;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-stone-900 py-16 md:py-20 dark:bg-zinc-950">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(168,85,247,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.04) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="pointer-events-none absolute -top-20 right-0 h-[400px] w-[400px] rounded-full bg-brand-500/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <h1 className="font-heading text-4xl font-bold text-white md:text-5xl">
            Get in Touch
          </h1>
          <p className="mt-4 text-lg text-ink-400">
            Have a question, feedback, or collaboration idea? I&apos;d love to
            hear from you.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 py-16">
        {/* Note */}
        <p className="mb-8 rounded-xl border border-brand-200 bg-brand-50 px-5 py-3 text-sm text-brand-700 dark:border-brand-800 dark:bg-brand-950/30 dark:text-brand-300">
          📝 You can also reach me on LinkedIn or via the discussion section of any article.
        </p>

        <div className="grid gap-10 lg:grid-cols-[2fr_3fr]">
          {/* Left — Contact Info */}
          <div className="space-y-6 rounded-2xl p-6 md:p-8 bg-white border border-stone-200 dark:bg-zinc-900 dark:border-zinc-700/50 shadow-sm">
            <h2 className="font-heading text-2xl font-bold text-stone-900 dark:text-white">
              Let&apos;s Connect
            </h2>
            <p className="text-stone-600 dark:text-zinc-400">
              Whether you have a question about coding, want to collaborate on a
              project, or just want to say hi — my inbox is always open.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3 text-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-500 dark:bg-purple-950/30">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-stone-900 dark:text-zinc-200">Email</p>
                  <p className="text-stone-600 dark:text-zinc-400">muhammadanees0511@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-500 dark:bg-purple-950/30">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-stone-900 dark:text-zinc-200">Location</p>
                  <p className="text-stone-600 dark:text-zinc-400">Islamabad, Pakistan</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-500 dark:bg-purple-950/30">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-stone-900 dark:text-zinc-200">Response Time</p>
                  <p className="text-stone-600 dark:text-zinc-400">Within 48 hours</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-brand-200 bg-brand-50 p-4 text-sm text-brand-700 dark:border-brand-800 dark:bg-brand-950/20 dark:text-brand-300">
              ✨ Currently open to collaboration and feedback
            </div>
          </div>

          {/* Right — Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className={`space-y-5 rounded-2xl border border-stone-200 bg-white dark:bg-zinc-900 dark:border-zinc-700/50 p-6 shadow-sm md:p-8 ${
              shaking ? "animate-[shake_0.4s_ease-in-out]" : ""
            }`}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-zinc-300">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  onBlur={() => handleBlur("name")}
                  className={inputClass("name")}
                  placeholder="Your name"
                />
                {touched.name && errors.name && (
                  <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-zinc-300">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  onBlur={() => handleBlur("email")}
                  className={inputClass("email")}
                  placeholder="you@example.com"
                />
                {touched.email && errors.email && (
                  <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-zinc-300">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                value={formData.subject}
                onChange={(e) => handleChange("subject", e.target.value)}
                onBlur={() => handleBlur("subject")}
                className={inputClass("subject")}
                placeholder="What's this about?"
              />
              {touched.subject && errors.subject && (
                <p className="mt-1 text-xs text-red-500">{errors.subject}</p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-zinc-300">
                Message
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => handleChange("message", e.target.value)}
                onBlur={() => handleBlur("message")}
                rows={6}
                className={`${inputClass("message")} resize-none`}
                placeholder="Your message (min. 20 characters)"
              />
              {touched.message && errors.message && (
                <p className="mt-1 text-xs text-red-500">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={state === "submitting"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 px-8 py-3 text-sm font-semibold text-white transition-all duration-200 hover:from-brand-700 hover:to-indigo-700 hover:scale-[1.02] hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              {state === "submitting" ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Sending…
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Message
                </>
              )}
            </button>

            {state === "error" && (
              <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-500 dark:border-red-800 dark:bg-red-950/30 dark:text-red-400">
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                Something went wrong. Please try again or{" "}
                <a
                  href="mailto:muhammadanees0511@gmail.com"
                  className="underline font-medium"
                >
                  email directly
                </a>
                .
              </div>
            )}
          </form>
        </div>
      </div>
    </>
  );
}
