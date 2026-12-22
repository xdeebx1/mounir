import HeroMotion from "@/components/HeroMotion";

/* The hero's stage: the approved picture cut into five layers by the design
   side, at their own rects on a 1440x900 frame. Stacked at those rects they
   reproduce the picture; the stage scales with the viewport, so at 1440x900 it
   is the picture exactly, and on a phone it is the cover crop he approved.

   Two sets of files: the design's own 1440 layers from 900px up, and a phone
   set cut to the part of the picture a phone actually shows, so a phone never
   downloads the big ones. The rects and the rates live in the stylesheet.

   Each layer carries --r, its travel in px across the whole scroll: the sky
   holds, the houses and the palms rise a little, he rises a little more, and
   the wall drops away in front of everything, so the stage settles into depth
   without opening a gap at any edge. */

const BLANK =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

type Layer = {
  key: string;
  src: string;
  /** the phone set; absent where the layer is outside the phone's crop */
  phone?: string;
  z: number;
  flip?: boolean;
};

const LAYERS: Layer[] = [
  { key: "sky", src: "01-sky.webp", phone: "p/01-sky.webp", z: 1 },
  { key: "houses", src: "02-houses.webp", phone: "p/02-houses.webp", z: 2 },
  { key: "palmL", src: "03-palm.webp", z: 3 },
  { key: "palmR", src: "03-palm.webp", z: 3, flip: true },
  { key: "king", src: "04-king.webp", phone: "p/04-king.webp", z: 4 },
  { key: "wall", src: "05-wall.webp", phone: "p/05-wall.webp", z: 5 },
];

export default function HeroArt() {
  return (
    <div className="hero__art" aria-hidden="true">
      <div className="hero__stage">
        {LAYERS.map((l) => (
          <div
            key={l.key}
            className={`hl hl--${l.key}`}
            style={{ zIndex: l.z, "--flip": l.flip ? -1 : 1 } as React.CSSProperties}
          >
            <picture>
              <source media="(max-width:899px)" srcSet={l.phone ? `/img/hero/stage/${l.phone}` : BLANK} />
              <img
                src={`/img/hero/stage/${l.src}`}
                alt=""
                decoding="async"
                fetchPriority={l.key === "sky" ? "high" : "auto"}
              />
            </picture>
          </div>
        ))}
      </div>
      <HeroMotion />
    </div>
  );
}
