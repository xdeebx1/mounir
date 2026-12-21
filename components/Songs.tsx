import Link from "next/link";
import { SONGS, SONGS_META } from "@/lib/content";

const slug = (t: string) => t.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

/* Markup and classes are the design side's songs section; the rows come from
   our catalogue and the hrefs are our album routes. */
export default function Songs() {
  return (
    <section className="sec songs dz" id="songs">
      <div className="wrap">
        <div className="sec__head">
          <span className="eyebrow">{SONGS_META.eyebrow}</span>
          <div className="row">
            <h2 className="h2">{SONGS_META.title}</h2>
            <span className="count">{SONGS_META.count}</span>
          </div>
          <div className="rule" />
        </div>
        <p className="songs__hint">{SONGS_META.hint}</p>
        <ol className="songs__list">
          {SONGS.map((s) => (
            <li key={s.n}>
              <Link href={`/album/${slug(s.album)}`}>
                <span className="n">{s.n}</span>
                <span className="txt">
                  <b>{s.title}</b>
                  <i>{s.album} <s>{s.year}</s></i>
                </span>
                <span className="go" aria-hidden="true">←</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
