// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hashir-portfolio-3d.vercel.app"),
  title:
    "Hashir — AI Engineer, LLM Developer & Mobile Application Developer",
  description:
    "Personal portfolio of Muhammad Hashir Attari (Hashir) — AI Engineer, LLM Developer and mobile application developer building intelligent products with Python, FastAPI, Next.js, React Native and Supabase, including Breaklytix, Tevrox and FounderHub.",
  keywords: [
    "Hashir",
    "Muhammad Hashir Attari",
    "AI Engineer",
    "LLM Developer",
    "Generative AI Developer",
    "Full-Stack Developer",
    "Mobile Application Developer",
    "Flutter Developer",
    "React Native Developer",
    "Cross-platform Mobile Apps",
    "Supabase",
    "FastAPI",
    "LangChain",
    "RAG",
    "Startup Founder",
    "Breaklytix",
    "Tevrox",
    "FounderHub",
    "Computer Vision",
    "Next.js Portfolio",
    "Karachi Pakistan Developer",
  ],
  openGraph: {
    title: "Hashir — AI Engineer, Full-Stack Developer & Startup Founder",
    description:
      "Building intelligence. Creating what's next. Explore Hashir's AI engineering projects, startups, and technical work.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hashir — AI Engineer & Startup Founder",
    description:
      "AI Engineer, Full-Stack Developer, and Startup Builder transforming ideas into intelligent digital products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} dark scroll-smooth`}
    >
      <body className="bg-[#050508] text-zinc-100 font-sans antialiased selection:bg-purple-500/30 selection:text-white overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Muhammad Hashir Attari",
              alternateName: "Hashir",
              url: "https://hashir-portfolio-3d.vercel.app",
              email: "mailto:hashirattari73@gmail.com",
              jobTitle: "AI Engineer & Mobile Application Developer",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Karachi",
                addressCountry: "PK",
              },
              sameAs: [
                "https://github.com/Hashirattari11",
                "https://www.linkedin.com/in/hashir-a-a831b4450/",
                "https://tevrox.store",
                "https://founderhub.site",
                "https://breaklytix.site",
              ],
              knowsAbout: [
                "Artificial Intelligence",
                "Large Language Models",
                "Retrieval-Augmented Generation",
                "Computer Vision",
                "Mobile Application Development",
                "React Native",
                "Supabase",
                "FastAPI",
                "Next.js",
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
