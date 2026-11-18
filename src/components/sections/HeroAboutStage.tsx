// src/components/sections/HeroAboutStage.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

type AnchorBox = { x: number; y: number; w: number; h: number };

export default function HeroAboutStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const flyRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const stage = stageRef.current;
    const fly = flyRef.current;
    const heroAnchor = document.getElementById("hero-portrait-anchor");
    const aboutAnchor = document.getElementById("about-portrait-anchor");
    if (!stage || !fly || !heroAnchor || !aboutAnchor) return;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    // Deterministic placement: the portrait is ONE element positioned directly
    // between the hero slot (right) and the about slot (left). No tween initial
    // values can be skipped, so it can never get stuck at left:0 / top:0.
    const apply = (p: number, flat = false) => {
      const stageRect = stage.getBoundingClientRect();
      const h = heroAnchor.getBoundingClientRect();
      const a = aboutAnchor.getBoundingClientRect();

      const hx = h.left - stageRect.left;
      const hy = h.top - stageRect.top;
      const ax = a.left - stageRect.left;
      const ay = a.top - stageRect.top;

      const x = lerp(hx, ax, p);
      const y = lerp(hy, ay, p);
      const w = lerp(h.width, a.width, p);
      const ht = lerp(h.height, a.height, p);
      const ry = flat ? 0 : lerp(-12, 12, p);
      const rx = flat ? 0 : Math.sin(p * Math.PI) * -8;
      const s = flat ? 1 : lerp(0.94, 1, p);

      fly.style.width = `${w}px`;
      fly.style.height = `${ht}px`;
      fly.style.opacity = "1";
      fly.style.transform =
        `translate3d(${x}px, ${y}px, 0) ` +
        `rotateY(${ry}deg) rotateX(${rx}deg) scale(${s})`;
    };

    const desktopMotion = () =>
      window.matchMedia("(min-width: 1024px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Mobile / reduced motion: portrait simply rests inside the hero.
    if (!desktopMotion()) {
      apply(0, true);
      const onResize = () => apply(0, true);
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    // Desktop: ScrollTrigger reports progress, a light rAF lerp gives the
    // silky "scrub" feel while every frame writes the full position.
    let target = 0;
    let current = 0;
    let raf = 0;

    const tick = () => {
      current = lerp(current, target, 0.12);
      if (Math.abs(current - target) < 0.0005) current = target;
      apply(current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const trigger = ScrollTrigger.create({
      trigger: stage,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        target = self.progress;
      },
      onRefresh: (self) => {
        target = self.progress;
        current = self.progress;
        apply(current);
      },
    });

    target = trigger.progress;
    current = trigger.progress;
    apply(current);

    return () => {
      cancelAnimationFrame(raf);
      trigger.kill();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tiltRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    gsap.to(tiltRef.current, {
      rotateY: (x - 0.5) * 18,
      rotateX: -(y - 0.5) * 18,
      duration: 0.55,
      ease: "power3.out",
      overwrite: "auto",
    });

    if (glareRef.current) {
      glareRef.current.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.22), transparent 55%)`;
    }
  };

  const handlePointerLeave = () => {
    if (!tiltRef.current) return;
    gsap.to(tiltRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.75,
      ease: "power3.out",
      overwrite: "auto",
    });
    if (glareRef.current) {
      glareRef.current.style.background = "transparent";
    }
  };

  return (
    <div
      ref={stageRef}
      className="relative z-10"
      style={{ perspective: "1400px" }}
    >
      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-screen items-center px-4 pb-16 pt-28 sm:px-6 lg:px-8"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="max-w-xl space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-300">
              <Sparkles className="h-3.5 w-3.5" />
              AI Engineer • Founder • Builder
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              BUILDING INTELLIGENCE.
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-violet-300 to-blue-400 bg-clip-text text-transparent">
                CREATING WHAT&apos;S NEXT.
              </span>
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-zinc-300 sm:text-lg">
              I&apos;m Hashir — an AI Engineer, Full-Stack Developer and startup
              founder turning complex ideas into intelligent, real-world
              products. From developer tooling to computer vision, I build with
              curiosity and ship with purpose.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(139,92,246,0.35)] transition hover:brightness-110"
              >
                Explore My Work
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="glass-panel inline-flex items-center rounded-xl px-5 py-3 text-sm font-semibold text-zinc-100 transition hover:border-purple-400/50"
              >
                Let&apos;s Talk
              </a>
            </div>
          </div>

          {/* Invisible layout slot that anchors the single shared portrait */}
          <div
            id="hero-portrait-anchor"
            aria-hidden="true"
            className="h-[420px] w-full max-w-[420px] justify-self-center opacity-0 lg:h-[520px]"
          />
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="relative flex min-h-screen items-center px-4 py-24 sm:px-6 lg:px-8"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div
            id="about-portrait-anchor"
            aria-hidden="true"
            className="order-2 h-[380px] w-full max-w-[380px] justify-self-center opacity-0 lg:order-1 lg:h-[470px]"
          />

          <div className="order-1 max-w-xl space-y-6 lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400">
              About Me
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              CRAFTING AI THAT ACTUALLY WORKS.
            </h2>
            <p className="leading-relaxed text-zinc-300 sm:text-base">
              I work at the intersection of artificial intelligence and product
              engineering. My focus is on building systems that are not just
              impressive in a demo, but useful in the real world — explainable,
              reliable and thoughtfully designed.
            </p>
            <p className="leading-relaxed text-zinc-400 sm:text-base">
              As a founder, I care about the problem before the solution. As an
              engineer, I care about the details that make technology feel
              effortless. That combination drives everything I build.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {[
                "AI Engineer",
                "Full-Stack Developer",
                "Startup Founder",
                "Computer Vision",
              ].map((chip) => (
                <div
                  key={chip}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-200"
                >
                  {chip}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* THE ONE AND ONLY PORTRAIT — flies between the two anchors on scroll */}
      <div
        ref={flyRef}
        className="absolute left-0 top-0 z-20"
        style={{ opacity: 0, width: 380, height: 480 }}
      >
        <div
          ref={tiltRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="pointer-events-auto relative h-full w-full rounded-3xl bg-gradient-to-br from-purple-400/80 via-blue-500/40 to-white/15 p-[2px] shadow-[0_30px_90px_rgba(139,92,246,0.34)]"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Back depth glow layer */}
          <div
            aria-hidden="true"
            style={{ transform: "translateZ(-28px)" }}
            className="pointer-events-none absolute -inset-5 -z-10 rounded-[2.2rem] bg-gradient-to-tr from-purple-600/30 via-indigo-500/10 to-blue-500/30 blur-2xl"
          />

          {/* Original uploaded photograph */}
          <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-[#090a10]">
            {!imgError ? (
              <Image
                src={SITE_CONFIG.portraitSrc}
                alt={SITE_CONFIG.portraitAlt}
                fill
                priority
                sizes="(max-width: 1024px) 380px, 420px"
                className="object-cover object-top"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-sm text-zinc-400">
                <p className="font-semibold text-white">Portrait Placeholder</p>
                <p className="mt-2">
                  Save your original photo to{" "}
                  <code className="text-purple-300">
                    public/images/hashir-portrait.jpg
                  </code>
                </p>
              </div>
            )}

            {/* Cinematic vignette + dynamic cursor specular sheen */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050508]/80 via-transparent to-purple-500/10" />
            <div
              ref={glareRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            />
          </div>

          {/* Floating 3D foreground glass badge */}
          <div
            style={{ transform: "translateZ(34px)" }}
            className="glass-panel pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-xl px-4 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
          >
            <div>
              <p className="font-display text-sm font-semibold text-white">
                Hashir
              </p>
              <p className="text-xs text-zinc-300">AI Engineer &amp; Founder</p>
            </div>
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
