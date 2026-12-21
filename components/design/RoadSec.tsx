/* The timeline. Each row that marks a work carries that work's own artwork —
   the album sleeve or the poster the site already holds — so the road has
   pictures without inventing any. Rows with no artwork we own stay type-only. */

type Row = { n: string; year: string; title: string; text: string; art?: string; alt?: string; key?: boolean };

const ROWS: Row[] = [
  { n: "٠١", year: "١٩٥٤", title: "مولده في منشية النوبة بأسوان", text: "اتولد يوم ١٠ أكتوبر في منشية النوبة بأسوان." },
  { n: "٠٢", year: "الستينات", title: "السد العالي وغرق قرى النوبة", text: "أسرته انتقلت مع أهل النوبة واستقرّت في القاهرة، وفيها درس." },
  { n: "٠٣", year: "١٩٧٧", title: "«علموني عنيكي» — أول ألبوم", text: "بعد ما عبد الرحيم منصور سمعه، وأحمد منيب درّبه على ألحان النوبة.", art: "/img/covers/علموني_عنيكي.webp", alt: "غلاف ألبوم علموني عنيكي" },
  { n: "٠٤", year: "١٩٨١", title: "«شبابيك» مع يحيى خليل", text: "النقطة اللي اتحوّل فيها لمشروع غنائي كامل: «الليلة يا سمرا»، «شجر الليمون».", art: "/img/covers/شبابيك.webp", alt: "غلاف ألبوم شبابيك" },
  { n: "٠٥", year: "١٩٨٢", title: "«حدوتة مصرية» — أول فيلم مع يوسف شاهين", text: "وبعدها «اليوم السادس» ١٩٨٦ و«المصير» ١٩٩٧.", art: "/img/stage/حدوتة-مصرية.webp", alt: "بوستر فيلم حدوتة مصرية" },
  { n: "٠٦", year: "١٩٨٨", title: "«الملك هو الملك» — واللقب", text: "المسرحية اللي اتعرضت في ١٩٨٨، ومنها بقى «الكينج». أعيد عرضها ٢٠٠٦.", art: "/img/stage/الملك-هو-الملك.webp", alt: "صورة من عرض الملك هو الملك", key: true },
  { n: "٠٧", year: "١٩٩٢", title: "«الطول واللون والحرية»", text: "ألبوم بقى جملة يرددها الناس لحد النهارده.", art: "/img/covers/الطول.webp", alt: "غلاف ألبوم الطول واللون والحرية" },
  { n: "٠٨", year: "١٩٩٤", title: "«أفتح قلبك»", text: "ومنه «لو بطلنا نحلم» و«يابا يابا» و«ياهل ترى».", art: "/img/covers/افتح_قلبك.webp", alt: "غلاف ألبوم إفتح قلبك" },
  { n: "٠٩", year: "١٩٩٨", title: "تتر «بكار»", text: "غنّى مقدمة ونهاية المسلسل الكرتوني، وبقى الصوت اللي حفظه الأطفال." },
  { n: "١٠", year: "٢٠٠٣", title: "«أحمر شفايف»", text: "ومنه «إقرار» و«شمندورة»، وحقق مبيعات كبيرة." },
  { n: "١١", year: "٢٠١٧", title: "«الروح للروح دايماً بتحن»", text: "ألبوم ٢٠١٧." },
  { n: "١٢", year: "٢٠٢٦", title: "رحل في ٢١ ديسمبر", text: "عن ٧٢ سنة، ونعته وزارة الثقافة المصرية.", key: true },
];

export default function RoadSec() {
  return (
<section className="sec road" id="road">
    <div className="wrap">
      <div className="sec__head">
        <span className="eyebrow">المشوار</span>
        <div className="row">
          <h2 className="h2">من أسوان للكينج</h2>
          <span className="count">١٩٥٤ — ٢٠٢٦</span>
        </div>
        <div className="rule"></div>
      </div>

      <div className="tl">
        {ROWS.map((r) => (
          <div key={r.n} className={`tl__row${r.art ? " tl__row--art" : ""}`} data-key={r.key ? "true" : undefined}>
            <span className="tl__n" aria-hidden="true">{r.n}</span>
            <div className="tl__y">{r.year}</div>
            <div className="tl__b">
              {r.art ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img className="tl__art" src={r.art} alt={r.alt ?? ""} loading="lazy" decoding="async" />
              ) : null}
              <b>{r.title}</b>
              <p>{r.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
  );
}
