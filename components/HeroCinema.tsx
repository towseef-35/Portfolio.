"use client";

import { useEffect, useRef } from "react";

export function HeroCinema() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const home = document.getElementById("home");
    if (!video || !home) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const sync = () => {
      if (reduce.matches || !visible) {
        video.pause();
        return;
      }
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

    return () => {
      observer.disconnect();
      reduce.removeEventListener("change", sync);
      video.pause();
    };
  }, []);

  return (
    <div className="hero-cinema" aria-hidden="true">
      <video
        ref={videoRef}
        className="hero-cinema-video"
        poster="/video/hero-poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source src="/video/hero-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div className="hero-cinema-shade" />
    </div>
  );
}
