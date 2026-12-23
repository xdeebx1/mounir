import { HERO } from "@/lib/content";
import { getManifest } from "@/lib/audio";
import { buildIndex } from "@/lib/tracks";
import { OPENING_AUDIO_URL, OPENING_TRACK } from "@/lib/config";
import OpeningPlay from "@/components/OpeningPlay";
import HeroArt from "@/components/HeroArt";

/* Markup and class names are the design side's own hero (see app/design-all.css).
   The picture is the frame he approved, one image; the band's shape, the data
   and the play action are ours.

   The opening song's file is resolved here, at build time, and handed to the
   button already absolute. The click then sets the source and plays in the same
   gesture — no fetch in between, which is what iOS refuses. */
export default async function Hero() {
  const manifest = await getManifest();
  const opening = buildIndex(manifest.entries).find(
    (t) => t.albumNo === OPENING_TRACK.albumNo && t.no === OPENING_TRACK.no && t.src
  );

  return (
    <div className="hero__pin">
    <section className="hero dz" id="top" data-hero>
      <HeroArt />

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

      <OpeningPlay
        label={HERO.cta}
        track={
          opening
            ? {
                id: `open-${opening.id}`,
                title: opening.title,
                album: opening.albumTitle,
                year: opening.year,
                src: OPENING_AUDIO_URL,
              }
            : null
        }
      />
      <span className="credit">{HERO.tag}</span>
    </section>
    </div>
  );
}
