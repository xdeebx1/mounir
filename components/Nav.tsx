"use client";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/content";

export default function Nav() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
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

  const link = (n: (typeof NAV)[number]) => (
    <a
      key={n.id}
      href={`/#${n.id}`}
      className="link"
      data-active={active === n.id ? "true" : undefined}
      style={active === n.id ? { color: "#fff" } : undefined}
    >
      {n.label}
      {active === n.id && (
        <span
          aria-hidden
          style={{
            position: "absolute",
            insetInline: 0,
            bottom: -8,
            height: 9,
            backgroundImage: "var(--pat)",
            backgroundSize: "36px 18px",
          }}
        />
      )}
    </a>
  );

  const right = NAV.slice(0, 2);
  const left = NAV.slice(2);

  return (
    <>
      <header className="nav">
        <div className="inner">
          <nav className="links right" aria-label="أقسام">
            {right.map(link)}
          </nav>
          <a href="/" className="brand" aria-label="محمد منير — الرئيسية">
            منير
            <small>الكينج</small>
          </a>
          <nav className="links left" aria-label="أقسام">
            {left.map(link)}
          </nav>
          <button className="menubtn" onClick={() => setOpen(true)} aria-label="القائمة">
            القائمة
          </button>
        </div>
      </header>

      {open && (
        <div className="mobilemenu" role="dialog" aria-modal="true">
          <button onClick={() => setOpen(false)} aria-label="اقفل">اقفل ×</button>
          {NAV.map((n) => (
            <a key={n.id} href={`/#${n.id}`} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
          <a href="/sources" onClick={() => setOpen(false)} style={{ fontSize: 20 }}>
            المصادر
          </a>
        </div>
      )}
    </>
  );
}
