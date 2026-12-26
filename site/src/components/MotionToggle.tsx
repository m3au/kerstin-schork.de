"use client";

import { useEffect, useState } from "react";
import { IconMotionReduce } from "@/components/icons";

export const REDUCED_MOTION_STORAGE_KEY = "kerstin-reduced-motion";

export function readReducedMotionPreference(): boolean {
  if (typeof window === "undefined") return false;
  const stored = window.localStorage.getItem(REDUCED_MOTION_STORAGE_KEY);
  if (stored === "true") return true;
  if (stored === "false") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function applyReducedMotion(reduced: boolean) {
  document.documentElement.setAttribute(
    "data-reduced-motion",
    reduced ? "true" : "false",
  );
  window.localStorage.setItem(REDUCED_MOTION_STORAGE_KEY, reduced ? "true" : "false");
  window.dispatchEvent(new Event("kerstin-motion-change"));
}

type MotionToggleProps = {
  variant?: "default" | "compact";
};

export function MotionToggle({ variant = "default" }: MotionToggleProps) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const sync = () => setReduced(readReducedMotionPreference());
    sync();
    applyReducedMotion(readReducedMotionPreference());
    window.addEventListener("kerstin-motion-change", sync);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMedia = () => {
      if (window.localStorage.getItem(REDUCED_MOTION_STORAGE_KEY) === null) {
        applyReducedMotion(media.matches);
        sync();
      }
    };
    media.addEventListener("change", onMedia);
    return () => {
      window.removeEventListener("kerstin-motion-change", sync);
      media.removeEventListener("change", onMedia);
    };
  }, []);

  const label = reduced ? "Bewegung wieder aktivieren" : "Bewegung reduzieren";

  return (
    <button
      className={`motion-toggle${variant === "compact" ? " motion-toggle-compact" : ""}`}
      type="button"
      aria-pressed={reduced}
      aria-label={label}
      title={label}
      onClick={() => {
        const next = !reduced;
        setReduced(next);
        applyReducedMotion(next);
      }}
    >
      {variant === "compact" ? (
        <IconMotionReduce className="motion-toggle-icon" />
      ) : (
        label
      )}
      {variant === "compact" ? (
        <span className="motion-toggle-compact-text">{label}</span>
      ) : null}
    </button>
  );
}