"use client";
import { useEffect } from "react";

/* The hero's scroll. The Bakar pacing: the stage is pinned for one screen, and
   the layers move at their own rates as it goes, so the picture settles into
   depth instead of sliding off. One number, --p, goes from 0 at the top of the
   page to 1 exactly when the stage releases, and every rate multiplies it; the
   stylesheet holds the rest. Reduced motion gets a still frame. */
export default function HeroMotion() {
  useEffect(() => {
    const art = document.querySelector<HTMLElement>(".hero");
    if (!art) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const run = () => {
      raf = 0;
      const h = window.innerHeight || 1;
      const p = Math.min(1, Math.max(0, window.scrollY / h));
      art.style.setProperty("--p", p.toFixed(4));
      // Bakar's card: over the first 0.62 of the pinned screen the stage clips
      // into a rounded card and the picture zooms inside it. Both are zero at
      // the top, so the frame at rest is the approved picture, untouched.
      const card = Math.min(1, p / 0.62);
      art.style.setProperty("--card", (card * 22).toFixed(2));
      art.style.setProperty("--zoom", (card * 0.12).toFixed(4));
      // and then the card lifts off the foot of the screen while the pin is
      // still holding, so the ground shows under it before it releases
      const up = Math.max(0, Math.min(1, (p - 0.62) / 0.38));
      art.style.setProperty("--up", (up * 0.12 * h).toFixed(2));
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
