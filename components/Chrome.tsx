"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useRef } from "react";

const particles = [
  [8, 18],
  [18, 62],
  [28, 28],
  [36, 78],
  [46, 16],
  [54, 48],
  [63, 22],
  [72, 70],
  [81, 34],
  [88, 58],
  [14, 42],
  [92, 14],
];

export function Ambient() {
  return (
    <div className="ambient" aria-hidden>
      <span className="orb orb-a" />
      <span className="orb orb-b" />
      <span className="orb orb-c" />
    </div>
  );
}

export function HeroAtmosphere() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div className="hero-glow hero-glow-a" />
      <div className="hero-glow hero-glow-b" />
      <div className="hero-ring" />
      <div className="hero-shape hero-shape-a" />
      <div className="hero-shape hero-shape-b" />
      <div className="hero-particles">
        {particles.map(([left, top], index) => (
          <span
            key={`${left}-${top}`}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              animationDelay: `${index * 0.45}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Toggle color theme"
      onClick={() => {
        const root = document.documentElement;
        const next = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        try {
          localStorage.setItem("theme", next);
        } catch {
          /* storage can be unavailable */
        }
        document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
          meta.setAttribute("content", next === "dark" ? "#070b16" : "#e7eefb");
        });
        window.dispatchEvent(new Event("themechange"));
      }}
    >
      <Sun className="theme-icon theme-icon-sun" size={18} aria-hidden />
      <Moon className="theme-icon theme-icon-moon" size={18} aria-hidden />
    </button>
  );
}

export function ThemeReady() {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      document.documentElement.classList.add("theme-ready");
    });
    const mark = window.setTimeout(() => {
      try {
        sessionStorage.setItem("intro-seen", "1");
      } catch {
        /* ignore */
      }
    }, 1100);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(mark);
    };
  }, []);

  return null;
}

export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const horizontal = bar.current;
    const vertical = rail.current;
    if (!horizontal || !vertical) return;

    let frame = 0;
    const paint = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      horizontal.style.transform = `scaleX(${progress})`;
      vertical.style.transform = `scaleY(${progress})`;
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <div ref={bar} className="scroll-progress" aria-hidden />
      <div ref={rail} className="scroll-progress-y" aria-hidden />
    </>
  );
}

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let frame = 0;

    const move = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = requestAnimationFrame(loop);
    };

    const over = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const hot = target.closest("a, button, input, textarea, select, .card-hover, .project-card");
      root.classList.toggle("cursor-hot", Boolean(hot));
      root.classList.toggle("cursor-project", Boolean(target.closest(".project-card")));
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      root.classList.remove("has-cursor", "cursor-hot", "cursor-project");
    };
  }, []);

  return (
    <div className="cursor-root" aria-hidden>
      <div ref={ring} className="cursor-ring" />
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}

export function Intro() {
  return (
    <div className="loader" aria-hidden>
      <span className="loader-mark">TL</span>
      <span className="loader-bar" />
    </div>
  );
}
