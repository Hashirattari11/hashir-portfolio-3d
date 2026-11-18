// src/config/site.ts
// Single typed source of truth for all copy, placeholders and factual data.
// No fabricated metrics, reviews, follower counts or fake URLs.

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
};

export const SITE_CONFIG = {
  name: "Hashir",
  role: "AI Engineer, Full-Stack Developer & Startup Founder",
  portraitSrc: "/images/hashir-portrait.jpg",
  portraitAlt: "Hashir — AI Engineer and Startup Founder",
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
    status: "Prototype",
    title: "Tevrox",
    role: "Founder & AI Engineer",
    description:
      "An intelligent skincare technology concept that combines computer-vision-based skin assessment with personalized routine guidance, built around transparent and explainable recommendations.",
    highlights: ["Skin assessment", "Personalized routines", "Explainable recommendations"],
    tech: ["Computer Vision", "Python", "OpenCV", "React"],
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

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "AI & Machine Learning",
    description: "Models, pipelines and applied intelligence",
    skills: ["Python", "PyTorch", "TensorFlow", "OpenCV", "Transformers", "LangChain"],
  },
  {
    title: "Web & Full-Stack",
    description: "Interfaces, APIs and production apps",
    skills: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL"],
  },
  {
    title: "Tools & Workflow",
    description: "How ideas move from notebook to shipped",
    skills: ["Git", "Docker", "FastAPI", "Vercel", "Figma", "Jupyter"],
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
    title: "Breaklytix & Tevrox",
    subtitle: "From Ideas to Impact",
    description:
      "Turning meaningful problems into products: an API change impact platform for developers and an AI-driven skincare technology venture.",
  },
];
