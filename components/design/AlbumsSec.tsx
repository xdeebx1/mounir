import Link from "next/link";

/* The design's albums block. Every sleeve opens the album page it belongs to:
   the slugs below are the catalogue's own, so a cover and its album can never
   point at different places. */
const SLEEVES = [
  { slug: "1", title: "علموني عنيكي", year: "١٩٧٧", cover: "/img/covers/علموني_عنيكي.webp" },
  { slug: "2", title: "بنتولد", year: "١٩٧٨", cover: "/img/covers/بنتولد.webp" },
  { slug: "4", title: "إتكلمي", year: "١٩٨٣", cover: "/img/covers/اتكلمي.webp" },
  { slug: "5", title: "بريء", year: "١٩٨٦", cover: "/img/covers/برئ.webp" },
  { slug: "6", title: "وسط الدايرة", year: "١٩٨٧", cover: "/img/covers/وسط_الدايرة.webp" },
  { slug: "7", title: "شيكولاتة", year: "١٩٨٩", cover: "/img/covers/شوكولاتة.webp" },
  { slug: "10", title: "أسامينا", year: "١٩٩١ — مجمّع", cover: "/img/covers/أسامينا.webp" },
  { slug: "14", title: "الطول واللون والحرية", year: "١٩٩٢", cover: "/img/covers/الطول.webp" },
  { slug: "15", title: "إفتح قلبك", year: "١٩٩٤", cover: "/img/covers/افتح_قلبك.webp" },
  { slug: "19", title: "الفرحة", year: "١٩٩٩", cover: "/img/covers/الفرحة.webp" },
  { slug: "20", title: "في عشق البنات", year: "٢٠٠٠", cover: "/img/covers/عشق_البنات.webp" },
];

export default function AlbumsSec() {
  return (
<section className="sec albums" id="albums">
    <div className="wrap">
      <div className="sec__head">
        <span className="eyebrow">الألبومات</span>
        <div className="row">
          <h2 className="h2">وعمر كامل من الغنا</h2>
          <span className="count">من «علموني عنيكي» ١٩٧٧</span>
        </div>
        <div className="rule"></div>
      </div>

      <div className="album-hero">
        <div className="sleeve has-cover">
          <img src="/img/covers/شبابيك.webp" alt="غلاف ألبوم شبابيك ١٩٨١" loading="lazy" decoding="async" />
          <span className="y">١٩٨١ — الألبوم اللي غيّر الحكاية</span>
          <span className="t">شبابيك</span>
        </div>
        <div className="album-hero__side">
          <h3>مع يحيى خليل، دخل الجاز على الأغنية المصرية</h3>
          <ul className="tracks">
            <li>الليلة يا سمرا <em>من أغاني الألبوم</em></li>
            <li>شجر الليمون <em>من أغاني الألبوم</em></li>
          </ul>
          <p className="lede">الألبوم ده هو النقطة اللي بعدها بقى منير صوت مختلف: نوبة، وجاز، وأغنية مصرية في حاجة واحدة.</p>
        </div>
      </div>

      <div className="sleeves">
        {SLEEVES.map((s) =>
          s.cover ? (
            <Link className="real" href={`/album/${s.slug}`} key={s.slug}>
              <img src={s.cover} alt={`غلاف ألبوم ${s.title} ${s.year}`} loading="lazy" decoding="async" />
              <b>{s.title}</b>
              <i>{s.year}</i>
            </Link>
          ) : (
            <Link className="design" href={`/album/${s.slug}`} key={s.slug}>
              <span className="badge">غلاف تصميمي</span>
              <b>{s.title}</b>
              <i>{s.year}</i>
            </Link>
          )
        )}
        <Link className="more" href="/albums#all-albums">
          <b>والباقي كمان</b>
          <i>الألبومات كلها</i>
        </Link>
      </div>
    </div>
  </section>
  );
}
