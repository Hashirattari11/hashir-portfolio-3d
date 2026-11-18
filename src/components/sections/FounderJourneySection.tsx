// src/components/sections/FounderJourneySection.tsx
"use client";

import { motion } from "framer-motion";
import { Compass, Sparkles } from "lucide-react";
import { JOURNEY_TIMELINE } from "@/config/site";

export default function FounderJourneySection() {
  return (
    <section
      id="journey"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* Founder / Startup Builder Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-gradient-to-tr from-purple-600/25 to-blue-500/25 blur-3xl"
          />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-purple-300">
                <Compass className="h-4 w-4" />
                Founder &amp; Startup Builder
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                FROM IDEAS TO IMPACT.
              </h2>
              <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
                I believe great products begin with meaningful problems. My
                passion for entrepreneurship drives me to explore opportunities,
                build innovative solutions, and turn ideas into real products.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <p className="font-display text-lg font-bold text-white">
                  Breaklytix
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  AI API Change Impact Analysis
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <p className="font-display text-lg font-bold text-white">
                  Tevrox
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  AI Skincare Technology
                </p>
              </div>
              <div className="sm:col-span-2 rounded-2xl border border-purple-500/25 bg-purple-500/10 p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Open to Product Collaboration
                  </p>
                  <p className="text-xs text-purple-200/80">
                    Building AI-driven ventures &amp; developer software
                  </p>
                </div>
                <Sparkles className="h-5 w-5 shrink-0 text-purple-300" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Education & Journey Timeline */}
        <div>
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400">
              Education &amp; Journey
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              CONTINUOUS BUILDING &amp; LEARNING.
            </h2>
          </div>

          <div className="relative border-l border-purple-500/30 pl-6 sm:pl-10 space-y-10">
            {JOURNEY_TIMELINE.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative glass-panel rounded-2xl p-6 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] sm:-left-[49px] top-7 h-3.5 w-3.5 rounded-full border-2 border-purple-400 bg-[#050508] shadow-[0_0_15px_rgba(139,92,246,0.9)]"
                />
                <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">
                  {item.phase}
                </p>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm font-medium text-blue-300">
                  {item.subtitle}
                </p>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
