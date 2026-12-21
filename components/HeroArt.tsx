import HeroMotion from "@/components/HeroMotion";

/* The hero's art, layer by layer, as the design agent drew it: each element is
   its own transparent image at a fixed place on a 1440x846 desktop canvas and a
   390x844 phone canvas, and the canvas covers the hero so every layer keeps its
   place in the picture. The files are the delivered PNGs re-encoded to WebP at
   the same pixel size — same art, a fifth of the weight.

   The order is the design's own: sky, the Nile, the boats on the water, the
   houses in front of them, him, the gold wordmark, the crown, and the Bakar
   wall in front of everything.

   The wordmark is the one layer that is not an image: his name is set as live
   text in Mirza, the closest Arabic display face we can self-host to the gold
   lettering the design drew, so it keeps a sharp edge at every resolution. The
   box, the gold and the place in the stack are the design's own. */

const LAYERS: { key: string; desk: string; phone: string }[] = [
  { key: "sky", desk: "desk-01-sky", phone: "phone-01-sky" },
  { key: "nile", desk: "desk-02-nile", phone: "phone-02-nile" },
  { key: "boats", desk: "desk-05-boats", phone: "phone-05-boats" },
  { key: "housesL", desk: "desk-03-houses-left", phone: "phone-03-houses-left" },
  { key: "housesR", desk: "desk-04-houses-right", phone: "phone-04-houses-right" },
  { key: "portrait", desk: "desk-07-portrait", phone: "phone-07-portrait" },
  { key: "crown", desk: "desk-06-crown", phone: "phone-06-crown" },
  { key: "wall", desk: "desk-08-wall", phone: "phone-08-wall" },
];

export default function HeroArt() {
  return (
    <div className="hero__art" aria-hidden="true">
      {LAYERS.map((l) => (
        <div key={l.key} className={`hl hl--${l.key}`}>
          <picture>
            <source media="(max-width:900px)" srcSet={`/img/hero/${l.phone}.webp`} />
            <img src={`/img/hero/${l.desk}.webp`} alt="" decoding="async" />
          </picture>
        </div>
      ))}
      {/* منـير — mim, nun, one tatweel, yeh, reh (U+0645 U+0646 U+0640 U+064A
          U+0631). Real text, so the name never softens at any size. */}
      <div className="hl hl--wordmark">
        <span className="hero__wm">منـير</span>
      </div>
      <HeroMotion />
    </div>
  );
}
