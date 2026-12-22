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
      // the pin is 210svh, so the stage is held for 1.1 screens: p reaches 1
      // exactly when it lets go, which is where his card finishes too
      const p = Math.min(1, Math.max(0, window.scrollY / (h * 1.1)));
      art.style.setProperty("--p", p.toFixed(4));
      // Bakar's card, measured off his own site at 1440x900: the clip holds at
      // zero for the first half of the pin, then eases to 20px on every side
      // (40px radius) exactly as the pin runs out, and the picture zooms 1 to
      // 1.1 across the whole pin. Both are zero at the top, so the frame at
      // rest is the approved picture, untouched.
      const q = Math.min(1, Math.max(0, (p - 0.5) / 0.5));
      const eased = q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2;
      art.style.setProperty("--card", (eased * 20).toFixed(2));
      art.style.setProperty("--zoom", (p * 0.1).toFixed(4));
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
