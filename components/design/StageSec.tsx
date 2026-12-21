/* Stage section: the design side's markup, with the lists lifted into data so
   every count on the section is derived from the list it describes. Change a
   card and the numbers follow; there is no typed count anywhere in here. */

const ar = (n: number) => String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

type Work = { title: string; year?: string; img?: string; alt?: string; noShot?: string };

const FILMS: Work[] = [
  { title: "حدوتة مصرية", year: "١٩٨٢", img: "/img/stage/حدوتة-مصرية.jpg" },
  { title: "اليوم السادس", year: "١٩٨٦", img: "/img/stage/اليوم-السادس.jpg" },
  { title: "الطوق والإسورة", year: "١٩٨٦", img: "/img/stage/الطوق-والإسورة.jpg" },
  { title: "يوم مر ويوم حلو", year: "١٩٨٨", img: "/img/stage/يوم-مر-ويوم-حلو.jpg" },
  { title: "شباب على كف عفريت", year: "١٩٩٠", img: "/img/stage/شباب-على-كف-عفريت.jpg" },
  { title: "حكايات الغريب", year: "١٩٩٢", img: "/img/stage/حكايات-الغريب.jpg" },
  { title: "ليه يا هرم", year: "١٩٩٣", img: "/img/stage/ليه-يا-هرم.jpg" },
  { title: "البحث عن توت عنخ آمون", year: "١٩٩٧", img: "/img/stage/البحث-عن-توت-عنخ-آمون.jpg" },
  { title: "المصير", year: "١٩٩٧", img: "/img/stage/المصير.jpg" },
  { title: "دنيا", year: "٢٠٠٥", img: "/img/stage/دنيا.jpg" },
  { title: "مفيش غير كده", year: "٢٠٠٦", img: "/img/stage/مفيش-غير-كده.jpg" },
];

const PLAYS: Work[] = [
  { title: "الملك هو الملك", year: "صورة من العرض", img: "/img/stage/الملك-هو-الملك.jpg", alt: "صورة من عرض الملك هو الملك" },
  { title: "الشحاتين", year: "١٩٨٨", img: "/img/stage/الشحاتين.jpg", alt: "بوستر مسرحية الشحاتين" },
  { title: "مساء الخير يا مصر", year: "١٩٩٥", noShot: "مفيش صورة متاحة للعرض" },
];

const SERIES: Work[] = [
  { title: "علي عليوة", year: "١٩٩٢", img: "/img/stage/علي-عليوة.jpg", alt: "صورة من مسلسل علي عليوة" },
  { title: "جمهورية زفتى", year: "١٩٩٧", img: "/img/stage/جمهورية-زفتى.jpg", alt: "صورة من مسلسل جمهورية زفتى" },
  { title: "المغني", year: "٢٠١٦", img: "/img/stage/المغني.jpg", alt: "صورة من مسلسل المغني" },
];

const nFilms = FILMS.length;
const nPlays = PLAYS.length;
const nSeries = SERIES.length;

function WorkList({ items, kind }: { items: Work[]; kind: "بوستر" | "صورة من" }) {
  return (
    <ul className={kind === "بوستر" ? "films" : "works"}>
      {items.map((w) => (
        <li key={w.title} className={w.noShot ? "noshot" : undefined}>
          <figure>
            {w.noShot ? (
              <span className="t">{w.title}</span>
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={w.img} alt={w.alt ?? `${kind} ${w.title}`} />
            )}
            {w.noShot ? <span className="n">{w.noShot}</span> : null}
          </figure>
          <div className="cap">
            <b>{w.title}</b>
            {w.year ? <i>{w.year}</i> : null}
          </div>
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
            {ar(nFilms)} فيلم، {ar(nPlays)} مسرحيات، {ar(nSeries)} مسلسلات
          </span>
        </div>
        <div className="rule" style={{background:"rgb(232 211 173 / .22)"}}></div>
      </div>

      <div className="stage__block">
        <h3>السينما <em>{ar(nFilms)} فيلم</em></h3>
        <WorkList items={FILMS} kind="بوستر" />
      </div>

      <div className="stage__cols stage__cols--two">
        <div className="stage__block">
          <h3>المسرح <em>{ar(nPlays)} مسرحيات</em></h3>
          <WorkList items={PLAYS} kind="صورة من" />
          <p className="stage__foot">ومن عرض «الملك هو الملك» ١٩٨٨ جاله لقب «الكينج».</p>
        </div>
        <div className="stage__block">
          <h3>التليفزيون <em>{ar(nSeries)} مسلسلات</em></h3>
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
