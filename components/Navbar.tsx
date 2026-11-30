"use client";

import { ThemeToggle } from "@/components/Chrome";
import { navLinks } from "@/lib/data";
import { person } from "@/lib/site";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [tone, setTone] = useState<"dark" | "light">("dark");
  const [active, setActive] = useState<string>(navLinks[0].id);

  useEffect(() => {
    const ids = navLinks.map((link) => link.id);

    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const marker = window.scrollY + 120;
      let current = ids[0];

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = id;
      }

      setActive(current);

      const theme = document.documentElement.dataset.theme;
      if (theme === "dark") {
        setTone("dark");
        return;
      }

      const probe = window.scrollY + 72;
      let surface: "dark" | "light" = "dark";
      document.querySelectorAll<HTMLElement>("[data-surface]").forEach((section) => {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) {
          surface = section.dataset.surface === "light" ? "light" : "dark";
        }
      });
      setTone(surface);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("themechange", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("themechange", onScroll);
    };
  }, []);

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
    <header className={`site-nav fixed inset-x-0 top-0 ${scrolled || open ? "is-solid" : ""}`} data-tone={open ? "dark" : tone}>
      <div className="shell relative z-10 flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#home" className="group flex items-center gap-3" aria-label="Towseef Ahmad Lone, home" onClick={close}>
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
              >
                {link.label}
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
                onClick={close}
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
