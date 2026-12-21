import { ROAD, ROAD_META } from "@/lib/content";

const ar = (n: number) => String(n).padStart(2, "0").replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);

export default function Road() {
  return (
    <section id="road" className="section">
      <div className="wrap">
        <div className="headblock">
          <span className="eyebrow">
            <i /><i /><i />
            {ROAD_META.eyebrow}
          </span>
          <h2 style={{ textAlign: "right" }}>{ROAD_META.title}</h2>
          <div className="rule" />
          <div style={{ width: "100%", display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
            <span className="meta road-legend">{ROAD_META.range}</span>
          </div>
        </div>

        <div className="timeline">
          {ROAD.map((r, i) => (
            <div className={`trow ${r.tone === "red" ? "red" : ""}`} key={r.year + r.title}>
              <div className="year">{r.year}</div>
              <div className="body">
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
              <div className="idx">{ar(i + 1)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
