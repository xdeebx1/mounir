"use client";
import { useEffect, useState } from "react";

/* Markup, class names and the aria-current triangle are the design side's own
   nav (see app/hero-design.css). Only the hrefs are ours. */
const LINKS = [
  { id: "life", label: "الحكاية", side: "start" },
  { id: "albums", label: "الألبومات", side: "start" },
  { id: "stage", label: "السينما", side: "end" },
  { id: "road", label: "المشوار", side: "end" },
  { id: "words", label: "كلامه", side: "end" },
];

export default function Nav() {
  const [active, setActive] = useState("life");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const els = LINKS.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const link = (n: (typeof LINKS)[number]) => (
    <a key={n.id} href={`/#${n.id}`} aria-current={active === n.id ? "true" : undefined}>
      {n.label}
    </a>
  );

  return (
    <header className="nb dz">
      <div className="nb__in">
        <nav className="nb__side" aria-label="الأقسام">
          {LINKS.filter((l) => l.side === "start").map(link)}
        </nav>
        <a className="nb__logo" href="#top" aria-label="محمد منير، الرئيسية">
          <b>منير</b>
          <i>الكينج</i>
        </a>
        <nav className="nb__side nb__side--end" aria-label="الأقسام">
          {LINKS.filter((l) => l.side === "end").map(link)}
        </nav>
        <button className="nb__menu" aria-label="افتح القايمة" onClick={() => setOpen(true)}>
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
            <path d="M0 1h18M0 6h18M0 11h12" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>
      {open && (
        <div className="mobilemenu" role="dialog" aria-modal="true">
          {LINKS.map((l) => (
            <a key={l.id} href={`/#${l.id}`} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <button className="pill" onClick={() => setOpen(false)}>اقفل</button>
        </div>
      )}
    </header>
  );
}
