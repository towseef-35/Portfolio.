"use client";

import { useEffect, useRef } from "react";

const LINES = [
  'const developer = "Towseef";',
  "function buildProjects() {}",
  'import React from "react";',
  "async function createApp() {}",
  'let experience = "Growing";',
];

const BINARY = ["010101", "101100", "001011", "110101"];
const SYMBOLS = ["{", "}", "[", "]", "<", ">", "/", ";", "=", "(", ")", "0", "1"];
const COLORS = ["#477bff", "#42d9e8", "#9565ff", "#c3a4ff", "#f7f8ff"];

type Kind = "bin" | "code" | "sym";

type Bit = {
  kind: Kind;
  text: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  depth: 0 | 1 | 2;
  phase: number;
  drift: number;
  glow: number;
};

function pick<T>(list: T[]) {
  return list[Math.floor(Math.random() * list.length)];
}

export function CodeField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const home = document.getElementById("home");
    if (!canvas || !home) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrowQuery = window.matchMedia("(max-width: 767px)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (reduce.matches) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    const probe = document.createElement("span");
    probe.style.fontFamily = "var(--font-mono)";
    document.body.appendChild(probe);
    const mono = getComputedStyle(probe).fontFamily || "ui-monospace, monospace";
    probe.remove();

    let alive = true;
    let frame = 0;
    let visible = true;
    let active = document.visibilityState === "visible";
    let width = 0;
    let height = 0;
    let dpr = 1;
    let tick = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const quiet: { l: number; t: number; r: number; b: number }[] = [];
    let bits: Bit[] = [];

    const spawn = (y?: number): Bit => {
      const mobile = narrowQuery.matches;
      const roll = Math.random();
      const kind: Kind = roll < 0.5 ? "bin" : roll < 0.8 ? "code" : "sym";
      const depth: Bit["depth"] = Math.random() < 0.38 ? 0 : Math.random() < 0.72 ? 1 : 2;
      const sideways = kind === "code" && Math.random() < (mobile ? 0.22 : 0.4);
      const pace =
        (0.28 + Math.random() * 0.9) *
        (depth === 0 ? 0.42 : depth === 1 ? 0.78 : 1.12) *
        (mobile ? 0.7 : 1);
      const white = depth === 2 && Math.random() < 0.14;
      return {
        kind,
        text: kind === "bin" ? pick(BINARY) : kind === "code" ? pick(LINES) : pick(SYMBOLS),
        x:
          Math.random() < 0.62
            ? width * (0.46 + Math.random() * 0.54)
            : Math.random() * Math.max(width, 1),
        y: y ?? Math.random() * Math.max(height, 1),
        vx: sideways ? (Math.random() < 0.5 ? -1 : 1) * pace * 0.9 : (Math.random() - 0.5) * 0.12,
        vy: sideways ? (Math.random() - 0.5) * 0.16 : pace * (Math.random() < 0.82 ? 1 : -0.55),
        size: (kind === "code" ? 13 : kind === "bin" ? 12 : 16) * (depth === 0 ? 0.78 : depth === 2 ? 1.12 : 1) * (mobile ? 0.92 : 1),
        color: white ? COLORS[4] : COLORS[Math.floor(Math.random() * 4)],
        alpha: depth === 0 ? 0.24 : depth === 1 ? 0.42 : 0.62,
        depth,
        phase: Math.random() * Math.PI * 2,
        drift: 8 + Math.random() * 22,
        glow: 0,
      };
    };

    const populate = () => {
      const count = narrowQuery.matches ? 20 : 58;
      bits = Array.from({ length: count }, () => spawn());
    };

    const resize = () => {
      canvas.style.setProperty("position", "absolute", "important");
      canvas.style.setProperty("inset", "0", "important");
      canvas.style.setProperty("z-index", "1", "important");
      canvas.style.setProperty("width", "100%", "important");
      canvas.style.setProperty("height", "100%", "important");
      canvas.style.setProperty("pointer-events", "none", "important");
      const rect = home.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, narrowQuery.matches ? 1.25 : 1.6);
      width = Math.max(1, rect.width);
      height = Math.max(1, Math.min(rect.height, window.innerHeight * 4));
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      populate();
    };

    const measureQuiet = () => {
      quiet.length = 0;
      const hero = home.getBoundingClientRect();
      home.querySelectorAll(".shell p, .shell h1, .shell a, .shell .portrait-frame").forEach((node) => {
        const box = node.getBoundingClientRect();
        if (box.width < 2 || box.height < 2) return;
        const text = node.textContent?.replace(/\s+/g, " ").trim() ?? "";
        const short = node.matches(".eyebrow, .font-mono");
        const textWidth = short ? Math.min(box.width, text.length * 7.4 + 8) : box.width;
        quiet.push({
          l: box.left - hero.left - 16,
          t: box.top - hero.top - 8,
          r: box.left - hero.left + textWidth + 16,
          b: box.bottom - hero.top + 8,
        });
      });
    };

    const draw = () => {
      frame = requestAnimationFrame(draw);
      if (!alive || !active || !visible) return;
      tick += 1;
      if (tick % 24 === 0) measureQuiet();

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;
      context.textBaseline = "top";
      context.font = `500 14px ${mono}`;

      for (const depth of [0, 1, 2] as const) {
        context.filter = depth === 0 && !narrowQuery.matches ? "blur(1.6px)" : "none";
        for (const bit of bits) {
          if (bit.depth !== depth) continue;
          bit.phase += 0.006 + depth * 0.003;
          bit.x += bit.vx + Math.sin(bit.phase) * 0.08;
          bit.y += bit.vy;
          if (Math.random() < 0.0016) bit.glow = 1;
          bit.glow *= 0.965;

          const margin = bit.kind === "code" ? 280 : 48;
          if (bit.y > height + 36) {
            bit.y = -28 - Math.random() * 80;
            bit.x = Math.random() * width;
          } else if (bit.y < -80) {
            bit.y = height + 16;
            bit.x = Math.random() * width;
          }
          if (bit.x > width + margin) bit.x = -margin * 0.45;
          if (bit.x < -margin) bit.x = width + 12;

          const parallax = (depth + 1) * 10;
          const x = bit.x + Math.sin(bit.phase) * bit.drift * 0.18 + pointer.x * parallax;
          const y = bit.y + pointer.y * parallax * 0.55;
          const textW = bit.text.length * bit.size * 0.58;
          const textH = bit.size * 1.25;
          const overCopy = quiet.some(
            (box) => x < box.r && x + textW > box.l && y < box.b && y + textH > box.t,
          );
          if (overCopy) continue;
          context.globalAlpha = Math.min(0.7, bit.alpha + bit.glow * 0.32);
          context.fillStyle = bit.color;
          context.font = `${depth === 2 ? 500 : 400} ${bit.size}px ${mono}`;
          context.shadowBlur = bit.glow > 0.45 ? 14 * bit.glow : 0;
          context.shadowColor = bit.color;
          context.fillText(bit.text, x, y);
        }
      }

      context.filter = "none";
      context.globalAlpha = 1;
      context.shadowBlur = 0;
    };

    const onVisibility = () => {
      active = document.visibilityState === "visible";
    };
    const onMove = (event: PointerEvent) => {
      const rect = home.getBoundingClientRect();
      pointer.tx = (event.clientX - rect.left) / rect.width - 0.5;
      pointer.ty = (event.clientY - rect.top) / rect.height - 0.5;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.08 },
    );

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(home);
    observer.observe(home);
    document.addEventListener("visibilitychange", onVisibility);
    if (fine.matches) home.addEventListener("pointermove", onMove);
    resize();
    measureQuiet();
    frame = requestAnimationFrame(draw);

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      home.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="code-field" aria-hidden="true" />;
}
