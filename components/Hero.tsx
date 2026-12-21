"use client";
import { HERO } from "@/lib/content";
import { playOpening } from "@/lib/opening";

export default function Hero() {
  return (
    <section className="hero" id="top" data-hero>
      <div className="hero-bg" aria-hidden />
      <div className="hero-veil" aria-hidden />
      <div className="hero-word" aria-hidden><span>{HERO.word}</span></div>
      <div className="hero-portrait" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/mounir-cut.png" alt="" />
      </div>

      <div className="hero-inner">
        <div className="hero-head">
          <div className="hero-kicker">{HERO.kicker}</div>
          <h1>
            {HERO.title[0]}
            <br />
            {HERO.title[1]}
          </h1>
        </div>
        <div className="hero-meta">
          <div className="hero-dates">{HERO.dates}</div>
          <div className="hero-sub">{HERO.place}</div>
        </div>

      </div>
        <div className="hero-bottom">
          <div className="hero-tag">{HERO.tag}</div>
          <button
            className="pill"
            onClick={() => void playOpening()}
            title="شغّل الأغاني"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M3 9.5V6.5" stroke="#1b1511" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M6.3 11.5v-7" stroke="#1b1511" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M9.6 13V3" stroke="#1b1511" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M12.9 10.5v-5" stroke="#1b1511" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            {HERO.cta}
          </button>
        </div>
    </section>
  );
}
