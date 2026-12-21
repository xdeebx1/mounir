"use client";
import { useEffect, useState } from "react";
import { play, subscribe, type Track } from "@/lib/player";
import { arNo } from "@/lib/catalogue";
import type { AlbumDetail } from "@/lib/albums";

export function TrackRows({ album }: { album: AlbumDetail }) {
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

  const send = (t: AlbumDetail["tracks"][number]) => {
    const track: Track = {
      id: `${album.slug}:${t.no}`,
      title: t.title,
      album: album.title,
      year: album.year,
      cover: album.img,
      src: t.src,
    };
    play(track);
  };

  return (
    <div className="trks">
      {album.tracks.map((t) => {
        const on = current === `${album.slug}:${t.no}` && playing;
        return (
          <div key={t.no} className={`trk${t.hasFile ? "" : " trk--off"}${on ? " trk--on" : ""}`}>
            <span className="trk-no">{arNo(t.no)}</span>
            <span className="trk-main">
              <b>{t.title}</b>
              <small>
                {album.title} · {album.year}
              </small>
            </span>
            <span className="trk-note">{t.note}</span>
            {t.hasFile ? (
              <button
                className={`trk-play${on ? " trk-play--on" : ""}`}
                onClick={() => send(t)}
                aria-label={`${on ? "وقف" : "شغّل"} ${t.title}`}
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
