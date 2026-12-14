// src/app/flutter-developer/page.tsx
// Dedicated mobile-development profile. Kept separate from the AI portfolio
// at "/" so the main identity stays intact.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FooterYear from "@/components/ui/FooterYear";

export const metadata: Metadata = {
  title: "Mobile Developer Profile — Muhammad Hashir Attari",
  description:
    "Mobile application developer profile of Muhammad Hashir Attari: React Native (Expo) and Supabase mobile apps, Tevrox skincare app, FounderHub platform, AI and full-stack engineering. Flutter and Dart learning track.",
};

const CONTACT = {
  email: "hashirattari73@gmail.com",
  phone: "+92 323 3638817",
  github: "https://github.com/Hashirattari11",
  linkedin: "https://www.linkedin.com/in/hashir-a-a831b4450/",
  portfolio: "https://hashir-portfolio-3d.vercel.app",
  resume: "/resume/Hashir_Mobile_Developer_Resume.pdf",
};

const TEVROX_SCREENS = [
  { src: "/mobile/tevrox/skincare-en-mobile.jpg", label: "Skin scan" },
  { src: "/mobile/tevrox/analysis-report-en-mobile.jpg", label: "Analysis report" },
  { src: "/mobile/tevrox/routines-en-mobile.jpg", label: "Routines" },
  { src: "/mobile/tevrox/products-en-mobile.jpg", label: "Products" },
  { src: "/mobile/tevrox/product-detail-en-mobile.jpg", label: "Product detail" },
  { src: "/mobile/tevrox/compare-report-en-mobile.jpg", label: "Comparison" },
  { src: "/mobile/tevrox/ai-assistant-en-mobile.jpg", label: "AI assistant" },
];

const SKILLS: { title: string; items: string[]; note?: string }[] = [
  {
    title: "Mobile",
    items: [
      "React Native",
      "Expo",
      "Expo Router",
      "Mobile UI Development",
      "EAS Build",
    ],
  },
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend & Data",
    items: [
      "FastAPI",
      "Django",
      "Node.js",
      "REST API Integration",
      "Supabase",
      "PostgreSQL",
      "Authentication",
    ],
  },
  {
    title: "AI & LLM",
    items: [
      "Gemini API",
      "OpenAI API",
      "LangChain",
      "RAG",
      "Prompt Engineering",
      "NLP",
    ],
  },
  {
    title: "Tools & DevOps",
    items: ["Git", "GitHub", "GitHub Actions", "Docker", "AWS EC2", "Vercel"],
  },
  {
    title: "Learning",
    items: ["Flutter", "Dart"],
    note: "No production Flutter projects yet.",
  },
];

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

function Download() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-[#ddd5c8] bg-white px-3 py-1 text-[12px] font-medium text-[#4a443b]">
      {children}
    </span>
  );
}

function ProjectLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-[#1d1c1a] px-5 py-2.5 text-[12px] font-semibold tracking-wide text-[#f5f2ec] transition hover:bg-[#3a352d]"
    >
      {label}
      <Arrow />
    </a>
  );
}

