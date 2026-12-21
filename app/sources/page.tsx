import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import PlayerDock from "@/components/PlayerDock";

type Row = { label: string; meta: string; href?: string; note?: string };
type Card = { title: string; count: string; rows: Row[]; intro?: string };

const CARDS: Card[] = [
  {
    title: "الصور",
    count: "٣ صور",
    intro: "الخلفيتين مولّدتين وباين عليهما علامة «صورة توضيحية». البورتريه مقطوع على الخلفية من ملفات التصميم، ومصدره الأصلي بيتأكد قبل ما الموقع ينشر.",
    rows: [
      {
        label: "بورتريه الواجهة",
        note: "مقطوع على الخلفية — من ملفات التصميم. مصدر الصورة الأصلية بيتأكد قبل النشر",
        meta: "ملفات التصميم",
      },
      { label: "خلفية النيل", note: "صورة مولّدة", meta: "ملفات التصميم" },
      { label: "صورة القرية النوبية", note: "صورة مولّدة", meta: "ملفات التصميم" },
    ],
  },
  {
    title: "أغلفة الألبومات",
    count: "١١ غلاف",
    intro:
      "أغلفة الألبومات على الموقع كلها تصميمية، وكل واحد عليها علامة «غلاف تصميمي». ملفات الأغلفة الأصلية لسه ما وصلتش مع ملفات التصميم، وأول ما توصل بتتبدّل صورة بصورة من غير ما يتغير أي حاجة تانية.",
    rows: [
      { label: "سنين الألبومات", meta: "الديسكوجرافيا · mohamedmounir.com" },
      { label: "شبابيك ١٩٨١", meta: "الألبوم المحوري في القسم" },
      { label: "الأغاني والألبومات", meta: "ملف الأغاني من فريق العمل" },
    ],
  },
  {
    title: "أغلفة السنغلات",
    count: "١٤ صورة",
    intro:
      "أغلفة السنغلات الأربعة اللي وصلت هي أغلفة رسمية للمنفردات. «رمضاننا معاك» مالوش غلاف منفرد، فاللي على الموقع لقطة من إعلان البنك المصري لرمضان ٢٠٢٦ — مش غلاف أغنية — وعلامة وكالة ٥ درجات ظاهرة في الكادر. باقي السنغلات من غير غلاف، والمكان بيفضل فاضي.",
    rows: [
      { label: "سيكر", meta: "غلاف المنفرد · ٢٠٢٦" },
      { label: "يسألوا عنك", meta: "غلاف المنفرد · ٢٠٢٦" },
      { label: "حراس الحياة / فلسطيني (مع فنانين)", meta: "غلاف المنفرد · ٢٠٢٥" },
      { label: "الذوق العالي", meta: "غلاف المنفرد · ٢٠٢٦" },
      { label: "رمضاننا معاك", meta: "غلاف إصدار البورتريه · علامة البنك المصري جزء من الغلاف · ٧٢٠×٧٢٠" },
      { label: "في حته لوحدي", meta: "غلاف المنفرد · ١٤٠٠×١٤٠٠ (أقصى حجم من Apple)" },
      { label: "تِعب (تتر حد أقصى)", meta: "غلاف المنفرد · ٣٠٠٠×٣٠٠٠" },
      { label: "Bet3ally (بتعلي)", meta: "غلاف المنفرد · ٣٠٠٠×٣٠٠٠" },
      { label: "Makani (feat. Mohamed Mounir)", meta: "منفردة FIFA Sound وRedOne لكأس العرب ٢٠٢٥ · منير ضيف عليها" },
      { label: "Kalam Forsan (feat. Mohamed Mounir)", meta: "منفردة Wegz بمشاركة منير" },
      { label: "Ben El Benen", meta: "غلاف المنفرد · ٣٠٠٠×٣٠٠٠" },
      { label: "Ana Allazy", meta: "غلاف المنفرد · ٣٠٠٠×٣٠٠٠" },
      { label: "Malamehna", meta: "غلاف المنفرد · ٣٠٠٠×٣٠٠٠" },
      { label: "ضيّ (من فيلم سيرة أهل الضيّ)", meta: "كادر من الفيلم · ٧٢٠×٧٢٠ · مفيش إصدار منفرد للأغنية، وعلامات الموزع على الكادر" },
    ],
  },
  {
    title: "بوسترات الأفلام",
    count: "١١ فيلم",
    intro: "كروت الأفلام تصميمية لحد ما بوسترات الأفلام تتحل حقوقها. كل فيلم ليه صفحة عمل على elcinema.",
    rows: [
      { label: "حدوتة مصرية", meta: "١٩٨٢ · work/1010196", href: "https://elcinema.com/work/1010196/" },
      { label: "اليوم السادس", meta: "١٩٨٦ · work/1004617", href: "https://elcinema.com/work/1004617/" },
      { label: "يوم مر ويوم حلو", meta: "١٩٨٨ · work/1000336", href: "https://elcinema.com/work/1000336/" },
      { label: "شباب ع كف عفريت", meta: "١٩٩١ · work/1005864", href: "https://elcinema.com/work/1005864/" },
      { label: "اشتباه", meta: "١٩٩١ · work/1010383", href: "https://elcinema.com/work/1010383/" },
      { label: "حكايات الغريب", meta: "١٩٩٢ · work/1096573", href: "https://elcinema.com/work/1096573/" },
      { label: "ليه يا هرم", meta: "١٩٩٣ · work/1004295", href: "https://elcinema.com/work/1004295/" },
      {
        label: "البحث عن توت عنخ آمون",
        note: "صورة الفيلم من معرض الصور، مفيش بوستر متاح",
        meta: "١٩٩٦ / ١٩٩٧ · work/1311057",
        href: "https://elcinema.com/work/1311057/",
      },
      { label: "المصير", meta: "١٩٩٧ · work/1010120", href: "https://elcinema.com/work/1010120/" },
      { label: "دنيا", meta: "٢٠٠٥ / ٢٠٠٦ · work/1010014", href: "https://elcinema.com/work/1010014/" },
      { label: "مفيش غير كده", meta: "٢٠٠٦ · work/1010848", href: "https://elcinema.com/work/1010848/" },
    ],
  },
  {
    title: "المسرح والتليفزيون",
    count: "٦ كروت",
    intro: "كروت المسرحيات والمسلسلات تصميمية. «مساء الخير يا مصر» كارت تايبوجرافي لأن مفيش صورة للعرض في أي مصدر منشور.",
    rows: [
      { label: "الملك هو الملك", note: "صورة من عرض «الكينج»", meta: "٢٠٠٦ · work/1999268", href: "https://elcinema.com/work/1999268/" },
      { label: "ملك الشحاتين", meta: "١٩٩٦ / ١٩٩٧ · work/1936465", href: "https://elcinema.com/work/1936465/" },
      { label: "مساء الخير يا مصر", note: "مفيش صورة للعرض", meta: "work/2037510", href: "https://elcinema.com/work/2037510/" },
      { label: "علي عليوة", meta: "٢٠١٦ · work/1083907", href: "https://elcinema.com/work/1083907/" },
      { label: "جمهورية زفتى", meta: "١٩٩٧ / ١٩٩٨ / ١٩٩٩ · work/1101726", href: "https://elcinema.com/work/1101726/" },
      { label: "المغني", meta: "٢٠١٦ · work/2041406", href: "https://elcinema.com/work/2041406/" },
    ],
  },
  {
    title: "الأغاني",
    count: "٢٤ أغنية",
    intro: "قائمة «أشهر أغانيه» وصلت من فريق العمل، والترتيب زي ما هو في الملف. كل صف فيه اسم الأغنية والألبوم والسنة زي ما هم في الملف، ومفيش صف ناقص.",
    rows: [
      { label: "قائمة الأغاني وترتيبها", meta: "ملف الأغاني من فريق العمل" },
      { label: "أسماء الألبومات وسنواتها", meta: "الديسكوجرافيا الموقّعة" },
      { label: "السنوات المختلف عليها", meta: "مدى «١٩٩٦ / ١٩٩٧» بدل سنة واحدة" },
      { label: "ملفات الصوت", meta: "مستضافة برة الكود · mounir-media", href: "https://github.com/xdeebx1/mounir-media" },
    ],
  },
  {
    title: "الاقتباسات والخطوط",
    count: "٣ اقتباسات",
    rows: [
      { label: "«علي صوتك بالغنا»", meta: "كلمات الأغنية زي ما هي منشورة" },
      { label: "«لو بطلنا نحلم»", meta: "اليوم إفتح قلبك · ١٩٩٤" },
      { label: "«الفرحة»", meta: "١٩٩٩" },
      { label: "مقابلة اليوم السابع", meta: "٩ أغسطس ٢٠١٦ · youm7.com", href: "https://www.youm7.com/" },
      { label: "الخطوط", meta: "Thmanyah Sans + Thmanyah Serif" },
    ],
  },
  {
    title: "التواريخ والحقائق",
    count: "١٩٥٤ — ٢٠٢٦",
    rows: [
      { label: "تاريخ الرحيل — ٢١ ديسمبر ٢٠٢٦", meta: "bbc.com/arabic", href: "https://www.bbc.com/arabic" },
      {
        label: "سنة الميلاد — ١٩٥٤",
        note: "الخبر الرسمي ذكر ٧٢ سنة، وفيه صياغة جوّه نفس الخبر بتقول ١٩٥١، والموقع ماشي على ١٩٥٤",
        meta: "bbc.com/arabic",
      },
      { label: "الأعمال وتواريخها", meta: "elcinema.com" },
      { label: "السيرة — الحكاية", meta: "ويكيبيديا العربية", href: "https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D8%AF_%D9%85%D9%86%D9%8A%D8%B1" },
    ],
  },
];

