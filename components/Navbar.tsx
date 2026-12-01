"use client";

import { ThemeToggle } from "@/components/Chrome";
import { navLinks } from "@/lib/data";
import { smoothScrollTo } from "@/lib/scroll";
import { person } from "@/lib/site";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type MouseEvent } from "react";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [tone, setTone] = useState<"dark" | "light">("dark");
  const [active, setActive] = useState<string>(navLinks[0].id);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onTheme = () => setTone(document.documentElement.dataset.theme === "light" ? "light" : "dark");

    onScroll();
    onTheme();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("themechange", onTheme);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("themechange", onTheme);
    };
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);
    if (sections.length === 0) return;

    const ratios = new Map<string, number>();
    const pick = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 160 && window.scrollY >= max - 32) {
        setActive((current) => (current === "contact" ? current : "contact"));
        return;
      }

      const focus = window.innerHeight * 0.34;
      let best = "";
      let bestDistance = Number.POSITIVE_INFINITY;
      for (const link of navLinks) {
        if ((ratios.get(link.id) ?? 0) <= 0) continue;
        const section = document.getElementById(link.id);
        if (!section) continue;
        const distance = Math.abs(section.getBoundingClientRect().top - focus);
        if (distance < bestDistance) {
          best = link.id;
          bestDistance = distance;
        }
      }
      if (!best) return;
      setActive((current) => (current === best ? current : best));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        pick();
      },
      {
        rootMargin: "-12% 0px -40% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function goTo(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    setActive(id);
    smoothScrollTo(section, Boolean(reduceMotion));
    window.history.pushState(null, "", `#${id}`);
    close();
  }

  useEffect(() => {
    const root = document.documentElement;
    if (!open) {
      root.classList.remove("menu-open");
      return;
    }

    root.classList.add("menu-open");
    const main = document.getElementById("main");
    const footer = document.querySelector("footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      root.classList.remove("menu-open");
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="site-nav fixed inset-x-0 top-0" data-tone={open ? "dark" : tone}>
      <div className={`nav-glass shell relative z-10 ${scrolled || open ? "is-solid" : ""}`}>
        <a href="#home" className="group flex items-center gap-3" aria-label="Towseef Ahmad Lone, home" onClick={(event) => goTo(event, "home")}>
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-line font-display text-sm font-semibold tracking-[0.08em] text-ink transition group-hover:border-glow/50">
            TL
          </span>
          <span className="hidden min-[420px]:block">
            <span className="block font-display text-sm leading-none font-medium text-ink">Towseef Ahmad</span>
            <span className="mt-1 block font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
              Full-Stack Developer
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`nav-link px-3 py-2 text-sm transition-colors ${
                  isActive ? "text-ink" : "text-muted hover:text-ink"
                }`}
                onClick={(event) => goTo(event, link.id)}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="nav-pill"
                    transition={reduceMotion ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  />
                ) : null}
                <span className="relative z-[1]">{link.label}</span>
              </a>
            );
          })}
          <ThemeToggle />
        </nav>

        <button
          id="menu-toggle"
          type="button"
          className={`ham lg:hidden ${open ? "is-open" : ""}`}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile"
        aria-hidden={!open}
        inert={open ? undefined : true}
        className={`mobile-menu lg:hidden ${open ? "is-open" : ""}`}
      >
        <ul>
          {navLinks.map((link, index) => (
            <li key={link.id}>
              <motion.a
                href={`#${link.id}`}
                aria-current={active === link.id ? "true" : undefined}
                className="menu-link"
                initial={false}
                animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.35, delay: open ? 0.05 + index * 0.055 : 0, ease: [0.22, 1, 0.36, 1] }}
                onClick={(event) => goTo(event, link.id)}
              >
                <span className="menu-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="menu-label">{link.label}</span>
              </motion.a>
            </li>
          ))}
        </ul>
        <div className="menu-foot">
          <ThemeToggle />
          <a href={`mailto:${person.email}`}>{person.email}</a>
          <a href={person.phoneHref}>{person.phoneDisplay}</a>
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </nav>
    </header>
  );
}
