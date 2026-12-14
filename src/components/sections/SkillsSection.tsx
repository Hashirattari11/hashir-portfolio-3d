// src/components/sections/SkillsSection.tsx
"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { SKILL_GROUPS } from "@/config/site";

function SkillCard({
  group,
  index,
}: {
  group: (typeof SKILL_GROUPS)[number];
  index: number;
}) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 180, damping: 20 });
  const sy = useSpring(py, { stiffness: 180, damping: 20 });
  const rotateX = useTransform(sy, (v) => -v * 22);
  const rotateY = useTransform(sx, (v) => v * 22);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-8 will-change-transform"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl"
      />
      <div style={{ transform: "translateZ(28px)" }}>
        <p className="font-display text-xs font-bold tracking-[0.22em] text-purple-400">
          0{index + 1}
        </p>
        <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
          {group.title}
        </h3>
        <p className="mt-1 text-sm text-zinc-400">{group.description}</p>
      </div>

      <div
        className="mt-6 flex flex-wrap gap-2"
        style={{ transform: "translateZ(16px)" }}
      >
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-white/10 bg-black/30 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-purple-400/40 hover:text-white"
          >
            {skill}
          </span>
        ))}
      </div>

      {group.note && (
        <p
          className="mt-4 text-xs leading-relaxed text-zinc-500"
          style={{ transform: "translateZ(10px)" }}
        >
          {group.note}
        </p>
      )}
    </motion.div>
  );
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl mb-14 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400">
            Skills &amp; Technologies
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            THE TOOLS BEHIND THE WORK.
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            A practical stack spanning AI and LLM engineering, cross-platform
            mobile development, backend APIs and the everyday tools that turn
            experiments into products.
          </p>
        </div>

        <div className="perspective-1200 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => (
            <SkillCard key={group.title} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
