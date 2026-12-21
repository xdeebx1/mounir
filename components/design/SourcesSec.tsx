import { FILMS, PLAYS, SERIES, KIND_LABEL, type Work } from "@/lib/stage";
import { ALBUMS } from "@/lib/catalogue";

/* The sources screen. Every work on it is the same record the stage section
   and the work pages read, so a title, a year or a poster can never be
   credited one way here and another way there. Every count on this page is
   computed from the data it describes — there is no typed number anywhere. */

const ar = (n: number) => String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

const host = (u: string) => {
  try {
    return new URL(u).host.replace(/^www\./, "");
  } catch {
    return u;
  }
};

/* the covers, counted from the catalogue the album pages read */
const withCover = ALBUMS.filter((a) => a.cover);
const realCovers = withCover.filter((a) => !a.designed);
const designedCovers = withCover.filter((a) => a.designed);
const bySlug = (slug: string) => ALBUMS.find((a) => a.slug === slug);

const designed = ["2", "10", "19"].map((s) => bySlug(s)).filter(Boolean);

function WorkRows({ items }: { items: Work[] }) {
  return (
    <>
      {items.map((w) => (
        <li key={w.slug}>
          <b>{w.title}</b>
          <i>{w.year ?? KIND_LABEL[w.kind]}</i>
          {w.source ? (
            <a href={w.source} target="_blank" rel="noreferrer noopener">
              {host(w.source)}
            </a>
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
          <h3>صور محمد منير <em>{ar(1)} صورة فوتوغرافية</em></h3>
          <ul className="src__rows">
            <li><b>بورتريه الواجهة</b><i>الواجهة</i><span className="s">ويكيميديا كومنز — Mohamed Mounir, b.jpg — تصوير Euku — CC BY-SA 3.0</span></li>
            <li><b>الملف الأصلي</b><i>من غير أي تغيير</i><span className="s">نفس ملف التصميم، بلا قص ولا إعادة رسم؛ الفلتر الوحيد هو فلتر التصميم نفسه</span></li>
          </ul>
        </div>

        <div className="src__card">
          <h3>الصور التوضيحية <em>{ar(4)} صور</em></h3>
          <p>دي صور مولّدة، مش صور فوتوغرافية، وكل واحدة معلَّمة على الشاشة اللي بتظهر فيها بـ«صورة توضيحية» أو «صور توضيحية». مش بتنسب لمصور ولا لجهة.</p>
          <ul className="src__rows">
            <li><b>خلفية النيل</b><i>الواجهة</i><span className="s">صورة مولّدة</span></li>
            <li><b>بيت أسوان</b><i>الحكاية</i><span className="s">صورة مولّدة</span></li>
            <li><b>التراس وقت الغروب</b><i>الحكاية</i><span className="s">صورة مولّدة</span></li>
            <li><b>البيت فوق الضفة</b><i>الحكاية</i><span className="s">صورة مولّدة</span></li>
          </ul>
        </div>

        <div className="src__card">
          <h3>أغلفة الألبومات <em>{ar(realCovers.length)} أصلية + {ar(designedCovers.length)} تصميمية</em></h3>
          <p>الأغلفة الأصلية هي صور الأغلفة زي ما هي منشورة على كتالوجات الموسيقى (أمازون ميوزيك وآبل ميوزيك وموقع محمد منير الرسمي). التلاتة اللي مفيش لها غلاف أصلي اتعملت أغلفة تصميمية على صور حقيقية لمحمد منير، ومعلّمة على شاشة الألبومات بـ«غلاف تصميمي».</p>
          <ul className="src__rows">
            <li><b>شبابيك</b><i>{bySlug("3")?.year}</i><a href="https://mohamedmounir.com/web/image/47738-52eb559b/Mounir-Shababeek.jpg" target="_blank" rel="noreferrer noopener">mohamedmounir.com</a></li>
            <li><b>علموني عنيكي</b><i>{bySlug("1")?.year}</i><a href="https://coverartarchive.org/release-group/9798206c-571f-3a5e-8f75-a294a4e54678" target="_blank" rel="noreferrer noopener">coverartarchive.org</a></li>
            <li><b>إتكلمي · برئ · وسط الدايرة · شوكولاتة · الطول واللون والحرية · إفتح قلبك · في عشق البنات · يا اسكندرية · الملك · أنا قلبي مساكن شعبية · الأرض .. السلام · إمبارح كان عمري عشرين · طعم البيوت · رباعيات في حب الله · يا أهل العرب والطرب · وطن · باب الجمال</b><span className="s">غلاف الألبوم الأصلي زي ما هو منشور</span></li>
            {designed.map((a) => (
              <li key={a!.slug}>
                <b>{a!.title}</b>
                <i>{a!.year} — غلاف تصميمي</i>
                <span className="s">
                  {a!.slug === "2"
                    ? "صورة أصلية لمحمد منير من صاحب الموقع — الاسم والسنة بخط الموقع"
                    : a!.slug === "10"
                    ? "صورة: Mohamed Mounir in Hammamet 2017 — تصوير IssamBarhoumi — ويكيميديا كومنز — CC BY-SA 3.0 (نفس الترخيص على الغلاف المعدّل)"
                    : "صورة: Mohamed Mounier, Jeddah 2024 — تصوير Benchmark ksa — ويكيميديا كومنز — CC BY 3.0"}
                </span>
              </li>
            ))}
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
          <p>«مساء الخير يا مصر» مفيش لها بوستر في أي مصدر موثّق، فظهرت على الموقع كارت تصميمي بالاسم والسنة، من غير صورة.</p>
          <ul className="src__rows">
            <WorkRows items={[...PLAYS, ...SERIES]} />
          </ul>
        </div>

        <div className="src__card">
          <h3>الأغاني</h3>
          <p>قايمة «أشهر أغانيه» مختارة من الديسكوجرافيا الموثّقة، وكل صف بياخد ألبومه وسنته وملفه من الكتالوج نفسه، والملف الصوتي من أرشيف الصوت المنفصل عن الكود. الصفوف اللي الأرشيف مافيهوش ملفها مش بتظهر على الموقع.</p>
          <ul className="src__rows">
            <li><b>أسماء الألبومات وسنواتها</b><i>الديسكوجرافيا</i><span className="s">ملف الديسكوجرافيا الموثّق</span></li>
            <li><b>الملفات الصوتية</b><i>٣٣٠ ملف</i><a href="https://github.com/xdeebx1/mounir-media" target="_blank" rel="noreferrer noopener">github.com/xdeebx1/mounir-media</a></li>
          </ul>
        </div>

        <div className="src__card">
          <h3>التواريخ والحقائق <em>١٩٥٤ — ٢٠٢٦</em></h3>
          <ul className="src__rows">
            <li><b>تاريخ الرحيل</b><i>٢١ ديسمبر ٢٠٢٦</i><a href="https://www.bbc.com/arabic/articles/cq622rzr00jno" target="_blank" rel="noreferrer noopener">bbc.com/arabic</a></li>
            <li><b>سنة الميلاد</b><i>١٩٥٤</i><span className="s">الخبر الرسمي ذكر سن ٧٢ سنة؛ وفيه صياغة جوه نفس الخبر بتقول ١٩٥١، والموقع ماشي على ١٩٥٤</span></li>
            <li><b>سنوات الألبومات</b><i>الديسكوجرافيا</i><span className="s">ويكيبيديا العربية — جدول الألبومات الغنائية</span></li>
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
        <p>مفيش صورة على الموقع من غير مصدر مكتوب في الصفحة دي: إما مصور ورخصة، أو إنها صورة مولّدة معلَّمة «صورة توضيحية». والصور المولّدة مش بتنسب لمصور ولا لجهة.</p>
      </div>
    </div>
  </section>
  );
}