export const metadata = {
  title: "المصادر — محمد منير",
  description: "كل صورة وبوستر وأغنية على الموقع، ومصدرها وحقوقها.",
};

export default function SourcesPage() {
  return (
    <>
      <main className="sources" style={{ position: "relative", paddingBottom: "var(--sec)" }}>
        <div className="ghost" aria-hidden>المصادر</div>
        <div className="wrap" style={{ position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
            <Link href="/" className="meta" style={{ color: "var(--nile-3)" }}>
              ← رجوع للرئيسية
            </Link>
            <Link href="/" className="brand" style={{ color: "var(--sun-deep)" }}>
              منير
              <small style={{ color: "var(--ink-3)" }}>الكينج</small>
            </Link>
          </div>

          <div className="headblock">
            <span className="eyebrow">
              <i /><i /><i />
              المصادر
            </span>
            <h2 style={{ textAlign: "right" }}>من فين جت الحكاية</h2>
            <div className="rule" />
            <div style={{ width: "100%", display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
              <span className="meta">كل صورة وبوستر وأغنية، ومصدرها وحقوقها، في صفحة واحدة.</span>
            </div>
          </div>

          <div className="srccards">
            {CARDS.map((c) => (
              <section className="srccard" key={c.title}>
                <div className="head">
                  <h3>{c.title}</h3>
                  <span className="cnt">{c.count}</span>
                </div>
                <div className="body">
                  {c.intro && <p style={{ marginTop: 0 }}>{c.intro}</p>}
                  {c.rows.map((r) => (
                    <div className="srow" key={r.label}>
                      <span className="l">
                        <b>{r.label}</b>
                        {r.note && (
                          <span style={{ display: "block", fontSize: 12, color: "var(--ink-3)" }}>{r.note}</span>
                        )}
                      </span>
                      <span className="r">
                        {r.href ? (
                          <a href={r.href} target="_blank" rel="noreferrer noopener">
                            {r.meta}
                          </a>
                        ) : (
                          r.meta
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="darkbar">
            الموقع كله مادة مراجعة: مفيش صورة على الموقع من غير مصدر مكتوب هنا، واغلب البناء كل صورة بتتحل حقوقها مع
            صاحبها، أو بتتعرض كارتباط للعمل الأصلي، أو بتتبدّل ببطاقة تصميمية. <b>مفيش صورة مولّدة بتتعرض من غير علامة «صورة توضيحية».</b>
          </div>
        </div>
      </main>
      <PlayerDock />
      <SiteFooter />
    </>
  );
}
