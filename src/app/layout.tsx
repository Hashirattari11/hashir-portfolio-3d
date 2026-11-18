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
  title: "Hashir — AI Engineer, Full-Stack Developer & Startup Founder",
  description:
    "Personal portfolio of Hashir — AI Engineer, Full-Stack Developer, and Startup Founder building intelligent products including Breaklytix and Tevrox.",
  keywords: [
    "Hashir",
    "AI Engineer",
    "Full-Stack Developer",
    "Startup Founder",
    "Breaklytix",
    "Tevrox",
    "Computer Vision",
    "Next.js Portfolio",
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
        {children}
      </body>
    </html>
  );
}
