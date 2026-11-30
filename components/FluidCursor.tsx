"use client";

import { Cursor } from "@/components/Chrome";
import { startFluid } from "@/lib/fluid";
import { useEffect, useRef, useState } from "react";

export function FluidCursor() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    const stop = startFluid(node);
    if (!stop) {
      node.hidden = true;
      const desktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (desktop && !reduce) setFallback(true);
      return;
    }
    return () => stop();
  }, []);

  return (
    <>
      <canvas ref={canvas} className="fluid-layer" aria-hidden />
      {fallback ? <Cursor /> : null}
    </>
  );
}
