"use client";

import { Cursor } from "@/components/Chrome";
import { useEffect, useRef, useState } from "react";

export function FluidCursor() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    let stop: (() => void) | null = null;
    let dead = false;

    const boot = () => {
      void import("@/lib/fluid").then(({ startFluid }) => {
        if (dead) return;
        const end = startFluid(node);
        if (!end) {
          node.hidden = true;
          const desktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          if (desktop && !reduce) setFallback(true);
          return;
        }
        stop = end;
      });
    };

    const idle = window.requestIdleCallback?.(boot, { timeout: 1200 });
    const timer = idle === undefined ? window.setTimeout(boot, 500) : 0;

    return () => {
      dead = true;
      if (idle !== undefined) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
      stop?.();
    };
  }, []);

  return (
    <>
      <canvas ref={canvas} className="fluid-layer" aria-hidden />
      {fallback ? <Cursor /> : null}
    </>
  );
}
