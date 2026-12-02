"use client";

import { registerLenis, smoothScrollTo } from "@/lib/scroll";
import { useEffect } from "react";

type Destroy = () => void;

export function MotionRoot() {
  useEffect(() => {
    const state: { alive: boolean; destroy?: Destroy } = { alive: true };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href^='#']");
      if (!(link instanceof HTMLAnchorElement) || link.classList.contains("skip-link")) return;
      const hash = link.getAttribute("href");
      if (!hash || hash.length < 2) return;
      const section = document.getElementById(hash.slice(1));
      if (!section) return;
      event.preventDefault();
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      smoothScrollTo(section, reduced);
      history.pushState(null, "", hash);
    };

    document.addEventListener("click", onClick);

    void boot(state);

    return () => {
      state.alive = false;
      document.removeEventListener("click", onClick);
      state.destroy?.();
    };
  }, []);

  return null;
}

async function boot(state: { alive: boolean; destroy?: Destroy }) {
  const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
    import("lenis"),
  ]);
  if (!state.alive) return;

  gsap.registerPlugin(ScrollTrigger);

  let lenis: InstanceType<typeof Lenis> | null = null;
  let ticker: ((time: number) => void) | null = null;
  let stopped = false;

  const stopLenis = () => {
    if (ticker) gsap.ticker.remove(ticker);
    ticker = null;
    lenis?.destroy();
    lenis = null;
    registerLenis(null);
  };

  const syncLenis = () => {
    const allow =
      window.matchMedia("(min-width: 768px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!allow) {
      stopLenis();
      return;
    }
    if (lenis) return;
    lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
      autoRaf: false,
      anchors: false,
      stopInertiaOnNavigate: true,
    });
    registerLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    ticker = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);
  };

  const tablet = window.matchMedia("(min-width: 768px)");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onMode = () => syncLenis();
  tablet.addEventListener("change", onMode);
  reduce.addEventListener("change", onMode);
  syncLenis();

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.utils.toArray<HTMLElement>(".split-title").forEach((heading) => {
      const words = heading.querySelectorAll(".split-word");
      if (words.length === 0) return;
      const inHero = Boolean(heading.closest("#home"));
      gsap.from(words, {
        yPercent: 112,
        duration: inHero ? 0.9 : 0.75,
        stagger: 0.05,
        ease: "power3.out",
        delay: inHero && !document.documentElement.classList.contains("intro-seen") ? 0.4 : 0,
        scrollTrigger: inHero ? undefined : { trigger: heading, start: "top 88%", once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>(".about-line").forEach((line, index) => {
      gsap.from(line, {
        y: 22,
        autoAlpha: 0,
        duration: 0.7,
        delay: index * 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: line, start: "top 88%", once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>(".experience-card").forEach((card) => {
      gsap.from(card, {
        y: 32,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: card, start: "top 86%", once: true },
      });
    });

    const fill = document.querySelector(".timeline-fill");
    const timeline = document.querySelector(".timeline");
    if (fill && timeline) {
      gsap.fromTo(
        fill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: timeline, start: "top 72%", end: "bottom 62%", scrub: 0.45 },
        },
      );
    }

    gsap.utils.toArray<HTMLElement>(".skill-group").forEach((group) => {
      const tiles = group.querySelectorAll(".skill-tile");
      gsap.from(tiles, {
        y: 16,
        autoAlpha: 0,
        duration: 0.45,
        stagger: 0.035,
        ease: "power2.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: group, start: "top 82%", once: true },
      });
    });

    const eduFill = document.querySelector(".edu-fill");
    const edu = document.querySelector(".edu-timeline");
    if (eduFill && edu) {
      gsap.fromTo(
        eduFill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: edu, start: "top 75%", end: "bottom 70%", scrub: 0.4 },
        },
      );
    }

    gsap.utils.toArray<HTMLElement>(".edu-card").forEach((card, index) => {
      gsap.from(card, {
        y: 28,
        autoAlpha: 0,
        duration: 0.65,
        delay: index * 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: card, start: "top 86%", once: true },
      });
    });

    const contactWords = document.querySelectorAll("#contact .split-word");
    if (contactWords.length > 0) {
      gsap.from(".contact-link", {
        y: 18,
        autoAlpha: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".contact-links", start: "top 86%", once: true },
      });
    }
  });

  mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
    const home = document.getElementById("home");
    if (home) {
      gsap.to(".hero-glow-a", {
        y: 70,
        ease: "none",
        scrollTrigger: { trigger: home, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-glow-b", {
        y: 120,
        ease: "none",
        scrollTrigger: { trigger: home, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-shape-a", {
        y: -50,
        ease: "none",
        scrollTrigger: { trigger: home, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-shape-b", {
        y: 40,
        ease: "none",
        scrollTrigger: { trigger: home, start: "top top", end: "bottom top", scrub: true },
      });
    }

    const profile = document.querySelector(".about-profile");
    if (profile) {
      gsap.fromTo(
        profile,
        { y: 28, scale: 0.975 },
        {
          y: -18,
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: profile, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    }
  });

  mm.add("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
    const hero = document.getElementById("home");
    const glow = hero?.querySelector<HTMLElement>(".hero-pointer");
    if (!hero || !glow) return;
    const x = gsap.quickTo(glow, "x", { duration: 0.7, ease: "power3.out" });
    const y = gsap.quickTo(glow, "y", { duration: 0.7, ease: "power3.out" });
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
      x(event.clientX - rect.left - rect.width / 2);
      y(event.clientY - rect.top - rect.height * 0.42);
    };
    hero.addEventListener("pointerenter", refresh);
    hero.addEventListener("pointermove", move);
    window.addEventListener("scroll", refresh, { passive: true });
    return () => {
      cancelAnimationFrame(pending);
      hero.removeEventListener("pointerenter", refresh);
      hero.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", refresh);
    };
  });

  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    const stage = document.querySelector<HTMLElement>(".project-stage");
    const track = document.querySelector<HTMLElement>(".project-track");
    if (!stage || !track) return;
    stage.classList.add("is-horizontal");
    const distance = () => Math.max(track.scrollWidth - stage.clientWidth, 0);
    if (distance() < 32) {
      stage.classList.remove("is-horizontal");
      return;
    }

    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: stage,
        start: "top 96px",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.65,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });

    track.querySelectorAll<HTMLElement>(".project-visual").forEach((visual) => {
      gsap.fromTo(
        visual,
        { scale: 1.08 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: visual,
            containerAnimation: tween,
            start: "left 90%",
            end: "center 55%",
            scrub: true,
          },
        },
      );
    });

    track.querySelectorAll<HTMLElement>(".project-copy").forEach((copy) => {
      gsap.from(copy, {
        y: 24,
        autoAlpha: 0,
        duration: 0.65,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: copy,
          containerAnimation: tween,
          start: "left 82%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => stage.classList.remove("is-horizontal");
  });

  mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
    gsap.utils.toArray<HTMLElement>(".project-visual").forEach((visual) => {
      gsap.fromTo(
        visual,
        { scale: 1.05 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: visual, start: "top 90%", end: "center 55%", scrub: true },
        },
      );
    });
    gsap.utils.toArray<HTMLElement>(".project-copy").forEach((copy) => {
      gsap.from(copy, {
        y: 22,
        autoAlpha: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: copy, start: "top 88%", once: true },
      });
    });
  });

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);
  requestAnimationFrame(refresh);

  state.destroy = () => {
    if (stopped) return;
    stopped = true;
    window.removeEventListener("load", refresh);
    tablet.removeEventListener("change", onMode);
    reduce.removeEventListener("change", onMode);
    mm.revert();
    stopLenis();
  };

  if (!state.alive) state.destroy();
}
