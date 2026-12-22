"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "@/lib/nav";

/* Markup and class names are the design side's own nav. What changed with the
   per-page split: the links are routes, the triangle marks the page you are on,
   and off the hero the bar carries its own navy ground so white text never sits
   on a cream section.

   The mobile menu is a sibling of the header, not a child: the header carries a
   backdrop-filter, which makes it the containing block for fixed children, so a
   menu nested inside it was clipped to the height of the bar. */
export default function Nav() {
  const pathname = usePathname() || "/";
  const home = pathname === "/";
  const [past, setPast] = useState(false);
  const [down, setDown] = useState(false);
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement | null>(null);
  const panel = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!home) return;
    // Bakar's nav: off the top of the screen at rest, down as soon as the page
    // moves, and solid from the first pixel of scroll so its links never sit
    // white on the cream beside the card
    const onScroll = () => {
      setPast(window.scrollY > window.innerHeight * 0.72);
      // Bakar's nav lands after the hero's pin has let go, not on the first
      // pixel of scroll: it comes down once the card has started to leave
      setDown(window.scrollY > window.innerHeight + 190);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  useEffect(() => setOpen(false), [pathname]);

  // While the menu is open: the page behind does not scroll, Escape closes it,
  // focus goes into the panel and comes back to the button afterwards.
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.classList.add("menu-open");
    panel.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("a,button");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("menu-open");
      document.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [open]);

  const solid = !home || down || past;
  const isOn = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const link = (n: (typeof NAV_LINKS)[number]) => (
    <Link key={n.href} href={n.href} aria-current={isOn(n.href) ? "page" : undefined}>
      {n.label}
    </Link>
  );

  return (
    <>
      <header
        className={`nb dz${home ? " nb--home" : ""}${down ? " nb--down" : ""}${solid ? " nb--solid" : ""}`}
      >
        <div className="nb__in">
          <nav className="nb__side" aria-label="الأقسام">
            {NAV_LINKS.filter((l) => l.side === "start").map(link)}
          </nav>
          <Link className="nb__logo" href="/" aria-label="محمد منير، الرئيسية">
            <b>منير</b>
            <i>الكينج</i>
          </Link>
          <nav className="nb__side nb__side--end" aria-label="أقسام تانية">
            {NAV_LINKS.filter((l) => l.side === "end").map(link)}
          </nav>
          <button
            ref={btn}
            className="nb__menu"
            aria-label={open ? "اقفل القايمة" : "افتح القايمة"}
            aria-expanded={open}
            aria-controls="mobilemenu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
              <path d="M0 1h18M0 6h18M0 11h12" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>
      </header>

      {open && (
        <div className="mobilemenu" id="mobilemenu" role="dialog" aria-modal="true" aria-label="القايمة" ref={panel}>
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isOn(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link href="/sources" aria-current={isOn("/sources") ? "page" : undefined}>
            المصادر
          </Link>
          <button className="mobilemenu__x" onClick={() => setOpen(false)} aria-label="اقفل القايمة">
            <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            اقفل
          </button>
        </div>
      )}
    </>
  );
}
