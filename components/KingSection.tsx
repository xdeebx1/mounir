import Link from "next/link";
import { LIFE } from "@/lib/content";
import { ALBUMS as CATALOGUE } from "@/lib/catalogue";

/* The home page's last section, where the song list used to be. No rows and no
   player: two photographs of him, the short biography the site already tells in
   its own words, and the covers of the works it holds, each one a door to its
   album page. Nothing here is a new claim: the biography is the text the
   الحكاية page carries, and every cover comes from the catalogue. */
const SHOTS = [
  { src: "/img/villa-farewell.png", alt: "محمد منير على النيل في أسوان" },
  { src: "/img/villa-quiet.png", alt: "محمد منير عند الغروب على ضفة النيل" },
];

export default function KingSection() {
  const covers = CATALOGUE.filter((a) => a.cover).slice(0, 8);

  return (
    <section className="sec home__king dz" id="king">
      <div className="wrap">
        <div className="sec__head">
          <span className="eyebrow">عن منير</span>
          <div className="row">
            <h2 className="h2">الكينج في سطور</h2>
          </div>
          <div className="rule" />
        </div>

        <div className="king__lead">
          <p className="king__bio">{LIFE.figureText}</p>
          <dl className="king__facts">
            {LIFE.facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="king__shots">
          {SHOTS.map((s) => (
            <figure className="king__shot" key={s.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={s.alt} loading="lazy" />
            </figure>
          ))}
        </div>

        <div className="king__works">
          <div className="king__works__head">
            <span className="eyebrow">من أعماله</span>
            <Link className="king__more" href="/albums">
              كل الأعمال
            </Link>
          </div>
          <div className="king__covers">
            {covers.map((a) => (
              <Link className="king__cover" href={`/album/${a.slug}`} key={a.slug}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.cover as string} alt={`غلاف ألبوم ${a.title}`} loading="lazy" />
                <span className="king__cover__t">{a.title}</span>
                <span className="king__cover__y">{a.year}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
