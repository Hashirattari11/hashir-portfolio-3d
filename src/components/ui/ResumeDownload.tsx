// src/components/ui/ResumeDownload.tsx
// Primary CTA: downloads the Flutter Developer resume directly.
// The AI Engineer resume stays available from the contact section.
"use client";

import { ArrowDown } from "lucide-react";
import { PRIMARY_RESUME } from "@/config/site";

export default function ResumeDownload({
  className = "",
}: {
  className?: string;
}) {
  return (
    <a
      href={PRIMARY_RESUME}
      download
      className={`glass-panel inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-zinc-100 transition hover:border-purple-400/50 ${className}`}
    >
      Download Resume
      <ArrowDown className="h-4 w-4" />
    </a>
  );
}
