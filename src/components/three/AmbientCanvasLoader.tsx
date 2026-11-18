// src/components/three/AmbientCanvasLoader.tsx
// Client wrapper: ssr:false is only allowed inside a Client Component in Next.js 16.
"use client";

import dynamic from "next/dynamic";

const AmbientCanvas = dynamic(() => import("./AmbientCanvas"), { ssr: false });

export default function AmbientCanvasLoader() {
  return <AmbientCanvas />;
}
