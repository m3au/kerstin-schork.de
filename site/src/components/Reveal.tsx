"use client";

import { useEffect } from "react";

function prefersReducedMotion(): boolean {
  return (
    document.documentElement.getAttribute("data-reduced-motion") === "true" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function Reveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (prefersReducedMotion()) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));

    const fallback = window.setTimeout(() => {
      nodes.forEach((node) => node.classList.add("is-visible"));
    }, 1200);

    const disableMotion = () => {
      if (!prefersReducedMotion()) return;
      document.documentElement.classList.remove("motion-ready");
      nodes.forEach((node) => node.classList.add("is-visible"));
      observer.disconnect();
    };

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener("change", disableMotion);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
      media.removeEventListener("change", disableMotion);
    };
  }, []);

  return null;
}