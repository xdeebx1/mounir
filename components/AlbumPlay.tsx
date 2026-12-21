"use client";
import { play } from "@/lib/player";
import type { AlbumDetail } from "@/lib/albums";

/** «شغّل الألبوم» — starts at the album's first playable track. */
export default function AlbumPlay({ album }: { album: AlbumDetail }) {
  const first = album.tracks.find((t) => t.hasFile) ?? album.tracks[0];
  const disabled = !first;
  return (
    <button
      className="pill alp-play"
      disabled={disabled}
      onClick={() =>
        first &&
        play({
          id: `${album.slug}:${first.no}`,
          title: first.title,
          album: album.title,
          year: album.year,
          cover: album.img,
          src: first.src,
        })
      }
    >
      <svg width="13" height="13" viewBox="0 0 12 12" aria-hidden>
        <path d="M3.2 1.6 L10.2 6 L3.2 10.4Z" fill="#1b1511" />
      </svg>
      شغّل الألبوم
    </button>
  );
}
