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
          <img src="/img/covers/شبابيك.jpg" alt="غلاف ألبوم شبابيك ١٩٨١" />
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
        <a className="design" href="#albums"><span className="badge">غلاف تصميمي</span><b>علموني عنيكي</b><i>١٩٧٧</i></a>
        <a className="design" href="#albums"><span className="badge">غلاف تصميمي</span><b>بنتولد</b><i>١٩٧٨</i></a>
        <a className="real" href="#albums"><img src="/img/covers/اتكلمي.jpg" alt="غلاف ألبوم إتكلمي ١٩٨٣" /><b>إتكلمي</b><i>١٩٨٣</i></a>
        <a className="real" href="#albums"><img src="/img/covers/برئ.jpg" alt="غلاف ألبوم بريء ١٩٨٦" /><b>بريء</b><i>١٩٨٦</i></a>
        <a className="real" href="#albums"><img src="/img/covers/وسط_الدايرة.jpg" alt="غلاف ألبوم وسط الدايرة ١٩٨٧" /><b>وسط الدايرة</b><i>١٩٨٧</i></a>
        <a className="real" href="#albums"><img src="/img/covers/شوكولاتة.jpg" alt="غلاف ألبوم شيكولاتة ١٩٨٩" /><b>شيكولاتة</b><i>١٩٨٩</i></a>
        <a className="design" href="#albums"><span className="badge">غلاف تصميمي</span><b>أسامينا</b><i>١٩٩١ — مجمّع</i></a>
        <a className="real" href="#albums"><img src="/img/covers/الطول.jpg" alt="غلاف ألبوم الطول واللون والحرية ١٩٩٢" /><b>الطول واللون والحرية</b><i>١٩٩٢</i></a>
        <a className="real" href="#albums"><img src="/img/covers/افتح_قلبك.jpg" alt="غلاف ألبوم إفتح قلبك ١٩٩٤" /><b>إفتح قلبك</b><i>١٩٩٤</i></a>
        <a className="design" href="#albums"><span className="badge">غلاف تصميمي</span><b>الفرحة</b><i>١٩٩٩</i></a>
        <a className="real" href="#albums"><img src="/img/covers/عشق_البنات.jpg" alt="غلاف ألبوم في عشق البنات ٢٠٠٠" /><b>في عشق البنات</b><i>٢٠٠٠</i></a>
        <a className="more" href="#albums"><b>والباقي كمان</b><i>الألبومات كلها</i></a>
      </div>
    </div>
  </section>
  );
}
