// src/components/sections/MobileApplicationsSection.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { MOBILE_PROJECTS } from "@/config/site";

export default function MobileApplicationsSection() {
  return (
    <section
      id="mobile"
      className="relative z-10 px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400">
            Mobile Development
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            MOBILE APPLICATIONS.
          </h2>
          <p className="text-base text-zinc-400 sm:text-lg">
            Cross-platform mobile products built with React Native (Expo),
            Supabase and API-driven backends. Flutter and Dart are an active
            learning track.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {MOBILE_PROJECTS.map((project, index) => {
            const portraitShots = project.screenshots.filter(
              (s) => s.height > s.width
            );
            const wideShots = project.screenshots.filter(
              (s) => s.width >= s.height
            );

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="glass-panel group relative flex flex-col overflow-hidden rounded-3xl p-6 transition duration-300 hover:border-purple-500/45 hover:shadow-[0_20px_60px_rgba(139,92,246,0.14)] sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-purple-600/10 blur-3xl transition duration-500 group-hover:bg-purple-500/20"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-xs font-bold tracking-widest text-purple-400">
                      MOBILE {project.number}
                    </span>
                    <span className="text-zinc-600">/</span>
                    <span className="text-xs font-medium text-zinc-300">
                      {project.category}
                    </span>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-zinc-300">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-2 leading-relaxed text-zinc-300">
                  {project.description}
                </p>

                {/* Real application screenshots */}
                <div className="mt-5 space-y-2">
                  {portraitShots.length > 0 && (
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {portraitShots.map((shot) => (
                        <figure
                          key={shot.src}
                          className="overflow-hidden rounded-xl border border-white/10 bg-black/40"
                        >
                          <div
                            className="relative"
                            style={{
                              aspectRatio: `${shot.width} / ${shot.height}`,
                            }}
                          >
                            <Image
                              src={shot.src}
                              alt={shot.alt}
                              fill
                              sizes="(max-width: 640px) 40vw, 180px"
                              className="object-cover object-top"
                            />
                          </div>
                          <figcaption className="px-2 py-1.5 text-[10px] text-zinc-400">
                            {shot.label}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  )}

                  {wideShots.map((shot) => (
                    <figure
                      key={shot.src}
                      className="overflow-hidden rounded-xl border border-white/10 bg-black/40"
                    >
                      <div
                        className="relative"
                        style={{
                          aspectRatio: `${shot.width} / ${shot.height}`,
                        }}
                      >
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 560px"
                          className="object-cover object-top"
                        />
                      </div>
                      <figcaption className="px-2 py-1.5 text-[10px] text-zinc-400">
                        {shot.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>

                <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-zinc-400">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-purple-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-1 flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-purple-500/20 bg-purple-500/10 px-2.5 py-1 text-xs text-purple-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-1 text-right">
                    <a
                      href={project.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-purple-600"
                    >
                      {project.websiteLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <p className="text-[10px] text-zinc-500">
                      {project.mobileStatus}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-zinc-500">
            Screenshots are from the actual applications. No store links are
            shown unless a public listing exists.
          </p>
          <Link
            href="/flutter-developer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-zinc-100 transition hover:border-purple-400/50 hover:text-white"
          >
            Open the full mobile profile
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
