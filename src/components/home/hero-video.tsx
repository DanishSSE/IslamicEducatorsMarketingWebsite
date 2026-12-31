"use client";

import { useState, useSyncExternalStore } from "react";
import { HERO_VIDEO_SRC } from "@/constants/images";
import { cn } from "@/lib/utils";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const isMotionReduced = () => window.matchMedia(REDUCED_MOTION).matches;

/** The server can't know the visitor's setting, so it sends no video. */
const isMotionReducedOnServer = () => true;

/** The moving background of the Home hero. The green pattern under it shows
    until the video plays, if it fails, and for visitors who asked for less
    motion: for them the video is not even downloaded. */
export function HeroVideo() {
  const motionReduced = useSyncExternalStore(
    subscribe,
    isMotionReduced,
    isMotionReducedOnServer,
  );
  const [playing, setPlaying] = useState(false);

  if (motionReduced) return null;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 transition-opacity duration-700",
        playing ? "opacity-100" : "opacity-0",
      )}
    >
      <video
        src={HERO_VIDEO_SRC}
        autoPlay
        muted
        loop
        playsInline
        tabIndex={-1}
        onPlaying={() => setPlaying(true)}
        onError={() => setPlaying(false)}
        className="h-full w-full object-cover"
      />
      <div className="home-hero-video-overlay absolute inset-0" />
    </div>
  );
}
