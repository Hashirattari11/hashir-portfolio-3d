// src/components/sections/ProjectsSection.tsx
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { PROJECTS } from "@/config/site";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl mb-14 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400">
            Featured Work
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            INTELLIGENT PRODUCTS &amp; AI SYSTEMS.
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Five distinct startups and engineering builds across AI developer
            tooling, skincare technology, computer vision, and conversational AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -5 }}
              className={`group glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition duration-300 hover:border-purple-500/45 hover:shadow-[0_20px_60px_rgba(139,92,246,0.14)] ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-purple-600/10 blur-3xl transition duration-500 group-hover:bg-purple-500/20"
              />

              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-xs font-bold tracking-widest text-purple-400">
                      PROJECT {project.number}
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

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue-300">
                    Role: {project.role}
                  </p>
                </div>

                <p className="text-zinc-300 leading-relaxed">
                  {project.description}
                </p>

                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-400">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-purple-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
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

                {project.websiteUrl ? (
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-purple-600"
                  >
                    Visit {project.title}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-xs text-zinc-500">
                    Architecture Showcase
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
