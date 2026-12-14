// src/components/sections/ContactSection.tsx
"use client";

import { useState } from "react";
import {
  Mail,
  Code2,
  BriefcaseBusiness,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { RESUME_OPTIONS, SITE_CONFIG } from "@/config/site";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback("Message received! Thank you for reaching out.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setFeedback("Network error. You can also connect via the email link.");
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400">
            Contact &amp; Collaboration
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            LET&apos;S BUILD SOMETHING MEANINGFUL.
          </h2>
          <p className="text-zinc-300 leading-relaxed text-base sm:text-lg">
            I&apos;m always interested in connecting with ambitious founders,
            creative developers, and people building the future through
            technology.
          </p>

          <div className="space-y-3 pt-2">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="glass-panel flex items-center gap-3 rounded-2xl px-5 py-4 text-sm text-zinc-200 transition hover:border-purple-400/50"
            >
              <Mail className="h-4 w-4 text-purple-400" />
              <span>{SITE_CONFIG.contact.email}</span>
            </a>

            <a
              href={SITE_CONFIG.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel flex items-center gap-3 rounded-2xl px-5 py-4 text-sm text-zinc-200 transition hover:border-blue-400/50"
            >
              <BriefcaseBusiness className="h-4 w-4 text-blue-400" />
              <span>LinkedIn Profile</span>
            </a>

            <a
              href={SITE_CONFIG.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel flex items-center gap-3 rounded-2xl px-5 py-4 text-sm text-zinc-200 transition hover:border-purple-400/50"
            >
              <Code2 className="h-4 w-4 text-zinc-300" />
              <span>GitHub Profile</span>
            </a>
          </div>

          <div className="pt-2">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Resume
            </p>
            <div className="flex flex-wrap gap-2">
              {RESUME_OPTIONS.map((resume) => (
                <a
                  key={resume.href}
                  href={resume.href}
                  download
                  className="glass-panel rounded-xl px-4 py-2.5 text-xs font-medium text-zinc-200 transition hover:border-purple-400/50 hover:text-white"
                >
                  {resume.label} · PDF
                </a>
              ))}
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 glass-panel rounded-3xl p-7 sm:p-9 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-medium text-zinc-300 mb-2"
              >
                Your Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="Alex Morgan"
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium text-zinc-300 mb-2"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                placeholder="you@company.com"
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs font-medium text-zinc-300 mb-2"
            >
              Project or Collaboration Idea
            </label>
            <textarea
              id="message"
              rows={5}
              required
              value={form.message}
              onChange={(e) =>
                setForm((f) => ({ ...f, message: e.target.value }))
              }
              placeholder="Tell me about what you're building..."
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-purple-500 focus:outline-none"
            />
          </div>

          {status === "success" && (
            <p className="flex items-center gap-2 text-sm text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              {feedback}
            </p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 text-sm text-rose-400">
              <AlertCircle className="h-4 w-4" />
              {feedback}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(139,92,246,0.35)] transition hover:brightness-110 disabled:opacity-60"
          >
            {status === "submitting" ? "Sending..." : "Send Message"}
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
