"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/nav";

/* Markup and class names are the design side's own nav. What changed with the
   per-page split: the links are routes, the triangle marks the page you are on,
   and off the hero the bar carries its own navy ground so white text never sits
   on a cream section. */
export default function Nav() {
  const pathname = usePathname() || "/";
  const home = pathname === "/";
  const [past, setPast] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!home) return;
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  useEffect(() => setOpen(false), [pathname]);

  const solid = !home || past;
  const isOn = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const link = (n: (typeof NAV_LINKS)[number]) => (
    <Link key={n.href} href={n.href} aria-current={isOn(n.href) ? "page" : undefined}>
      {n.label}
    </Link>
  );

  return (
    <header className={`nb dz${solid ? " nb--solid" : ""}`}>
      <div className="nb__in">
        <nav className="nb__side" aria-label="الأقسام">
          {NAV_LINKS.filter((l) => l.side === "start").map(link)}
        </nav>
        <Link className="nb__logo" href="/" aria-label="محمد منير، الرئيسية">
          <b>منير</b>
          <i>الكينج</i>
        </Link>
        <nav className="nb__side nb__side--end" aria-label="الأقسام">
          {NAV_LINKS.filter((l) => l.side === "end").map(link)}
        </nav>
        <button className="nb__menu" aria-label="افتح القايمة" onClick={() => setOpen(true)}>
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
            <path d="M0 1h18M0 6h18M0 11h12" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>
      {open && (
        <div className="mobilemenu" role="dialog" aria-modal="true">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isOn(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link href="/sources">المصادر</Link>
          <button className="pill" onClick={() => setOpen(false)}>اقفل</button>
        </div>
      )}
    </header>
  );
}
