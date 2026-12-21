import Link from "next/link";
import { SONGS, SONGS_META } from "@/lib/content";

const slug = (t: string) => t.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

export default function Songs() {
  return (
    <section className="section" id="songs">
      <div className="wrap">
        <div className="headblock">
          <span className="eyebrow">
            <i /><i /><i />
            {SONGS_META.eyebrow}
          </span>
          <h2 style={{ textAlign: "right" }}>
            {SONGS_META.title[0]}
            <br />
            {SONGS_META.title[1]}
          </h2>
          <div style={{ width: "100%", display: "flex", justifyContent: "flex-start", marginTop: 8 }}>
            <span className="meta">{SONGS_META.count}</span>
          </div>
          <div className="rule" />
          <div style={{ width: "100%", display: "flex", justifyContent: "flex-start", marginTop: 18 }}>
            <span className="meta" style={{ textAlign: "right" }}>{SONGS_META.hint}</span>
          </div>
        </div>

        <div className="songlist">
          {SONGS.map((s) => (
            <Link key={s.n} href={`/album/${slug(s.album)}`} className="songrow">
              <span className="n">{s.n}</span>
              <span>
                <div className="t">{s.title}</div>
                <div className="a">
                  {s.album} <b>{s.year}</b>
                </div>
              </span>
              <span className="arrow" aria-hidden>←</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
