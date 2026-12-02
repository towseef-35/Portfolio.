"use client";

import { useEffect, useRef } from "react";

export function HeroCinema() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const home = document.getElementById("home");
    if (!video || !home) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 767px)");
    let visible = false;

    const sync = () => {
      if (reduce.matches || !visible || document.hidden) {
        video.pause();
        return;
      }
      const next = narrow.matches ? "/video/hero-mobile.mp4" : "/video/hero.mp4";
      if (video.getAttribute("src") !== next) video.src = next;
      video.muted = true;
      void video.play().catch(() => {});
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.2 },
    );
    observer.observe(home);
    reduce.addEventListener("change", sync);
    narrow.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      reduce.removeEventListener("change", sync);
      narrow.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, []);

  return (
    <div className="hero-cinema" aria-hidden="true">
      <video
        ref={videoRef}
        className="hero-cinema-video"
        poster="/video/hero-poster.webp"
        muted
        loop
        playsInline
        preload="none"
      />
      <div className="hero-cinema-shade" />
    </div>
  );
}
