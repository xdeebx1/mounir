export default function StageSec() {
  return (
<section className="sec stage" id="stage">
    <div className="wrap">
      <span className="ghost" aria-hidden="true">الكينج</span>
      <div className="sec__head">
        <span className="eyebrow">السينما والمسرح والتليفزيون</span>
        <div className="row">
          <h2 className="h2">مش بس صوت</h2>
          <span className="count" style={{color:"rgb(232 211 173 / .66)"}}>١١ فيلم، ٣ مسرحيات، ٣ مسلسلات</span>
        </div>
        <div className="rule" style={{background:"rgb(232 211 173 / .22)"}}></div>
      </div>

      <div className="stage__block">
        <h3>السينما <em>١١ فيلم</em></h3>
        <ul className="films">
        <li><figure><img src="/img/stage/حدوتة-مصرية.jpg" alt="بوستر حدوتة مصرية" /></figure><div className="cap"><b>حدوتة مصرية</b><i>١٩٨٢</i></div></li>
        <li><figure><img src="/img/stage/اليوم-السادس.jpg" alt="بوستر اليوم السادس" /></figure><div className="cap"><b>اليوم السادس</b><i>١٩٨٦</i></div></li>
        <li><figure><img src="/img/stage/يوم-مر-ويوم-حلو.jpg" alt="بوستر يوم مر ويوم حلو" /></figure><div className="cap"><b>يوم مر ويوم حلو</b><i>١٩٨٨</i></div></li>
        <li><figure><img src="/img/stage/شباب-ع-كف-عفريت.jpg" alt="بوستر شباب ع كف عفريت" /></figure><div className="cap"><b>شباب ع كف عفريت</b><i>١٩٩٠</i></div></li>
        <li><figure><img src="/img/stage/اشتباه.jpg" alt="بوستر اشتباه" /></figure><div className="cap"><b>اشتباه</b><i>١٩٩١</i></div></li>
        <li><figure><img src="/img/stage/حكايات-الغريب.jpg" alt="بوستر حكايات الغريب" /></figure><div className="cap"><b>حكايات الغريب</b><i>١٩٩٢</i></div></li>
        <li><figure><img src="/img/stage/ليه-يا-هرم.jpg" alt="بوستر ليه يا هرم" /></figure><div className="cap"><b>ليه يا هرم</b><i>١٩٩٣</i></div></li>
        <li><figure><img src="/img/stage/البحث-عن-توت-عنخ-آمون.jpg" alt="بوستر البحث عن توت عنخ آمون" /></figure><div className="cap"><b>البحث عن توت عنخ آمون</b><i>١٩٩٥ / ١٩٩٧</i></div></li>
        <li><figure><img src="/img/stage/المصير.jpg" alt="بوستر المصير" /></figure><div className="cap"><b>المصير</b><i>١٩٩٧</i></div></li>
        <li><figure><img src="/img/stage/دنيا.jpg" alt="بوستر دنيا" /></figure><div className="cap"><b>دنيا</b><i>٢٠٠٥ / ٢٠٠٦</i></div></li>
        <li><figure><img src="/img/stage/مفيش-غير-كده.jpg" alt="بوستر مفيش غير كده" /></figure><div className="cap"><b>مفيش غير كده</b><i>٢٠٠٦</i></div></li>
        </ul>
      </div>

      <div className="stage__cols stage__cols--two">
        <div className="stage__block">
          <h3>المسرح <em>٣ مسرحيات</em></h3>
          <ul className="works">
        <li><figure><img src="/img/stage/الملك-هو-الملك.jpg" alt="صورة من الملك هو الملك" /></figure><div className="cap"><b>الملك هو الملك</b><i>صورة من عرض ٢٠٠٦</i></div></li>
        <li><figure><img src="/img/stage/ملك-الشحاتين.jpg" alt="صورة من ملك الشحاتين" /></figure><div className="cap"><b>ملك الشحاتين</b></div></li>
        <li className="noshot"><figure><span className="t">مساء الخير يا مصر</span><span className="n">مفيش صورة متاحة للعرض</span></figure><div className="cap"><b>مساء الخير يا مصر</b><i>١٩٩٥ / ١٩٩٦</i></div></li>
          </ul>
          <p className="stage__foot">ومن عرض «الملك هو الملك» ٢٠٠٦ جاله لقب «الكينج».</p>
        </div>
        <div className="stage__block">
          <h3>التليفزيون <em>٣ مسلسلات</em></h3>
          <ul className="works">
        <li><figure><img src="/img/stage/علي-عليوة.jpg" alt="صورة من علي عليوة" /></figure><div className="cap"><b>علي عليوة</b></div></li>
        <li><figure><img src="/img/stage/جمهورية-زفتى.jpg" alt="صورة من جمهورية زفتى" /></figure><div className="cap"><b>جمهورية زفتى</b><i>١٩٩٧ / ١٩٩٨ / ١٩٩٩</i></div></li>
        <li><figure><img src="/img/stage/المغني.jpg" alt="صورة من المغني" /></figure><div className="cap"><b>المغني</b><i>٢٠١٦</i></div></li>
          </ul>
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
