import { WORDS } from "@/lib/content";

export default function Words() {
  return (
    <section id="words" className="section words dark" data-dark>
      <div className="ghost" aria-hidden>منير</div>
      <div className="wrap" style={{ position: "relative" }}>
        <div className="headblock">
          <span className="eyebrow">
            <i /><i /><i />
            {WORDS.eyebrow}
          </span>
          <h2 style={{ textAlign: "right", color: "#fff" }}>{WORDS.title}</h2>
          <div className="rule" />
        </div>

        <div style={{ marginTop: "clamp(24px,4vw,48px)" }}>
          {WORDS.quotes.map((q) => (
            <figure className="quote" key={q.q} style={{ margin: 0 }}>
              <span className="mark" aria-hidden>”</span>
              <q>{q.q}</q>
              <figcaption className="src">
                {q.src} <b>{q.strong}</b>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
