"use client";

import { motion, type Variants } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const presets = {
  up: {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0 },
  },
  fade: {
    hidden: { opacity: 0 },
    show: { opacity: 1 },
  },
  scale: {
    hidden: { opacity: 0, y: 16, scale: 0.94 },
    show: { opacity: 1, y: 0, scale: 1 },
  },
  left: {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 20 },
    show: { opacity: 1, x: 0 },
  },
} satisfies Record<string, Variants>;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: keyof typeof presets;
  amount?: number;
};

export function Reveal({ children, className, delay = 0, variant = "up", amount = 0.22 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= amount) setShown(true);
        else if (!entry.isIntersecting) setShown(false);
      },
      { threshold: [0, amount] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [amount]);

  const duration = variant === "fade" ? 0.5 : 0.6;

  return (
    <motion.div
      ref={ref}
      className={className}
      data-reveal
      initial="hidden"
      animate={shown ? "show" : "hidden"}
      variants={presets[variant]}
      transition={{ duration, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
