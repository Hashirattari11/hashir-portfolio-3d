// src/config/site.ts
// Single typed source of truth for all copy, placeholders and factual data.
// No fabricated metrics, reviews, follower counts or fake URLs.
//
// Truth rules (verified 12 Dec 2026):
//  - Flutter / Dart: no Flutter SDK, pubspec.yaml or .dart code exists on this
//    machine, and no resume mentions it -> listed as a LEARNING track only.
//  - Tevrox mobile app is React Native + Expo (apps/mobile/package.json).
//  - FounderHub is a web platform; no public mobile build is verified.
//  - No Play Store / App Store / APK links exist -> none are shown.

export type Project = {
  id: string;
  number: string;
  category: string;
  status: string;
  title: string;
  role: string;
  description: string;
  highlights: string[];
  tech: string[];
  websiteUrl: string;
};

export type JourneyItem = {
  phase: string;
  title: string;
  subtitle: string;
  description: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  skills: string[];
  note?: string;
};

export type MobileScreenshot = {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
};

export type MobileProject = {
  id: string;
  number: string;
  title: string;
  category: string;
  status: string;
  description: string;
  tech: string[];
  features: string[];
  websiteUrl: string;
  websiteLabel: string;
  mobileStatus: string;
  screenshots: MobileScreenshot[];
};

export type ResumeOption = {
  label: string;
  detail: string;
  href: string;
};

export const SITE_CONFIG = {
  name: "Hashir",
  fullName: "Muhammad Hashir Attari",
  role: "AI Engineer, LLM Developer & Mobile Application Developer",
  portraitSrc: "/images/hashir-portrait.jpg",
  portraitAlt: "Hashir — AI Engineer and Mobile Application Developer",
  contact: {
    email:
      process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hashirattari73@gmail.com",
    linkedin:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ||
      "https://www.linkedin.com/in/hashir-a-a831b4450/",
    github:
      process.env.NEXT_PUBLIC_GITHUB_URL ||
      "https://github.com/Hashirattari11",
  },
} as const;

// The main "Download Resume" CTA downloads this file directly.
export const PRIMARY_RESUME = "/resume/Hashir_Flutter_Developer_Resume.pdf";

export const RESUME_OPTIONS: ResumeOption[] = [
  {
    label: "AI Engineer Resume",
    detail: "AI, LLM and full-stack engineering profile",
    href: "/resume/Hashir_AI_Engineer_Resume.pdf",
  },
  {
    label: "Flutter Developer Resume",
    detail: "Flutter, Dart and mobile application profile",
    href: "/resume/Hashir_Flutter_Developer_Resume.pdf",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "breaklytix",
    number: "01",
    category: "AI Developer Tooling",
    status: "In Development",
    title: "Breaklytix",
    role: "Founder & Lead Engineer",
    description:
      "An AI-powered platform for understanding how API changes ripple through downstream systems. Breaklytix focuses on mapping dependencies, surfacing breaking-change risk, and helping engineering teams reason about API evolution before they ship.",
    highlights: [
      "API change impact analysis",
      "Dependency graph mapping",
      "Developer-first workflow",
    ],
    tech: ["Next.js", "TypeScript", "Python", "LLM Tooling"],
    websiteUrl: "https://breaklytix.site",
  },
  {
    id: "tevrox",
    number: "02",
    category: "AI Skincare Technology",
    status: "Live Platform",
    title: "Tevrox",
    role: "Founder & AI Engineer",
    description:
      "An AI-powered skincare platform with image-based skin analysis, personalised routines, ingredient and product information, and product comparison. A React Native (Expo) mobile app is backed by Supabase and a REST API.",
    highlights: ["AI skin analysis", "Personalised routines", "Product comparison"],
    tech: ["React Native", "Expo", "Supabase", "Gemini API"],
    websiteUrl: "https://tevrox.store",
  },
  {
    id: "sonic-sentinel-ai",
    number: "03",
    category: "Audio Intelligence",
    status: "Engineering Showcase",
    title: "SonicSentinel AI",
    role: "AI Engineer",
    description:
      "A sonic intelligence system designed to monitor audio streams and detect meaningful acoustic events in real time, with an emphasis on robust signal processing and low-latency inference.",
    highlights: ["Signal processing", "Real-time detection", "Audio ML pipeline"],
    tech: ["Python", "PyTorch", "Librosa", "FastAPI"],
    websiteUrl: "",
  },
  {
    id: "sonic-ai-assistant",
    number: "04",
    category: "Conversational AI",
    status: "Engineering Showcase",
    title: "Sonic AI Assistant",
    role: "AI Engineer",
    description:
      "A conversational assistant built around retrieval-augmented generation, tool use, and multi-turn context management — focused on practical, grounded responses rather than novelty demos.",
    highlights: [
      "Retrieval-augmented generation",
      "Tool calling",
      "Multi-turn context",
    ],
    tech: ["Next.js", "TypeScript", "LLMs", "Vector Search"],
    websiteUrl: "",
  },
  {
    id: "image-classification",
    number: "05",
    category: "Computer Vision",
    status: "Learning Project",
    title: "Image Classification",
    role: "AI Engineer",
    description:
      "A computer-vision project exploring convolutional neural networks for image classification, covering data preparation, model training, evaluation, and deployment of an inference pipeline.",
    highlights: ["CNN training", "Model evaluation", "Inference pipeline"],
    tech: ["Python", "TensorFlow", "OpenCV", "Jupyter"],
    websiteUrl: "",
  },
];

