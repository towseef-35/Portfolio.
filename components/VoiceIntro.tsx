"use client";

import { useEffect, useState } from "react";

type Phase = "idle" | "playing" | "blocked";

let phase: Phase = "idle";
let pending: Promise<void> | null = null;
let shared: HTMLAudioElement | null = null;

function track() {
  if (!shared && typeof Audio !== "undefined") {
    shared = new Audio("/audio/introduction.mp3");
    shared.preload = "auto";
  }
  return shared;
}

function begin() {
  const audio = track();
  if (!audio || phase === "playing") return Promise.resolve();
  if (pending) return pending;
  pending = audio
    .play()
    .then(() => {
      phase = "playing";
      pending = null;
    })
    .catch((error: unknown) => {
      pending = null;
      phase = "blocked";
      throw error;
    });
  return pending;
}

export function VoiceIntro() {
  const [needsGesture, setNeedsGesture] = useState(phase === "blocked");
  const [playing, setPlaying] = useState(phase === "playing");

  useEffect(() => {
    let alive = true;
    if (phase === "blocked") {
      setNeedsGesture(true);
      return;
    }
    begin()
      .then(() => {
        if (alive) {
          setPlaying(true);
          setNeedsGesture(false);
        }
      })
      .catch(() => {
        if (alive) setNeedsGesture(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  const enable = () => {
    const audio = track();
    if (!audio) return;
    phase = "idle";
    pending = null;
    void audio
      .play()
      .then(() => {
        phase = "playing";
        setPlaying(true);
        setNeedsGesture(false);
      })
      .catch(() => setNeedsGesture(true));
  };

  return (
    <>
      <p className="sr-only" aria-live="polite">
        {playing ? "Introduction playing." : ""}
      </p>
      {needsGesture ? (
        <button type="button" className="voice-enable" onClick={enable}>
          Enable audio
        </button>
      ) : null}
    </>
  );
}
