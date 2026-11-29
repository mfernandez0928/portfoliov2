import Lenis from "lenis";
import { prefersReducedMotion } from "../lib/useReducedMotion.ts";

/**
 * Turns on purposeful motion: hero reveal, chibi pop-in on scroll, smooth scrolling.
 * Content is visible without this (all hiding CSS is scoped to html.motion).
 * Does nothing when the visitor prefers reduced motion. Returns a cleanup.
 */
export function initMotion(): () => void {
  if (prefersReducedMotion()) return () => {};

  const html = document.documentElement;
  html.classList.add("motion");
  const raf = requestAnimationFrame(() =>
    document.getElementById("app")?.classList.add("in"),
  );

  let io: IntersectionObserver | undefined;
  if (typeof IntersectionObserver !== "undefined") {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          obs.unobserve(e.target);
        }),
      { threshold: 0.4 },
    );
    document.querySelectorAll("img.chibi").forEach((img) => obs.observe(img));
    io = obs;
  } else {
    document
      .querySelectorAll("img.chibi")
      .forEach((img) => img.classList.add("in"));
  }

  let lenis: Lenis | undefined;
  let loop = 0;
  try {
    // Ignore wheel/touch while the mobile drawer is open, so the page behind it stays put.
    lenis = new Lenis({ anchors: true, prevent: () => html.classList.contains("nav") });
    const step = (t: number) => {
      lenis?.raf(t);
      loop = requestAnimationFrame(step);
    };
    loop = requestAnimationFrame(step);
  } catch {
    lenis = undefined;
  }

  return () => {
    cancelAnimationFrame(raf);
    cancelAnimationFrame(loop);
    io?.disconnect();
    lenis?.destroy();
    html.classList.remove("motion");
  };
}
