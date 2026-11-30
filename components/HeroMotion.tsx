"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const roles = ["Full-Stack Developer", "React & Next.js Developer", "Web Application Developer"];

export function RoleCycle() {
  const [text, setText] = useState(roles[0]);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(media.matches);
    apply();
    media.addEventListener("change", apply);
    if (media.matches) return () => media.removeEventListener("change", apply);

    let role = 0;
    let count = roles[0].length;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      const current = roles[role];
      if (!deleting) {
        count += 1;
        setText(current.slice(0, count));
        if (count >= current.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1600);
          return;
        }
        timer = window.setTimeout(tick, 68);
        return;
      }

      count -= 1;
      setText(current.slice(0, Math.max(count, 0)));
      if (count <= 0) {
        deleting = false;
        role = (role + 1) % roles.length;
        timer = window.setTimeout(tick, 260);
        return;
      }
      timer = window.setTimeout(tick, 34);
    };

    timer = window.setTimeout(tick, 1400);
    return () => {
      window.clearTimeout(timer);
      media.removeEventListener("change", apply);
    };
  }, []);

  return (
    <span className="role-cycle">
      <span className="sr-only">
        Full-Stack Developer. React and Next.js Developer. Web Application Developer.
      </span>
      <span aria-hidden="true" className="text-gradient">
        {reduce ? roles[0] : text}
        <span className="role-caret" />
      </span>
    </span>
  );
}

export function HeroPortrait({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const node = ref.current;
    if (reduce || !desktop || !node) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const shift = Math.min(window.scrollY, 520) * 0.05;
        node.style.transform = `translate3d(0, ${shift}px, 0)`;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <figure
      ref={ref}
      className="hero-settle hero-settle-delay relative order-3 mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:max-w-[420px] lg:justify-self-end"
    >
      {children}
    </figure>
  );
}
