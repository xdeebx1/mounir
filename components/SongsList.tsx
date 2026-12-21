"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { play, subscribe, type Track } from "@/lib/player";

export type SongRow = {
  n: string;
  title: string;
  album: string;
  year: string;
  href: string;
  src?: string;
};

/** The design's song rows, with the play control the list was missing: a row
 *  without a file says so instead of offering a button that does nothing. */
export default function SongsList({ rows }: { rows: SongRow[] }) {
  const [current, setCurrent] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(
    () =>
      subscribe((s) => {
        setCurrent(s.track?.id ?? null);
        setPlaying(s.playing);
      }),
    []
  );

  return (
    <ol className="songs__list">
      {rows.map((s) => {
        const id = `song-${s.n}`;
        const on = current === id && playing;
        const track: Track = { id, title: s.title, album: s.album, year: s.year, src: s.src };
        return (
          <li key={s.n}>
            <Link href={s.href}>
              <span className="n">{s.n}</span>
              <span className="txt">
                <b>{s.title}</b>
                <i>{s.album} <s>{s.year}</s></i>
              </span>
              <span className="go" aria-hidden="true">←</span>
            </Link>
            {s.src ? (
              <button
                type="button"
                className={`songs__play${on ? " songs__play--on" : ""}`}
                onClick={() => play(track)}
                aria-label={`${on ? "وقف" : "شغّل"} ${s.title}`}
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
            ) : (
              <span className="songs__none">مفيش ملف</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
