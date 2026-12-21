import Link from "next/link";
import { ALBUMS as SECTION } from "@/lib/content";
import { ALBUMS as CATALOGUE, ar } from "@/lib/catalogue";

export default function Albums() {
  const h = SECTION.hero;
  return (
    <section id="albums" className="albums">
      <div className="patternband" aria-hidden />
      <div className="section wrap">
        <div className="headblock">
          <span className="eyebrow">
            <i />
            <i />
            <i />
            {SECTION.eyebrow}
          </span>
          <h2 style={{ textAlign: "right" }}>{SECTION.title}</h2>
          <div className="rule" />
          <div style={{ width: "100%", display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
            <span className="meta">
              {SECTION.note} — {ar(CATALOGUE.length)} ألبوم للأخر
            </span>
          </div>
        </div>

        <div className="album-hero">
          <div className="sleeve-big">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={h.img} alt={`غلاف ألبوم ${h.title} — ${h.year}`} className="cover" />
            <span className="pill-tag">{h.pill}</span>
          </div>

          <div>
            <h3>
              {h.h3[0]}
              <br />
              {h.h3[1]}
            </h3>
            <div className="albumtracks">
              {h.tracks.map((t) => (
                <div className="albumtrack" key={t.t}>
                  <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ color: "var(--sun-2)", fontSize: 11 }}>▶</span>
                    <b style={{ fontWeight: 700 }}>{t.t}</b>
                  </span>
                  <span className="meta">{t.s}</span>
                </div>
              ))}
            </div>
            <p className="lede" style={{ marginTop: 24, fontSize: 15.5 }}>
              {h.para}
            </p>
            <Link href="/album/3" className="pill ghost" style={{ marginTop: 18 }}>
              افتح صفحة الألبوم
            </Link>
          </div>
        </div>

        <div className="albumgrid">
          {CATALOGUE.map((a) => (
            <Link
              href={`/album/${a.slug}`}
              className="card"
              key={a.slug}
              aria-label={`${a.title} — ${a.year}`}
            >
              {a.cover ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={a.cover} alt={`غلاف ألبوم ${a.title} — ${a.year}`} className="cover" />
              ) : (
                <div className={`designed${a.designed ? "" : " plain"}`}>
                  <span className="badge">{a.designed ? "غلاف تصميمي" : "من غير غلاف"}</span>
                  <span className="name">{a.title}</span>
                  <span className="yr">{a.year}</span>
                  <span className="frame" aria-hidden />
                </div>
              )}
            </Link>
          ))}
        </div>
      </div>
      <div className="patternband" aria-hidden />
    </section>
  );
}
