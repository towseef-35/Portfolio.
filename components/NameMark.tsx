"use client";

import { useEffect, useRef } from "react";

const SLICES = 5;

export function NameMark({ name }: { name: string }) {
  const rootRef = useRef<HTMLHeadingElement>(null);
  const words = name.trim().split(/\s+/);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let alive = true;
    let stop = () => {};

    void (async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (!alive || !rootRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const mm = gsap.matchMedia();
      const heading = rootRef.current;

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const letters = heading.querySelectorAll<HTMLElement>(".name-letter");
        const tilt = heading.querySelector<HTMLElement>(".name-tilt");
        const narrow = window.matchMedia("(max-width: 767px)").matches;
        const reach = narrow ? 26 : 72;
        const depth = narrow ? 48 : 120;

        gsap.from(letters, {
          x: (index) => Math.cos(index * 1.7) * reach,
          y: (index) => Math.sin(index * 1.15) * reach * 0.72,
          z: (index) => -depth - (index % 4) * (narrow ? 10 : 22),
          rotationX: (index) => (index % 2 === 0 ? 55 : -48),
          rotationY: (index) => (index % 3) * 28 - 28,
          duration: narrow ? 0.85 : 1.15,
          stagger: { each: narrow ? 0.028 : 0.048 },
          ease: "power3.out",
          delay: document.documentElement.classList.contains("intro-seen") ? 0.12 : 0.42,
          clearProps: "transform",
        });

        if (tilt) {
          gsap.to(tilt, {
            rotateX: narrow ? 5 : 9,
            y: narrow ? 10 : 26,
            ease: "none",
            scrollTrigger: {
              trigger: "#home",
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          });
        }
      });

      mm.add("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const mouse = heading.querySelector<HTMLElement>(".name-mouse");
        const hero = document.getElementById("home");
        if (!mouse || !hero) return;
        const rotX = gsap.quickTo(mouse, "rotationX", { duration: 0.7, ease: "power3.out" });
        const rotY = gsap.quickTo(mouse, "rotationY", { duration: 0.7, ease: "power3.out" });
        let rect = hero.getBoundingClientRect();
        let pending = 0;
        const refresh = () => {
          if (pending) return;
          pending = requestAnimationFrame(() => {
            pending = 0;
            rect = hero.getBoundingClientRect();
          });
        };
        const move = (event: PointerEvent) => {
          const px = (event.clientX - rect.left) / rect.width - 0.5;
          const py = (event.clientY - rect.top) / rect.height - 0.5;
          rotY(px * 12);
          rotX(-py * 8);
        };
        const leave = () => {
          rotX(0);
          rotY(0);
        };
        hero.addEventListener("pointerenter", refresh);
        hero.addEventListener("pointermove", move);
        hero.addEventListener("pointerleave", leave);
        window.addEventListener("scroll", refresh, { passive: true });
        return () => {
          cancelAnimationFrame(pending);
          hero.removeEventListener("pointerenter", refresh);
          hero.removeEventListener("pointermove", move);
          hero.removeEventListener("pointerleave", leave);
          window.removeEventListener("scroll", refresh);
        };
      });

      stop = () => mm.revert();
      if (!alive) stop();
    })();

    return () => {
      alive = false;
      stop();
    };
  }, []);

  return (
    <h1 ref={rootRef} className="name-3d display mt-3" data-name={name}>
      <span className="sr-only">{name}</span>
      <span className="name-tilt" aria-hidden="true">
        <span className="name-stage">
          <span className="name-mouse">
            {words.map((word) => (
              <span key={word} className="name-word">
                {word.split("").map((letter, index) => (
                  <span key={`${word}-${letter}-${index}`} className="name-letter" data-char={letter}>
                    <span className="name-shade">{letter}</span>
                    {Array.from({ length: SLICES }, (_, slice) => (
                      <span
                        key={slice}
                        className={slice === 0 ? "name-slice is-front" : "name-slice"}
                        data-i={slice}
                        style={{ ["--i" as string]: slice }}
                      >
                        {letter}
                      </span>
                    ))}
                  </span>
                ))}
              </span>
            ))}
          </span>
        </span>
      </span>
    </h1>
  );
}
