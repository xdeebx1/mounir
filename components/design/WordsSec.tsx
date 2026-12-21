export default function WordsSec() {
  return (
<section className="sec words" id="words">
    <div className="wrap">
      <span className="ghost" aria-hidden="true">منير</span>
      <div className="sec__head">
        <span className="eyebrow">كلامه</span>
        <div className="row"><h2 className="h2">جمل عاشت بعده</h2></div>
      </div>
      <div className="quotes">
        <blockquote className="q big">
          <p>ولو في يوم راح تنكسر، لازم تقوم واقف كما النخل باصص للسما.</p>
          <cite>من أغنية <b>«على صوتك بالغنا»</b></cite>
        </blockquote>
        <blockquote className="q">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="q__art" src="/img/covers/افتح_قلبك.webp" alt="غلاف ألبوم إفتح قلبك" loading="lazy" decoding="async" />
          <p>لو بطلنا نحلم نموت.</p>
          <cite>من أغنية <b>«لو بطلنا نحلم»</b> — ألبوم «أفتح قلبك» ١٩٩٤</cite>
        </blockquote>
        <blockquote className="q">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="q__art" src="/img/covers/الفرحة.webp" alt="غلاف ألبوم الفرحة" loading="lazy" decoding="async" />
          <p>الدنيا لو جارحة، لونها لون فرحة.</p>
          <cite>من أغنية <b>«الفرحة»</b> — ١٩٩٩</cite>
        </blockquote>
      </div>
    </div>
  </section>
  );
}
