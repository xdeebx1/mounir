import { STAGE } from "@/lib/content";

export default function Stage() {
  return (
    <section id="stage" className="section stage dark" data-dark>
      <div className="ghost" aria-hidden>الكينج</div>
      <div className="wrap" style={{ position: "relative" }}>
        <div className="headblock">
          <span className="eyebrow">
            <i /><i /><i />
            {STAGE.eyebrow}
          </span>
          <h2 style={{ textAlign: "right", color: "var(--sand-2)" }}>{STAGE.title}</h2>
          <div className="rule" />
          <div style={{ width: "100%", display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
            <span className="meta">{STAGE.count}</span>
          </div>
        </div>

        <div className="subhead">
          <h3>السينما</h3>
          <span className="count">١١ فيلم</span>
        </div>

        <div className="films">
          {STAGE.films.map((f) => (
            <div className="poster" key={f.title}>
              <div className={`ph ${f.img ? "" : "typo"}`}>
                {f.img ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={f.img} alt={`بوستر فيلم ${f.title}`} />
                ) : (
                  <>
                    <span className="t">{f.title}</span>
                    <span className="s">بوستر تصميمي</span>
                  </>
                )}
              </div>
              <div className="cap">
                <span>{f.title}</span>
                <em>{f.year}</em>
              </div>
            </div>
          ))}
        </div>

        <div className="twocol">
          <div>
            <div className="subhead" style={{ marginTop: 0 }}>
              <h3>المسرح</h3>
              <span className="count">٣ مسرحيات</span>
            </div>
            <div className="cards3">
              {STAGE.plays.map((p) => (
                <div className="card43" key={p.title}>
                  <div className={`ph ${p.img ? "" : "typo"}`}>
                    {p.img ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={p.img} alt={p.title} />
                    ) : (
                      <>
                        <span className="t">{p.title}</span>
                        <span className="s">{p.note}</span>
                      </>
                    )}
                  </div>
                  <div className="cap">
                    <span>{p.title}</span>
                    <em>{p.year}</em>
                  </div>
                </div>
              ))}
            </div>
            <p className="note">{STAGE.notes.plays}</p>
          </div>

          <div>
            <div className="subhead" style={{ marginTop: 0 }}>
              <h3>التليفزيون</h3>
              <span className="count">٣ مسلسلات</span>
            </div>
            <div className="cards3">
              {STAGE.series.map((s) => (
                <div className="card43" key={s.title}>
                  <div className={`ph ${s.img ? "" : "typo"}`}>
                    {s.img ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={s.img} alt={s.title} />
                    ) : (
                      <>
                        <span className="t">{s.title}</span>
                        <span className="s">بوستر تصميمي</span>
                      </>
                    )}
                  </div>
                  <div className="cap">
                    <span>{s.title}</span>
                    <em>{s.year}</em>
                  </div>
                </div>
              ))}
            </div>
            <p className="note">{STAGE.notes.series}</p>
          </div>
        </div>

        <div className="notebar">
          <b>{STAGE.credit.lead}</b> {STAGE.credit.text}
        </div>
      </div>
    </section>
  );
}
