"use client";
import { useEffect } from "react";

/* The hero's scroll. The design's own pacing: the picture is pinned for a
   screen, and the layers move at their own rates as it goes, so it settles into
   depth instead of sliding off. One number, --p, drives every layer; the CSS
   holds the rates. Reduced motion gets a still frame. */
export default function HeroMotion() {
  useEffect(() => {
    const art = document.querySelector<HTMLElement>(".hero__art");
    if (!art) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const run = () => {
      raf = 0;
      const h = window.innerHeight || 1;
      const p = Math.min(1, Math.max(0, window.scrollY / (h * 1.35)));
      art.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
