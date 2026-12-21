"use client";
import { useEffect, useState } from "react";
import { play, subscribe, type Track } from "@/lib/player";

/**
 * «شغّل الغنا» — the hero's one action.
 *
 * The file URL arrives from the server already absolute, so the click does
 * nothing but set the source and play, inside the gesture. That is what makes
 * it work on iOS, where a play() after an await is refused outright. The button
 * also carries its own state, so a tap is visibly answered even before the
 * first second of audio arrives.
 */
export default function OpeningPlay({ label, track }: { label: string; track: Track | null }) {
  const [on, setOn] = useState(false);

  useEffect(
    () =>
      subscribe((s) => {
        setOn(Boolean(track && s.track?.id === track.id && s.playing && !s.failed));
      }),
    [track]
  );

  if (!track) {
    return (
      <span className="pill pill--off" aria-disabled="true">
        <i aria-hidden="true"><s /><s /><s /><s /></i>
        مفيش ملف صوتي
      </span>
    );
  }

  return (
    <button
      type="button"
      className={`pill${on ? " pill--on" : ""}`}
      onClick={() => play(track)}
      aria-pressed={on}
      aria-label={on ? `وقف ${track.title}` : `${label} — ${track.title}`}
    >
      <i aria-hidden="true"><s /><s /><s /><s /></i>
      {on ? "وقف الغنا" : label}
    </button>
  );
}