export const MOBILE_PROJECTS: MobileProject[] = [
  {
    id: "tevrox-mobile",
    number: "01",
    title: "Tevrox",
    category: "AI Skincare",
    status: "Live web platform · Expo mobile app",
    description:
      "AI-powered skincare platform with image-based analysis, skincare routines, ingredient information and product comparison. The mobile app is built with React Native and Expo, with Supabase authentication and a REST API behind it.",
    tech: [
      "React Native",
      "Expo",
      "Expo Router",
      "Supabase",
      "PostgreSQL",
      "Gemini API",
    ],
    features: [
      "AI skin analysis",
      "Skincare routines",
      "Ingredient info",
      "Product comparison",
      "Auth & secure session",
    ],
    websiteUrl: "https://tevrox.store",
    websiteLabel: "tevrox.store",
    mobileStatus: "No public Play Store / App Store listing verified.",
    screenshots: [
      {
        src: "/mobile/tevrox/skincare-en-mobile.jpg",
        alt: "Tevrox mobile app: AI skin scan screen",
        label: "Skin scan",
        width: 780,
        height: 1688,
      },
      {
        src: "/mobile/tevrox/analysis-report-en-mobile.jpg",
        alt: "Tevrox mobile app: skin analysis report",
        label: "Analysis",
        width: 780,
        height: 1688,
      },
      {
        src: "/mobile/tevrox/routines-en-mobile.jpg",
        alt: "Tevrox mobile app: skincare routines",
        label: "Routines",
        width: 780,
        height: 1688,
      },
      {
        src: "/mobile/tevrox/products-en-mobile.jpg",
        alt: "Tevrox mobile app: products and ingredients",
        label: "Products",
        width: 780,
        height: 1688,
      },
      {
        src: "/mobile/tevrox/dashboard-en-desktop.jpg",
        alt: "Tevrox dashboard on desktop",
        label: "Tevrox dashboard",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    id: "founderhub",
    number: "02",
    title: "FounderHub",
    category: "Startup Collaboration",
    status: "Live web platform",
    description:
      "Startup collaboration platform that helps founders and teams manage communication and collaboration: profiles, team management, messaging, meetings, notifications and role-based access, with an admin dashboard.",
    tech: ["React", "Vite", "FastAPI", "Supabase", "PostgreSQL"],
    features: [
      "Authentication",
      "Team management",
      "Messaging",
      "Meetings",
      "Notifications",
      "Role-based access",
      "Dashboard",
    ],
    websiteUrl: "https://founderhub.site",
    websiteLabel: "founderhub.site",
    mobileStatus: "No public mobile build verified.",
    screenshots: [
      {
        src: "/mobile/founderhub/founderhub-home.jpg",
        alt: "FounderHub home page",
        label: "FounderHub",
        width: 1200,
        height: 789,
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "AI & LLM Engineering",
    description: "Models, agents and applied intelligence",
    skills: [
      "Python",
      "Generative AI",
      "Gemini API",
      "OpenAI API",
      "LangChain",
      "RAG",
      "AI Agents",
      "NLP",
    ],
  },
  {
    title: "Mobile Development",
    description: "Cross-platform apps and API-driven UI",
    skills: [
      "React Native",
      "Expo",
      "Expo Router",
      "Mobile UI Development",
      "REST API Integration",
    ],
    note: "Flutter & Dart are a learning track — no production Flutter project yet.",
  },
  {
    title: "Backend",
    description: "APIs, auth and data layers",
    skills: [
      "FastAPI",
      "Django",
      "Node.js",
      "PostgreSQL",
      "Supabase",
      "Authentication",
    ],
  },
  {
    title: "Frontend",
    description: "Interfaces and production web apps",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    title: "Tools",
    description: "How ideas move from notebook to shipped",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "GitHub Actions",
      "AWS EC2",
      "Vercel",
    ],
  },
];

export const JOURNEY_TIMELINE: JourneyItem[] = [
  {
    phase: "Education",
    title: "Aptech Learning",
    subtitle: "Software Engineering Foundations",
    description:
      "Structured training in programming, web technologies and software engineering practices — building the fundamentals behind everything I ship today.",
  },
  {
    phase: "Exploration",
    title: "AI & Computer Vision",
    subtitle: "From Curiosity to Practice",
    description:
      "Hands-on work in machine learning and computer vision, moving from tutorials to real experiments in classification, audio intelligence and applied AI systems.",
  },
  {
    phase: "Building",
    title: "SonicSentinel AI & Sonic AI Assistant",
    subtitle: "Engineering Showcases",
    description:
      "Independent builds that sharpened my full-stack and AI engineering workflow — from data pipelines and model inference to polished, interactive interfaces.",
  },
  {
    phase: "Founder",
    title: "Breaklytix, Tevrox & FounderHub",
    subtitle: "From Ideas to Impact",
    description:
      "Turning meaningful problems into products: an API change impact platform, an AI skincare platform with a mobile app, and a startup collaboration platform.",
  },
];
