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
    let heroRect = home.getBoundingClientRect();
    let fontKey = "";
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
      const count = narrowQuery.matches ? 12 : 34;
      bits = Array.from({ length: count }, () => spawn());
      bits.sort((a, b) => a.depth - b.depth);
    };

    const resize = () => {
      canvas.style.setProperty("position", "absolute", "important");
      canvas.style.setProperty("inset", "0", "important");
      canvas.style.setProperty("z-index", "1", "important");
      canvas.style.setProperty("width", "100%", "important");
      canvas.style.setProperty("height", "100%", "important");
      canvas.style.setProperty("pointer-events", "none", "important");
      const rect = home.getBoundingClientRect();
      heroRect = rect;
      dpr = Math.min(window.devicePixelRatio || 1, narrowQuery.matches ? 1 : 1.15);
      width = Math.max(1, rect.width);
      height = Math.max(1, Math.min(rect.height, window.innerHeight * 2.2));
      const nextW = Math.max(1, Math.floor(width * dpr));
      const nextH = Math.max(1, Math.floor(height * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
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
      frame = 0;
      if (!alive || !active || !visible) return;

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;
      context.textBaseline = "top";
      context.shadowBlur = 0;

      for (const bit of bits) {
        bit.phase += 0.006 + bit.depth * 0.003;
        bit.x += bit.vx + Math.sin(bit.phase) * 0.08;
        bit.y += bit.vy;
        if (Math.random() < 0.0012) bit.glow = 1;
        if (bit.glow > 0) bit.glow *= 0.965;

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

        const parallax = (bit.depth + 1) * 10;
        const x = bit.x + Math.sin(bit.phase) * bit.drift * 0.18 + pointer.x * parallax;
        const y = bit.y + pointer.y * parallax * 0.55;
        const textW = bit.text.length * bit.size * 0.58;
        const textH = bit.size * 1.25;
        const overCopy = quiet.some(
          (box) => x < box.r && x + textW > box.l && y < box.b && y + textH > box.t,
        );
        if (overCopy) continue;
        const weight = bit.depth === 2 ? 500 : 400;
        const nextFont = `${weight} ${bit.size}px ${mono}`;
        if (nextFont !== fontKey) {
          context.font = nextFont;
          fontKey = nextFont;
        }
        context.globalAlpha = Math.min(0.7, bit.alpha + bit.glow * 0.28);
        context.fillStyle = bit.color;
        if (bit.glow > 0.72) {
          context.shadowBlur = 8 * bit.glow;
          context.shadowColor = bit.color;
        }
        context.fillText(bit.text, x, y);
        if (bit.glow > 0.72) context.shadowBlur = 0;
      }

      context.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    const schedule = () => {
      if (!alive || frame || !active || !visible) return;
      frame = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      active = document.visibilityState === "visible";
      if (active) schedule();
    };
    const onMove = (event: PointerEvent) => {
      const widthSpan = heroRect.width || 1;
      const heightSpan = heroRect.height || 1;
      pointer.tx = (event.clientX - heroRect.left) / widthSpan - 0.5;
      pointer.ty = (event.clientY - heroRect.top) / heightSpan - 0.5;
    };
    const onEnter = () => {
      heroRect = home.getBoundingClientRect();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) schedule();
      },
      { threshold: 0.08 },
    );

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(home);
    observer.observe(home);
    document.addEventListener("visibilitychange", onVisibility);
    if (fine.matches) {
      home.addEventListener("pointerenter", onEnter);
      home.addEventListener("pointermove", onMove);
    }
    resize();
    measureQuiet();
    const measureTimer = window.setInterval(() => {
      if (visible && active) measureQuiet();
    }, 800);
    const kick = window.setTimeout(schedule, narrowQuery.matches ? 160 : 320);

    return () => {
      alive = false;
      window.clearTimeout(kick);
      window.clearInterval(measureTimer);
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      home.removeEventListener("pointerenter", onEnter);
      home.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="code-field" aria-hidden="true" />;
}
