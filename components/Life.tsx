import { LIFE } from "@/lib/content";

export default function Life() {
  return (
    <section className="section" id="life">
      <div className="wrap">
        <div className="headblock" style={{ alignItems: "flex-start" }}>
          <span className="eyebrow" style={{ alignSelf: "flex-start" }}>
            <i /><i /><i />
            {LIFE.eyebrow}
          </span>
          <p className="life-para">{LIFE.para[0]}</p>
        </div>

        <div className="life-grid">
          <div className="figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/nubia-village.png" alt="بيت نوبي على ضفة النيل في أسوان" />
            <span className="tag">{LIFE.figureTag}</span>
          </div>

          <div>
            <h3 style={{ fontFamily: '"Thmanyah Serif Display",serif' }}>{LIFE.figureTitle}</h3>
            <p className="lede" style={{ fontSize: 15, marginTop: 14 }}>{LIFE.figureText}</p>
            <div className="facts" style={{ marginTop: 28 }}>
              {LIFE.facts.map((f) => (
                <div className="factrow" key={f.k}>
                  <span>{f.k}</span>
                  <span style={{ color: "var(--ink)", fontWeight: 500 }}>{f.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
