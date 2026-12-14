// src/components/ui/FooterYear.tsx
"use client";

import { useEffect, useState } from "react";

export default function FooterYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    // Framework-sanctioned pattern for reading the current time with Cache
    // Components enabled (see nextjs.org/docs/messages/blocking-prerender-current-time-client).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setYear(new Date().getFullYear());
  }, []);

  return <>{year ?? 2026}</>;
}
