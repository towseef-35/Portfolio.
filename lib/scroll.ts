import type Lenis from "lenis";

let engine: Lenis | null = null;

export function registerLenis(instance: Lenis | null) {
  engine = instance;
}

export function smoothScrollTo(target: HTMLElement | number, reduced: boolean) {
  if (engine) {
    engine.scrollTo(target, {
      offset: 0,
      immediate: reduced,
      duration: reduced ? 0 : 1.05,
    });
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: reduced ? "auto" : "smooth" });
    return;
  }

  target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}
