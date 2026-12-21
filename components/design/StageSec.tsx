import Link from "next/link";
import { FILMS, PLAYS, SERIES, type Work } from "@/lib/stage";

/* Stage section: the design side's markup, with the lists lifted into data so
   every count on the section is derived from the list it describes. Change a
   card and the numbers follow; there is no typed count anywhere in here.
   Each card is a link to that work's own page. */

const ar = (n: number) => String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

const nFilms = FILMS.length;
const nPlays = PLAYS.length;
const nSeries = SERIES.length;

function WorkList({ items, kind }: { items: Work[]; kind: "بوستر" | "صورة من" }) {
  return (
    <ul className={kind === "بوستر" ? "films" : "works"}>
      {items.map((w) => (
        <li key={w.slug} className={w.noShot ? "noshot" : undefined}>
          <Link href={`/stage/${w.slug}`} aria-label={`${w.title} — صفحة العمل`}>
            <figure>
              {w.noShot ? (
                <>
                  <span className="t">{w.title}</span>
                  {w.year ? <span className="y">{w.year}</span> : null}
                </>
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={w.img} alt={w.alt ?? `${kind} ${w.title}`} loading="lazy" decoding="async" />
              )}

            </figure>
            {w.noShot ? null : (
              <div className="cap">
                <b>{w.title}</b>
                {w.year ? <i>{w.year}</i> : null}
              </div>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function StageSec() {
  return (
<section className="sec stage" id="stage">
    <div className="wrap">
      <span className="ghost" aria-hidden="true">الكينج</span>
      <div className="sec__head">
        <span className="eyebrow">السينما والمسرح والتليفزيون</span>
        <div className="row">
          <h2 className="h2">مش بس صوت</h2>
          <span className="count" style={{color:"rgb(232 211 173 / .66)"}}>
            {ar(nFilms)} فيلم في الأرشيف، {ar(nPlays)} مسرحيات، {ar(nSeries)} مسلسلات
          </span>
        </div>
        <div className="rule" style={{background:"rgb(232 211 173 / .22)"}}></div>
      </div>

      <div className="stage__block">
        <h3>السينما <em>{ar(nFilms)} فيلم في الأرشيف</em></h3>
        <WorkList items={FILMS} kind="بوستر" />
      </div>

      <div className="stage__cols stage__cols--two">
        <div className="stage__block">
          <h3>المسرح <em>{ar(nPlays)} مسرحيات في الأرشيف</em></h3>
          <WorkList items={PLAYS} kind="صورة من" />
          <p className="stage__foot">ومن عرض «الملك هو الملك» ١٩٨٨ جاله لقب «الكينج».</p>
        </div>
        <div className="stage__block">
          <h3>التليفزيون <em>{ar(nSeries)} مسلسلات في الأرشيف</em></h3>
          <WorkList items={SERIES} kind="صورة من" />
          <p className="stage__foot">غنّى كمان تتر مسلسل «بكار» الكرتوني، اللي بقى صوت جيل كامل.</p>
        </div>
      </div>

      <div className="stage__note">
        <b>مع يوسف شاهين</b>
        <p>«حدوتة مصرية» كانت أول فيلم ليه مع شاهين سنة ١٩٨٢، وبعدها «اليوم السادس» و«المصير» ١٩٩٧ — ثلاث محطات في السينما المصرية.</p>
      </div>
    </div>
  </section>
  );
}
