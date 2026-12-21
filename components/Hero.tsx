"use client";
import { HERO } from "@/lib/content";
import { playOpening } from "@/lib/opening";

/* Markup and class names are the design side's own hero (see app/hero-design.css).
   Layer order, mask and geometry come from their source; only the image paths,
   the data and the play action are ours. */
export default function Hero() {
  return (
    <section className="hero dz" id="top" data-hero>
      <div className="hero__scene">
        <img src="/img/nile-hero.png" alt="" />
      </div>
      <div className="hero__glow" />
      <div className="hero__name" aria-hidden="true"><b>{HERO.word}</b></div>
      <div className="hero__reflect" />
      <div className="hero__portrait">
        <img src="/img/mounir-cut.png" alt="محمد منير وهو يغني" />
      </div>

      <div className="hero__foot">
        <div className="wrap">
          <div className="hero__tag">
            <span className="kicker">{HERO.kicker}</span>
            <h1>{HERO.title.join(" ")}</h1>
          </div>
          <div className="hero__dates">
            <b>{HERO.dates}</b>
            <span>{HERO.place}</span>
          </div>
        </div>
      </div>

      <a
        className="pill"
        href="#life"
        onClick={(e) => {
          e.preventDefault();
          void playOpening();
        }}
      >
        <i aria-hidden="true"><s /><s /><s /><s /></i>
        {HERO.cta}
      </a>
      <span className="credit">{HERO.tag}</span>
    </section>
  );
}
