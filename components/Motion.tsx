"use client";
import { useEffect } from "react";

/* The motion layer. The design's own CSS carries the states (`.w` faint ->
   `.w.on` inked); this drives them, in the order the design describes: the
   figure rises into the hero, sections reveal as they come up, and the life
   paragraph inks in word by word across its own scroll span.

   Two rules keep it honest:
   - only what is still below the fold is hidden, so nothing can be left
     invisible if the observer never fires;
   - with reduced motion the transforms are skipped and only the ink changes,
     because a colour change is not the thing that makes people ill. */
export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    const hero = document.querySelector(".hero");
    if (!reduce) {
      // Two frames: one so the start state (opacity 0, translateY) is painted,
      // the next so the class that ends it lands after that paint. Adding both
      // in the same frame paints only the end state and the transition never
      // runs — which is exactly how the entrance was disappearing.
      root.dataset.motion = "on";
      void hero?.getBoundingClientRect();
      requestAnimationFrame(() => requestAnimationFrame(() => hero?.classList.add("is-in")));
    } else {
      hero?.classList.add("is-in");
    }

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".sec__head, .stage__block, .album-hero, .sleeves a, .films li, .works li, .tl__row, .src__card, .hero__foot, .sec > .wrap > .lede, .figure, .quote, .words blockquote"
      )
    );

    let io: IntersectionObserver | null = null;
    if (!reduce) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("rv-in");
              io!.unobserve(e.target);
            }
          });
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.06 }
      );
    }

    targets.forEach((el, i) => {
      if (reduce) return;
      // Anything already on screen stays as it is: no flash, and no element
      // can be stranded at opacity 0 by a missing observation.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.94) return;
      el.classList.add("rv");
      el.style.setProperty("--rv-delay", `${Math.min(i % 6, 5) * 55}ms`);
      io!.observe(el);
    });

    // ---- the paragraph, inked word by word --------------------------------
    const para = document.querySelector<HTMLElement>(".life__type");
    const words = Array.from(document.querySelectorAll<HTMLElement>(".life__type .w"));
    let onScroll: (() => void) | null = null;
    if (para && words.length) {
      words.forEach((w) => w.classList.remove("on"));
      const step = (p: number) => Math.round(Math.min(1, Math.max(0, p)) * words.length);
      onScroll = () => {
        const r = para.getBoundingClientRect();
        const vh = window.innerHeight;
        // Its own span: from the moment the paragraph's top reaches the bottom
        // edge until its last line has climbed to a third of the screen. At
        // desktop width that is about a screen and a half of scrolling, so the
        // ink crawls instead of flipping.
        const start = vh;
        const end = vh * 0.34 - r.height;
        const p = (start - r.top) / (start - end);
        const n = step(p);
        for (let i = 0; i < words.length; i++) words[i].classList.toggle("on", i < n);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }

    return () => {
      io?.disconnect();
      if (onScroll) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
    };
  }, []);

  return null;
}
