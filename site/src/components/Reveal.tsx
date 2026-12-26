"use client";

import { useEffect } from "react";

function prefersReducedMotion(): boolean {
  const stored = document.documentElement.getAttribute("data-reduced-motion");
  if (stored === "true") return true;
  if (stored === "false") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
    const mutation = new MutationObserver(disableMotion);
    mutation.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-reduced-motion"],
    });

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
      mutation.disconnect();
      media.removeEventListener("change", disableMotion);
    };
  }, []);

  return null;
}