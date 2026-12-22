"use client";
import { useEffect, useState } from "react";
import { getState, play, subscribe, toggle, type Track } from "@/lib/player";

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
  // first scroll and it never raises the player dock.
  //
  // A phone's scroll begins with a touch, and a touch is a gesture the browser
  // accepts, so there the song is already playing by the time the page moves.
  // A desktop wheel grants no such permission: the browser refuses the scroll
  // attempt and the song starts on the first real gesture instead — a tap, a
  // key. Either way nothing has to be aimed at the pill; it only has to exist.
  useEffect(() => {
    if (!track) return;
    const ambient: Track = { ...track, ambient: true };
    let armed = true;
    const stopListening = () => {
      armed = false;
      SCROLL.forEach((e) => window.removeEventListener(e, start));
      GESTURE.forEach((e) => window.removeEventListener(e, gesture));
    };
    const start = () => {
      if (!armed) return;
      // If he has already picked something, the opening song stays out of the
      // way: only one thing plays at a time, and his choice wins.
      if (getState().track) return stopListening();
      play(ambient);
    };
    const gesture = () => {
      if (!armed) return;
      const s = getState();
      if (s.track && !s.track.ambient) return stopListening();
      if (s.track) {
        // the scroll was refused: this gesture is the permission it wanted
        toggle();
        return stopListening();
      }
      play(ambient);
      stopListening();
    };
    const SCROLL = ["scroll", "wheel"] as const;
    const GESTURE = ["pointerdown", "touchstart", "keydown"] as const;
    SCROLL.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
    GESTURE.forEach((e) => window.addEventListener(e, gesture, { passive: true, once: true }));
    // He may have scrolled before this script was alive. Try at once: a browser
    // that allows it starts the song here, and one that refuses falls through
    // to the first gesture above instead of waiting for a second scroll.
    if (window.scrollY > 0) start();
    // Choosing a song disarms the opening song for good.
    const off = subscribe((s) => {
      if (s.track && !s.track.ambient) stopListening();
    });
    return () => {
      armed = false;
      SCROLL.forEach((e) => window.removeEventListener(e, start));
      GESTURE.forEach((e) => window.removeEventListener(e, gesture));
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
