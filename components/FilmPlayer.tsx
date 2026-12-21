"use client";
import { useRef, useState, type CSSProperties } from "react";
import type { Film } from "@/lib/film";

/* The design's player, with its own controls so the progress can be the site's
   gold. Nothing here starts on its own: the poster waits, the sound starts on
   the click, and the frame never grows past its own 848 pixels. */

const AR = "٠١٢٣٤٥٦٧٨٩";
const ar = (n: number) => String(n).replace(/[0-9]/g, (d) => AR[Number(d)]);
const clock = (s: number) => {
  const v = Number.isFinite(s) && s > 0 ? s : 0;
  return `${ar(Math.floor(v / 60))}:${ar(Math.floor(v % 60)).padStart(2, "٠")}`;
};

export default function FilmPlayer({ film }: { film: Film }) {
  const box = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const [len, setLen] = useState(0);

  const total = len || film.seconds;
  const pct = total ? Math.min(100, (time / total) * 100) : 0;

  const toggle = () => {
    const v = box.current;
    if (!v) return;
    if (v.paused) void v.play().catch(() => {});
    else v.pause();
  };

  const seek = (x: number) => {
    setTime(x);
    if (box.current && Number.isFinite(x)) box.current.currentTime = x;
  };

  return (
    <figure className="film__player">
      <div className="film__stage">
        <video
          ref={box}
          className="film__v"
          src={film.src}
          poster={film.poster}
          preload="metadata"
          playsInline
          aria-label={film.title}
          onClick={toggle}
          onPlay={() => {
            setPlaying(true);
            setStarted(true);
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setLen(e.currentTarget.duration)}
        />
        {started ? null : (
          <button type="button" className="film__play" onClick={toggle} aria-label={`شغّل ${film.title}`}>
            <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true">
              <path d="M1.4 1.2 16.6 10 1.4 18.8Z" fill="currentColor" />
            </svg>
          </button>
        )}
      </div>

      <div className="film__foot">
        <span>{film.meta.split(" · ")[0]}</span>
        <span>دوس على الصورة وتشغّل بالصوت</span>
      </div>

      <div className="film__bar">
        <button
          type="button"
          className="film__tog"
          onClick={toggle}
          aria-label={playing ? `اقفل ${film.title}` : `شغّل ${film.title}`}
        >
          {playing ? (
            <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true">
              <path d="M1 0h2.6v12H1zM6.4 0H9v12H6.4z" fill="currentColor" />
            </svg>
          ) : (
            <svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true">
              <path d="M0.6 0.6 10.4 6 0.6 11.4Z" fill="currentColor" />
            </svg>
          )}
        </button>

        <input
          className="film__range"
          type="range"
          min={0}
          max={Math.max(1, Math.round(total * 10) / 10)}
          step={0.1}
          value={time}
          onChange={(e) => seek(Number(e.target.value))}
          style={{ "--p": `${pct}%` } as CSSProperties}
          aria-label={`مقدار ${film.title}`}
        />

        <span className="film__time" dir="ltr">
          {clock(total)} / {clock(time)}
        </span>
        <span className="film__sound">الصوت مع الفيديو</span>
      </div>
    </figure>
  );
}
