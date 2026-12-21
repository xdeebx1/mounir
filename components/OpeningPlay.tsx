"use client";
import { useEffect, useState } from "react";
import { getState, play, subscribe, type Track } from "@/lib/player";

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

  // The opening song is the site's own background track: it starts on the
  // first scroll or tap and it never raises the player dock. A browser that
  // refuses the gesture simply leaves it paused; the pill still starts it.
  useEffect(() => {
    if (!track) return;
    const ambient: Track = { ...track, ambient: true };
    let armed = true;
    const start = () => {
      if (!armed) return;
      armed = false;
      // If he has already picked something, the opening song stays out of the
      // way: only one thing plays at a time, and his choice wins.
      if (getState().track) return;
      play(ambient);
    };
    const EVENTS = ["scroll", "wheel", "touchstart", "keydown"] as const;
    EVENTS.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
    // Choosing a song disarms the opening song for good.
    const off = subscribe((s) => {
      if (s.track && !s.track.ambient) {
        armed = false;
        EVENTS.forEach((e) => window.removeEventListener(e, start));
      }
    });
    return () => {
      EVENTS.forEach((e) => window.removeEventListener(e, start));
      off();
    };
  }, [track]);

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
      onClick={() => play({ ...track, ambient: true })}
      aria-pressed={on}
      aria-label={on ? `وقف ${track.title}` : `${label} — ${track.title}`}
    >
      <i aria-hidden="true"><s /><s /><s /><s /></i>
      {on ? "وقف الغنا" : label}
    </button>
  );
}
