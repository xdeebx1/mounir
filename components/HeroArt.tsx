import HeroMotion from "@/components/HeroMotion";

/* The hero's stage: the approved picture cut into five layers by the design
   side, at their own rects on a 1440x900 frame. Stacked at those rects they
   reproduce the picture; the stage scales with the viewport, so at 1440x900 it
   is the picture exactly, and on a phone it is the cover crop he approved.

   Each layer carries --r, its travel in px across the whole scroll: the sky
   holds, the houses and the palms rise a little, he rises a little more, and
   the wall drops away in front of everything, so the stage settles into depth
   without opening a gap at any edge. */

type Layer = {
  key: string;
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** travel in px across the whole scroll; negative rises, positive drops */
  r: number;
  z: number;
  flip?: boolean;
};

const FRAME = { w: 1440, h: 900 };

const LAYERS: Layer[] = [
  { key: "sky", src: "01-sky.webp", x: 0, y: 0, w: 1440, h: 900, r: 0, z: 1 },
  { key: "houses", src: "02-houses.webp", x: 0, y: 310, w: 1440, h: 989, r: -12, z: 2 },
  { key: "palmL", src: "03-palm.webp", x: 10, y: 340, w: 373, h: 560, r: -22, z: 3 },
  { key: "palmR", src: "03-palm.webp", x: 1057, y: 340, w: 373, h: 560, r: -22, z: 3, flip: true },
  { key: "king", src: "04-king.webp", x: 420, y: 152, w: 600, h: 748, r: -34, z: 4 },
  { key: "wall", src: "05-wall.webp", x: 0, y: 661, w: 1440, h: 239, r: 50, z: 5 },
];

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export default function HeroArt() {
  return (
    <div className="hero__art" aria-hidden="true">
      <div className="hero__stage">
        {LAYERS.map((l) => (
          <div
            key={l.key}
            className="hl"
            style={
              {
                left: pct(l.x, FRAME.w),
                top: pct(l.y, FRAME.h),
                width: pct(l.w, FRAME.w),
                height: pct(l.h, FRAME.h),
                zIndex: l.z,
                "--r": l.r,
                "--flip": l.flip ? -1 : 1,
              } as React.CSSProperties
            }
          >
            <img
              src={`/img/hero/stage/${l.src}`}
              alt=""
              decoding="async"
              fetchPriority={l.key === "sky" ? "high" : "auto"}
            />
          </div>
        ))}
      </div>
      <HeroMotion />
    </div>
  );
}
