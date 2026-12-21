import { FILMS, PLAYS, SERIES, KIND_LABEL, type Work } from "@/lib/stage";

/* The sources screen. Every work on it is the same record the stage section
   and the work pages read, so a title, a year or a poster can never be
   credited one way here and another way there. */

const ar = (n: number) => String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

function WorkRows({ items }: { items: Work[] }) {
  return (
    <>
      {items.map((w) => (
        <li key={w.slug}>
          <b>{w.title}</b>
          <i>{w.year ?? KIND_LABEL[w.kind]}</i>
          {w.source ? (
            <a href={w.source}>{w.source.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a>
          ) : (
            <span className="s">البوستر من ملفات التصميم</span>
          )}
        </li>
      ))}
    </>
  );
}

export default function SourcesSec() {
  return (
<section className="sec src" id="src">
    <div className="wrap">
      <span className="ghost" aria-hidden="true">مصادر</span>
      <div className="sec__head">
        <span className="eyebrow">المصادر والحقوق</span>
        <div className="row"><h2 className="h2">من فين جت كل حاجة</h2></div>
        <div className="rule"></div>
        <p className="lede">الصفحة دي فيها مصدر كل صورة وكل بوستر وكل غلاف وكل أغنية على الموقع، وحقوق كل واحدة.</p>
      </div>

      <div className="src__grid">

        <div className="src__card">
          <h3>صور محمد منير <em>٣ صور</em></h3>
          <ul className="src__rows">
            <li><b>بورتريه الواجهة</b><i>مقصوص على الخلفية</i><span className="s">ويكيميديا كومنز — ملف Mohamed Mounir, b.jpg — تصوير Euku — CC BY-SA 3.0</span></li>
            <li><b>خلفية النيل</b><i>الواجهة</i><span className="s">صورة مولّدة، معلّمة «صورة توضيحية»</span></li>
            <li><b>صور الحكاية — التراس والفيلا</b><i>الحكاية</i><span className="s">صور توضيحية مولّدة، معلَّمة «صور توضيحية»</span></li>
          </ul>
        </div>

        <div className="src__card">
          <h3>أغلفة الألبومات <em>٩ أصلية + ٣ تصميمية على صور</em></h3>
          <p>الأغلفة الحقيقية هي صور الأغلفة الأصلية زي ما هي منشورة على كتالوجات الموسيقى (أمازون ميوزيك وآبل ميوزيك). التلاتة اللي مفيش لها غلاف أصلي اتعملت أغلفة تصميمية على صور حقيقية لمحمد منير، ومعلّمة على شاشة الألبومات بـ«غلاف تصميمي».</p>
          <ul className="src__rows">
            <li><b>شبابيك</b><i>١٩٨١</i><a href="https://mohamedmounir.com/web/image/47738-52eb559b/Mounir-Shababeek.jpg">mohamedmounir.com</a></li>
            <li><b>علموني عنيكي</b><i>١٩٧٧</i><a href="https://coverartarchive.org/release-group/9798206c-571f-3a5e-8f75-a294a4e54678">coverartarchive.org</a></li>
            <li><b>إتكلمي ١٩٨٣ · بريء ١٩٨٦ · وسط الدايرة ١٩٨٧ · شيكولاتة ١٩٨٩ · الطول واللون والحرية ١٩٩٢ · إفتح قلبك ١٩٩٤ · في عشق البنات ٢٠٠٠</b><span className="s">غلاف الألبوم الأصلي</span></li>
            <li><b>بنتولد ١٩٧٨</b><i>غلاف تصميمي</i><span className="s">صورة أصلية لمحمد منير (من صاحب الموقع) — الاسم والسنة بخط الموقع</span></li>
            <li><b>أسامينا ١٩٩١</b><i>غلاف تصميمي</i><span className="s">صورة: Mohamed Mounir in Hammamet 2017 — تصوير IssamBarhoumi — ويكيميديا كومنز — CC BY-SA 3.0 (نفس الترخيص على الغلاف المعدّل)</span></li>
            <li><b>الفرحة ١٩٩٩</b><i>غلاف تصميمي</i><span className="s">صورة: Mohamed Mounier, Jeddah 2024 — تصوير Benchmark ksa — ويكيميديا كومنز — CC BY 3.0</span></li>
          </ul>
        </div>

        <div className="src__card src__card--wide">
          <h3>بوسترات الأفلام <em>{ar(FILMS.length)} فيلم</em></h3>
          <p>البوسترات من صفحة العمل على elcinema.com، والحقوق لأصحابها. الرقم اللي جنب كل عمل هو رقم صفحة العمل.</p>
          <ul className="src__rows src__rows--two">
            <WorkRows items={FILMS} />
          </ul>
        </div>

        <div className="src__card">
          <h3>المسرح والتلفزيون <em>{ar(PLAYS.length + SERIES.length)} عمل</em></h3>
          <ul className="src__rows">
            <WorkRows items={[...PLAYS, ...SERIES]} />
          </ul>
        </div>

        <div className="src__card">
          <h3>الأغاني <em>٢٤ أغنية</em></h3>
          <p>قايمة «أشهر أغانيه» مختارة من الديسكوجرافيا الموثّقة، وكل صف بياخد ألبومه وسنته من الكتالوج نفسه، والملف الصوتي من أرشيف الصوت المنفصل عن الكود.</p>
          <ul className="src__rows">
            <li><b>أسماء الألبومات وسنواتها</b><i>الديسكوجرافيا</i><span className="s">ملف الديسكوجرافيا الموثّق</span></li>
            <li><b>الملفات الصوتية</b><i>٣٣٠ ملف</i><a href="https://github.com/xdeebx1/mounir-media">github.com/xdeebx1/mounir-media</a></li>
          </ul>
        </div>

        <div className="src__card">
          <h3>التواريخ والحقائق <em>١٩٥٤ — ٢٠٢٦</em></h3>
          <ul className="src__rows">
            <li><b>تاريخ الرحيل</b><i>٢١ ديسمبر ٢٠٢٦</i><a href="https://www.bbc.com/arabic/articles/cq622rzr00jno">bbc.com/arabic</a></li>
            <li><b>سنة الميلاد</b><i>١٩٥٤</i><span className="s">الخبر الرسمي ذكر سن ٧٢ سنة؛ وفيه صياغة جوه نفس الخبر بتقول ١٩٥١، والموقع ماشي على ١٩٥٤</span></li>
            <li><b>الأعمال وتواريخها</b><i>أفلام ومسرح وتلفزيون</i><span className="s">صفحات الأعمال على elcinema.com</span></li>
            <li><b>السيرة</b><i>الحكاية</i><span className="s">ويكيبيديا العربية</span></li>
          </ul>
        </div>

        <div className="src__card">
          <h3>الاقتباسات والخطوط <em>٣ اقتباسات</em></h3>
          <ul className="src__rows">
            <li><b>«على صوتك بالغنا» · «لو بطلنا نحلم» · «الفرحة»</b><i>كلامه</i><span className="s">كلمات الأغاني زي ما هي منشورة</span></li>
            <li><b>الخطوط</b><i>الموقع كله</i><span className="s">Thmanyah Sans و Thmanyah Serif</span></li>
          </ul>
        </div>

      </div>

      <div className="src__note">
        <b>كل صورة لها مصدر مكتوب هنا</b>
        <p>مفيش صورة على الموقع من غير مصدر مكتوب في الصفحة دي. والصور المولّدة معلَّمة على الشاشة اللي بتظهر فيها بـ«صورة توضيحية»، ومش بتنسب لمصور ولا لجهة.</p>
      </div>
    </div>
  </section>
  );
}
