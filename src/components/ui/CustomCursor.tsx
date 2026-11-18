// src/components/ui/CustomCursor.tsx
"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 360, damping: 28 });
  const springY = useSpring(cursorY, { stiffness: 360, damping: 28 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const isFinePointer = window.matchMedia(
      "(pointer: fine) and (min-width: 1024px)"
    ).matches;
    if (!isFinePointer) return;

    setEnabled(true);
    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [cursorX, cursorY, prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-50 -translate-x-1/2 -translate-y-1/2 hidden lg:block"
    >
      <div className="h-8 w-8 rounded-full border border-purple-400/50 bg-purple-500/10 shadow-[0_0_25px_rgba(139,92,246,0.35)]" />
    </motion.div>
  );
}