export default function FlutterDeveloperPage() {
  return (
    <div className="min-h-screen bg-[#f5f2ec] font-sans text-[#1d1c1a]">
      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        {/* Top bar */}
        <header className="flex items-center justify-between gap-4 py-6">
          <Link
            href="/"
            className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#6b6459] transition hover:text-[#1d1c1a]"
          >
            ← AI Portfolio
          </Link>
          <a
            href={CONTACT.resume}
            download
            className="inline-flex items-center gap-2 rounded-full border border-[#1d1c1a]/20 px-4 py-2 text-[12px] font-semibold transition hover:border-[#1d1c1a]"
          >
            <Download />
            Resume
          </a>
        </header>

        {/* Hero */}
        <section className="border-t border-[#e2dcd1] pt-14 sm:pt-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8a6a4f]">
            Mobile Application Development
          </p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            MOBILE
            <br />
            DEVELOPER.
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-medium text-[#4a443b] sm:text-xl">
            Muhammad Hashir Attari — Mobile Application Developer, AI &amp;
            Full-Stack Engineer.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-[#6b6459]">
            I build cross-platform mobile apps with React Native (Expo) and
            Supabase, and AI-powered full-stack products with Python, FastAPI
            and Next.js. Based in Karachi, Pakistan.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <Chip>Karachi, Pakistan</Chip>
            <Chip>Open to mobile roles</Chip>
            <Chip>Flutter &amp; Dart learning track</Chip>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={CONTACT.resume}
              download
              className="inline-flex items-center gap-2 rounded-full bg-[#1d1c1a] px-6 py-3 text-[13px] font-semibold text-[#f5f2ec] transition hover:bg-[#3a352d]"
            >
              <Download />
              Download Resume
            </a>
            <a
              href="https://tevrox.store"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#1d1c1a]/20 px-6 py-3 text-[13px] font-semibold transition hover:border-[#1d1c1a]"
            >
              Tevrox <Arrow />
            </a>
            <a
              href="https://founderhub.site"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#1d1c1a]/20 px-6 py-3 text-[13px] font-semibold transition hover:border-[#1d1c1a]"
            >
              FounderHub <Arrow />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-[13px] text-[#6b6459]">
            <a href={`mailto:${CONTACT.email}`} className="hover:text-[#1d1c1a]">
              {CONTACT.email}
            </a>
            <span>{CONTACT.phone}</span>
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1d1c1a]"
            >
              GitHub
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1d1c1a]"
            >
              LinkedIn
            </a>
          </div>
        </section>

        {/* Featured work */}
        <section className="mt-20">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            FEATURED MOBILE WORK
          </h2>
          <p className="mt-2 max-w-2xl text-[#6b6459]">
            Real products, real screenshots. Store listings are only mentioned
            when they actually exist.
          </p>

          {/* Tevrox */}
          <article className="mt-8 overflow-hidden rounded-3xl border border-[#e2dcd1] bg-white">
            <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8a6a4f]">
                  01 · Mobile product
                </p>
                <h3 className="mt-3 font-display text-3xl font-bold">
                  Tevrox
                </h3>
                <p className="mt-1 text-sm font-medium text-[#6b6459]">
                  AI skincare app · React Native + Expo · Supabase
                </p>
                <p className="mt-4 leading-relaxed text-[#4a443b]">
                  Cross-platform mobile app for AI-assisted skin analysis,
                  personalised morning and evening routines, ingredient and
                  product information, and product comparison. Authentication
                  and data live in Supabase/PostgreSQL behind a REST API.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    "React Native",
                    "Expo",
                    "Supabase",
                    "PostgreSQL",
                    "Gemini API",
                  ].map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <ProjectLink href="https://tevrox.store" label="tevrox.store" />
                  <span className="text-[12px] text-[#8a8175]">
                    Mobile app: Expo build · no public store listing verified
                  </span>
                </div>
              </div>

              {/* Real app screens */}
              <div className="grid grid-cols-2 gap-3 self-start">
                {TEVROX_SCREENS.slice(0, 2).map((s) => (
                  <figure
                    key={s.src}
                    className="overflow-hidden rounded-2xl border border-[#e2dcd1] bg-[#f5f2ec]"
                  >
                    <div className="relative aspect-[780/1688]">
                      <Image
                        src={s.src}
                        alt={`Tevrox app screen: ${s.label}`}
                        fill
                        sizes="(max-width: 1024px) 45vw, 220px"
                        className="object-cover object-top"
                      />
                    </div>
                    <figcaption className="px-3 py-2 text-[11px] text-[#6b6459]">
                      {s.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* Wide dashboard */}
            <div className="border-t border-[#e2dcd1] bg-[#faf8f3] p-6 sm:p-9">
              <div className="relative aspect-[1440/900] overflow-hidden rounded-2xl border border-[#e2dcd1]">
                <Image
                  src="/mobile/tevrox/dashboard-en-desktop.jpg"
                  alt="Tevrox dashboard on desktop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 960px"
                  className="object-cover object-top"
                />
              </div>
              <p className="mt-3 text-[12px] text-[#8a8175]">
                Tevrox dashboard. Screenshots from the live Tevrox application.
              </p>
            </div>
          </article>

          {/* FounderHub */}
          <article className="mt-6 overflow-hidden rounded-3xl border border-[#e2dcd1] bg-white">
            <div className="relative aspect-[1200/789] border-b border-[#e2dcd1]">
              <Image
                src="/mobile/founderhub/founderhub-home.jpg"
                alt="FounderHub homepage"
                fill
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-cover object-top"
              />
            </div>
            <div className="p-6 sm:p-9">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8a6a4f]">
                02 · Collaboration platform
              </p>
              <h3 className="mt-3 font-display text-3xl font-bold">
                FounderHub
              </h3>
              <p className="mt-1 text-sm font-medium text-[#6b6459]">
                Startup collaboration platform · React, FastAPI, Supabase
              </p>
              <p className="mt-4 leading-relaxed text-[#4a443b]">
                Platform for founders and teams with authentication, startup and
                team management, messaging, meetings, notifications,
                role-based access and an admin dashboard. Delivered as a
                responsive web platform.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["React", "Vite", "FastAPI", "Supabase", "PostgreSQL"].map(
                  (t) => (
                    <Chip key={t}>{t}</Chip>
                  )
                )}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <ProjectLink
                  href="https://founderhub.site"
                  label="founderhub.site"
                />
                <span className="text-[12px] text-[#8a8175]">
                  Web platform · no public mobile build verified
                </span>
              </div>
            </div>
          </article>
        </section>

        {/* Skills */}
        <section className="mt-20">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            TECHNICAL SKILLS
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-[#e2dcd1] bg-white p-5"
              >
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-[#8a6a4f]">
                  {group.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Chip key={item}>{item}</Chip>
                  ))}
                </div>
                {group.note && (
                  <p className="mt-3 text-[11px] text-[#8a8175]">{group.note}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-20">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            EXPERIENCE &amp; BUILDS
          </h2>
          <ol className="mt-8 space-y-4">
            {[
              {
                period: "2024 – Present",
                title: "Founder & AI Engineer — Hashir.ai Agency",
                body: "Karachi, Pakistan. Leading mobile and AI product development: Tevrox mobile app, FounderHub, AI Health Doctor, SONIC voice assistant and a stock-market dashboard.",
              },
              {
                period: "Product",
                title: "Tevrox — AI skincare platform",
                body: "React Native + Expo mobile app, Supabase auth/PostgreSQL, REST API, AI skin analysis, routines, product intelligence and comparison.",
              },
              {
                period: "Product",
                title: "FounderHub — startup collaboration",
                body: "Auth with Google OAuth, role-based access, messaging, meetings, notifications, team management and admin dashboard.",
              },
              {
                period: "AI builds",
                title: "Breaklytix · AI Health Doctor · SONIC · Stock Dashboard",
                body: "API change impact analysis, an AI health assistant tested on 200+ self-created conversations, a Whisper-based voice assistant and a financial dashboard with Docker/GitHub Actions.",
              },
            ].map((item) => (
              <li
                key={item.title}
                className="grid gap-2 rounded-2xl border border-[#e2dcd1] bg-white p-6 sm:grid-cols-[130px_1fr] sm:gap-6"
              >
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8a6a4f]">
                  {item.period}
                </span>
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#6b6459]">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 rounded-2xl border border-[#e2dcd1] bg-white p-6">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8a6a4f]">
              Education
            </h3>
            <p className="mt-2 text-sm text-[#4a443b]">
              Intermediate (Computer Science), 1st Year — in progress (2026,
              expected 2028) · Matriculation completed 2025
            </p>
          </div>
        </section>

        {/* Contact */}
        <section className="mt-20 rounded-3xl border border-[#e2dcd1] bg-white p-8 sm:p-12">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            LET&apos;S BUILD SOMETHING.
          </h2>
          <p className="mt-3 max-w-xl text-[#6b6459]">
            Open to mobile application roles, Flutter-track opportunities and
            product collaborations.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#1d1c1a] px-6 py-3 text-[13px] font-semibold text-[#f5f2ec] transition hover:bg-[#3a352d]"
            >
              Email me
            </a>
            <a
              href={CONTACT.resume}
              download
              className="inline-flex items-center gap-2 rounded-full border border-[#1d1c1a]/20 px-6 py-3 text-[13px] font-semibold transition hover:border-[#1d1c1a]"
            >
              <Download />
              Resume PDF
            </a>
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#1d1c1a]/20 px-6 py-3 text-[13px] font-semibold transition hover:border-[#1d1c1a]"
            >
              GitHub <Arrow />
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#1d1c1a]/20 px-6 py-3 text-[13px] font-semibold transition hover:border-[#1d1c1a]"
            >
              LinkedIn <Arrow />
            </a>
          </div>
        </section>

        <footer className="mt-14 flex flex-col gap-2 border-t border-[#e2dcd1] pt-6 text-[12px] text-[#8a8175] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <FooterYear /> Muhammad Hashir Attari · Mobile Developer Profile
          </p>
          <Link href="/" className="hover:text-[#1d1c1a]">
            Main AI portfolio: hashir-portfolio-3d.vercel.app
          </Link>
        </footer>
      </div>
    </div>
  );
}
