"use client";
import { useEffect } from "react";

/* The motion layer: the design's own CSS already carries the states
   (`.w` faint -> `.w.on` inked). This drives them, in the order the design
   describes: the figure rises into the hero, sections reveal on first view,
   and the life paragraph inks in word by word as it crosses the screen.
   Everything is off for prefers-reduced-motion, and nothing here changes
   markup or the resting layout. */
export default function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.dataset.motion = "on";

    const hero = document.querySelector(".hero");
    requestAnimationFrame(() => hero?.classList.add("is-in"));

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".sec__head, .stage__block, .album-hero, .sleeves a, .films li, .works li, .tl__row, .src__card, .hero__foot, .sec > .wrap > .lede"
      )
    );
    targets.forEach((el, i) => {
      el.classList.add("rv");
      el.style.setProperty("--rv-delay", `${Math.min(i % 6, 5) * 55}ms`);
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("rv-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );
    targets.forEach((el) => io.observe(el));

    const para = document.querySelector<HTMLElement>(".life__type");
    const words = Array.from(document.querySelectorAll<HTMLElement>(".life__type .w"));
    let onScroll: (() => void) | null = null;
    if (para && words.length) {
      words.forEach((w) => w.classList.remove("on"));
      onScroll = () => {
        const r = para.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = (vh * 0.8 - r.top) / (r.height + vh * 0.25);
        const n = Math.round(Math.min(1, Math.max(0, progress)) * words.length);
        for (let i = 0; i < words.length; i++) {
          words[i].classList.toggle("on", i < n);
        }
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }

    return () => {
      io.disconnect();
      if (onScroll) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
    };
  }, []);

  return null;
}
