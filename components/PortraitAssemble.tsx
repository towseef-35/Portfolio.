"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const COLS = 5;
const ROWS = 4;
const COUNT = COLS * ROWS;
const SRC = "/images/towseef-portrait-warm.webp";
const ALT =
  "Close portrait of Towseef Ahmad Lone in a light suit and patterned tie, with one hand resting near his chin in warm light.";

const sparks = [
  { left: "8%", top: "12%", color: "#42d9e8", delay: "0s" },
  { left: "86%", top: "8%", color: "#9565ff", delay: "0.4s" },
  { left: "96%", top: "46%", color: "#42d9e8", delay: "0.8s" },
  { left: "-2%", top: "58%", color: "#c3a4ff", delay: "0.2s" },
  { left: "18%", top: "92%", color: "#9565ff", delay: "1s" },
  { left: "74%", top: "96%", color: "#42d9e8", delay: "0.6s" },
  { left: "48%", top: "-4%", color: "#c3a4ff", delay: "1.2s" },
  { left: "62%", top: "18%", color: "#42d9e8", delay: "0.3s" },
];

type Phase = "scatter" | "form" | "done" | "clear";

function scatter(index: number, compact: boolean) {
  const angle = (index * 137.508 * Math.PI) / 180;
  const reach = compact ? 62 + (index % 5) * 14 : 150 + (index % 5) * 36;
  const depth = compact ? 0.8 : 1;
  return {
    x: `${Math.cos(angle) * reach}%`,
    y: `${Math.sin(angle) * reach * (compact ? 0.7 : 0.78)}%`,
    z: ((index % 5) * 16 - 24) * depth,
    rotateX: ((index * 53) % 46 - 23) * depth,
    rotateY: ((index * 37) % 54 - 27) * depth,
    rotateZ: ((index * 19) % 28 - 14) * depth,
  };
}

const formed = {
  x: "0%",
  y: "0%",
  z: 0,
  rotateX: 0,
  rotateY: 0,
  rotateZ: 0,
};

export function PortraitAssemble() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);
  const [phase, setPhase] = useState<Phase>("scatter");

  useLayoutEffect(() => {
    setCompact(window.matchMedia("(max-width: 767px)").matches);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPhase("clear");
      return;
    }

    const node = rootRef.current;
    if (!node) return;

    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const narrow = window.matchMedia("(max-width: 767px)").matches;
        const seen = document.documentElement.classList.contains("intro-seen");
        const wait = narrow ? 220 : seen ? 420 : 1080;
        timer = window.setTimeout(() => setPhase("form"), wait);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (phase !== "done") return;
    const clear = window.setTimeout(() => setPhase("clear"), 520);
    return () => window.clearTimeout(clear);
  }, [phase]);

  const showShards = phase !== "clear";
  const showPhoto = phase === "done" || phase === "clear";

  return (
    <div ref={rootRef} className="portrait-assemble relative aspect-square" data-phase={phase}>
      <div className="portrait-glass absolute inset-0" />
      {showShards ? (
        <div className="portrait-stage absolute inset-0" aria-hidden>
          {Array.from({ length: COUNT }, (_, index) => {
            const column = index % COLS;
            const row = Math.floor(index / COLS);
            const pose = scatter(index, compact);
            return (
              <motion.div
                key={index}
                className="absolute overflow-hidden"
                style={{
                  width: `${100 / COLS}%`,
                  height: `${100 / ROWS}%`,
                  left: `${(column / COLS) * 100}%`,
                  top: `${(row / ROWS) * 100}%`,
                  transformStyle: "preserve-3d",
                  opacity: phase === "done" ? 0 : 1,
                }}
                initial={pose}
                animate={phase === "scatter" ? pose : formed}
                transition={
                  phase === "scatter"
                    ? { duration: 0 }
                    : {
                        delay: index * 0.035,
                        duration: 1.15,
                        ease: [0.16, 1, 0.3, 1],
                      }
                }
                onAnimationComplete={() => {
                  if (phase === "form" && index === COUNT - 1) setPhase("done");
                }}
              >
                <span className={phase === "scatter" ? "shard-float" : "block h-full w-full"}>
                  <img
                    src={SRC}
                    alt=""
                    draggable={false}
                    decoding="async"
                    fetchPriority="low"
                    className="pointer-events-none absolute max-w-none object-cover"
                    style={{
                      width: `${COLS * 100}%`,
                      height: `${ROWS * 100}%`,
                      left: `${-column * 100}%`,
                      top: `${-row * 100}%`,
                      objectPosition: "center 32%",
                      clipPath: "circle(50% at 50% 50%)",
                    }}
                  />
                </span>
              </motion.div>
            );
          })}
        </div>
      ) : null}
      <div className={`portrait-photo portrait-glass absolute inset-0 z-[2] transition-opacity duration-500 ${showPhoto ? "opacity-100" : "opacity-0"}`}>
        <Image
          src={SRC}
          alt={ALT}
          fill
          priority
          unoptimized
          sizes="(min-width: 1024px) 340px, 78vw"
          className="object-cover object-[center_32%]"
        />
      </div>
      <span className={`portrait-assemble-glow ${showPhoto ? "is-on" : ""}`} aria-hidden />
      {sparks.map((spark) => (
        <span
          key={`${spark.left}-${spark.top}`}
          className={`portrait-spark ${showPhoto ? "is-quiet" : ""}`}
          style={{ left: spark.left, top: spark.top, background: spark.color, animationDelay: spark.delay }}
          aria-hidden
        />
      ))}
    </div>
  );
}
