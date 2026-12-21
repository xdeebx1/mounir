"use client";
import { useEffect, useState } from "react";
import { play, subscribe, type Track } from "@/lib/player";

export type ThemeRow = { key: string; title: string; work: string; year: string; note?: string; src: string };

/* One row per theme the archive holds audio for. Same row anatomy as the song
   list, so the two read as one area. */
export default function Themes({ rows }: { rows: ThemeRow[] }) {
  const [current, setCurrent] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => subscribe((s) => { setCurrent(s.track?.id ?? null); setPlaying(s.playing); }), []);

  if (!rows.length) return null;

  return (
    <div className="themes">
      <div className="themes__head">
        <h3 className="themes__title">تترات</h3>
        <span className="themes__count">{rows.length} تتر في الأرشيف</span>
      </div>
      <ol className="songs__list themes__list">
        {rows.map((r, i) => {
          const id = `theme-${r.key}`;
          const on = current === id && playing;
          const track: Track = { id, title: r.title, album: r.work, year: r.year, src: r.src };
          return (
            <li key={r.key}>
              <span className="n">{String(i + 1).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)])}</span>
              <span className="txt">
                <b>{r.title}</b>
                <i>{r.work} <s>{r.year}</s>{r.note ? <em className="themes__note">{r.note}</em> : null}</i>
              </span>
              <button
                type="button"
                className={`songs__play${on ? " songs__play--on" : ""}`}
                onClick={() => play(track)}
                aria-label={`${on ? "وقف" : "شغّل"} ${r.title}`}
              >
                {on ? (
                  <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden>
                    <rect x="2" y="1.5" width="2.6" height="9" rx="1" fill="currentColor" />
                    <rect x="7.4" y="1.5" width="2.6" height="9" rx="1" fill="currentColor" />
                  </svg>
                ) : (
                  <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden>
                    <path d="M3.2 1.6 L10.2 6 L3.2 10.4Z" fill="currentColor" />
                  </svg>
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
