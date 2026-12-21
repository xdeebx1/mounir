import HeroMotion from "@/components/HeroMotion";

/* The hero's picture, as he approved it: one frame, the desktop composition,
   delivered at five widths and downscaled from the 1440x900 original. The
   browser picks the width from srcset; nothing here is stretched.

   On the stage the picture covers the screen: exactly, at 1440x900, and on the
   phone centred on him so the crown and his hands stay in frame and the wall
   closes the bottom. */
const WIDTHS = [390, 480, 768, 1024, 1440];

/* The design's layers go here when they arrive: each one sits on the same
   stage with its own travel, in px across the whole scroll (negative moves up
   against the scroll, positive moves down with it) and its own z-index above
   the picture. Empty for now, so the stage is the approved picture alone and
   every rate is zero at the top of the page. */
const LAYERS: { key: string; src: string; r: number; z: number }[] = [];

export default function HeroArt() {
  return (
    <div className="hero__art" aria-hidden="true">
      <img
        className="hero__photo"
        src="/img/hero/hero-1440.jpg"
        srcSet={WIDTHS.map((w) => `/img/hero/hero-${w}.jpg ${w}w`).join(", ")}
        sizes="100vw"
        width={1440}
        height={900}
        alt=""
        decoding="async"
        fetchPriority="high"
      />
      {LAYERS.map((l) => (
        <div key={l.key} className="hl" style={{ zIndex: l.z, "--r": l.r } as React.CSSProperties}>
          <img src={l.src} alt="" decoding="async" />
        </div>
      ))}
      <HeroMotion />
    </div>
  );
}
