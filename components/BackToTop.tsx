"use client";

import { smoothScrollTo } from "@/lib/scroll";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

const radius = 18;
const circumference = 2 * Math.PI * radius;

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setVisible(window.scrollY > 700);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`backtop ${visible ? "is-visible" : ""}`}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const home = document.getElementById("home");
        if (home) smoothScrollTo(home, reduce);
      }}
    >
      <svg className="backtop-ring" viewBox="0 0 44 44" aria-hidden>
        <circle cx="22" cy="22" r={radius} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1.5" />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#477BFA"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
        />
      </svg>
      <ArrowUp size={16} aria-hidden />
    </button>
  );
}
