"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { play, subscribe, type Track } from "@/lib/player";

export type SongRow = {
  n: string;
  title: string;
  album: string;
  year: string;
  href: string;
  /** every row the section shows has a file; a row without one is not rendered */
  src: string;
};

type Hit = { i: string; t: string; a: string; y: string; s: string; u: string };

const norm = (s: string) =>
  s
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .toLowerCase();

/**
 * «أشهر أغانيه» with the search he asked for. The curated rows are the
 * server's, the search reads the whole library from /songs.json on first
 * focus, so the page stays light and the box still finds all 308 songs.
 */
export default function SongSearch({ rows }: { rows: SongRow[] }) {
  const [q, setQ] = useState("");
  const [index, setIndex] = useState<Hit[] | null>(null);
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

  const load = () => {
    if (index) return;
    fetch("/songs.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setIndex(d.rows as Hit[]))
      .catch(() => setIndex([]));
  };

  const results = useMemo(() => {
    const needle = norm(q.trim());
    if (!needle || !index) return null;
    return index
      .filter((h) => h.u && (norm(h.t).includes(needle) || norm(h.a).includes(needle)))
      .slice(0, 60);
  }, [q, index]);

  const row = (n: string, key: string, title: string, album: string, year: string, href: string, src: string) => {
    const id = `song-${key}`;
    const on = current === id && playing;
    const track: Track = { id, title, album, year, src };
    return (
      <li key={key}>
        <Link href={href}>
          <span className="n">{n}</span>
          <span className="txt">
            <b>{title}</b>
            <i>{album} <s>{year}</s></i>
          </span>
          <span className="go" aria-hidden="true">←</span>
        </Link>
        <button
          type="button"
          className={`songs__play${on ? " songs__play--on" : ""}`}
          onClick={() => play(track)}
          aria-label={`${on ? "وقف" : "شغّل"} ${title}`}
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
  };

  return (
    <div className="songlib">
      <div className="songlib__bar">
        <label className="songlib__field">
          <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden>
            <circle cx="7" cy="7" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M10.6 10.6 L14 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={q}
            onFocus={load}
            onChange={(e) => {
              load();
              setQ(e.target.value);
            }}
            placeholder="دوّر على أغنية أو ألبوم"
            aria-label="دوّر على أغنية أو ألبوم"
          />
          {q ? (
            <button type="button" className="songlib__clear" onClick={() => setQ("")} aria-label="امسح البحث">
              ×
            </button>
          ) : null}
        </label>
        <span className="songlib__count">
          {results ? `${results.length} نتيجة` : `${rows.length} أغنية مختارة`}
        </span>
      </div>

      {results ? (
        <ol className="songs__list songs__list--search">
          {results.map((h, i) => row(String(i + 1).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]), h.i, h.t, h.a, h.y, `/album/${h.s}`, h.u))}
        </ol>
      ) : (
        <ol className="songs__list">
          {rows.map((s) => row(s.n, s.n, s.title, s.album, s.year, s.href, s.src as string))}
        </ol>
      )}
    </div>
  );
}
