import HeroMotion from "@/components/HeroMotion";

/* The hero's picture, as he approved it: one frame, the desktop composition,
   delivered at five widths and downscaled from the 1440x900 original. All five
   are the same 16:10 picture, so the band keeps its own shape everywhere: full
   width and uncropped on the desktop, the 390x244 band on the phone. The
   browser picks the width from srcset; nothing here is stretched, cropped or
   re-composed.

   The site's own motion rides on it: HeroMotion still sets --p on this box as
   the page scrolls, and the stylesheet holds the rates. */
const WIDTHS = [390, 480, 768, 1024, 1440];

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
      <HeroMotion />
    </div>
  );
}
