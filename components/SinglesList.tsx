"use client";
import { useEffect, useState } from "react";
import { play, subscribe } from "@/lib/player";
import type { Single } from "@/lib/singles";

export default function SinglesList({ rows }: { rows: Single[] }) {
  const [current, setCurrent] = useState<string | null>(null);
  useEffect(() => subscribe((s) => setCurrent(s.track?.id ?? null)), []);

  return (
    <div className="trks">
      {rows.map((r) => {
        const id = `single:${r.title}`;
        const on = current === id;
        return (
          <div key={r.title} className={`trk${r.plays ? "" : " trk--off"}${on ? " trk--on" : ""}`}>
            <span className={`trk-cover${r.cover ? "" : " trk-cover--none"}${r.fit ? " trk-cover--fit" : ""}`}>
              {r.cover ? <img src={r.cover} alt="" width={240} height={240} loading="lazy" /> : null}
            </span>
            <span className="trk-main">
              <b>{r.title}</b>
              <small>{r.year}</small>
            </span>
            <span className="trk-note">{r.note}</span>
            {r.plays ? (
              <button
                className={`trk-play${on ? " trk-play--on" : ""}`}
                onClick={() =>
                  play({ id, title: r.title, album: "سنغلات ٢٠٢٥ — ٢٠٢٦", year: r.year, src: r.src })
                }
                aria-label={`${on ? "وقف" : "شغّل"} ${r.title}`}
              >
                {on ? (
                  <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden>
                    <rect x="2" y="1.5" width="2.6" height="9" rx="1" fill="currentColor" />
                    <rect x="7.4" y="1.5" width="2.6" height="9" rx="1" fill="currentColor" />
                  </svg>
                ) : (
                  <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden>
                    <path d="M3.2 1.6 L10.2 6 L3.2 10.4Z" fill="currentColor" />
                  </svg>
                )}
              </button>
            ) : (
              <span className="trk-none">التسجيل غير متاح</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
