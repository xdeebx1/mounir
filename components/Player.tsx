"use client";
import { useEffect, useRef, useState } from "react";
import { attach, getState, play, subscribe, toggle, type Track } from "@/lib/player";
import { findSong, songUrl, type AudioManifest } from "@/lib/audio";
import { AUDIO_MANIFEST_URL, OPENING_SONG, OPENING_SONG_ID } from "@/lib/config";

/**
 * «الأسطوانة» — the record, not a bar.
 * Anatomy: navy disc with 1px sand grooves, inner hairline ring, the sleeve as a
 * circular label at 52%, title in Serif 900 with «الألبوم · السنة», one gold
 * circular action. The arc 6px outside the disc is the only progress readout.
 * Three states: playing (vp--on), idle (vp--idle), no audio file (vp--off).
 */
export default function Player({ dock = false }: { dock?: boolean }) {
  const [s, setS] = useState(getState());
  const ref = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    attach(ref.current);
    return subscribe(setS);
  }, []);

  // The opening song «اللي غايب» starts on the first scroll or tap, never on
  // load — browsers block audio until the page has been interacted with. Its
  // file comes from the manifest, so nothing here is a hardcoded URL.
  useEffect(() => {
    if (dock) return;
    let armed = true;
    function off() {
      armed = false;
      EVENTS.forEach((e) => window.removeEventListener(e, start));
    }
    async function start() {
      if (!armed) return;
      off();
      if (getState().track) return;
      try {
        const res = await fetch(AUDIO_MANIFEST_URL, { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as AudioManifest;
        const found = findSong(data, OPENING_SONG_ID);
        if (!found) return;
        play({ ...OPENING_SONG, src: songUrl(found) });
      } catch {
        // No manifest yet: the dock stays idle and honest.
      }
    }
    const EVENTS = ["scroll", "wheel", "pointerdown", "touchstart", "keydown"] as const;
    EVENTS.forEach((e) => window.addEventListener(e, start, { passive: true }));
    return off;
  }, [dock]);


  if (!dock) {
    // Hidden host in the layout: owns the <audio> so a song keeps playing
    // while he moves between pages.
    return <audio ref={ref} preload="none" />;
  }

  const t: Track | null = s.track;
  const off = Boolean(t && s.failed);
  const idle = !t;
  const pct = !off && !idle && s.duration > 0 ? Math.min(1, s.elapsed / s.duration) : 0;
  const R = 52;
  const C = 2 * Math.PI * R;
  const cls = off ? "vp--off" : idle ? "vp--idle" : "vp--on";

  return (
    <div className={`vp ${cls}`} aria-live="polite">
      <div className="vp-disc">
        <svg className="vp-arc" viewBox="0 0 120 120" aria-hidden>
          <circle
            cx="60"
            cy="60"
            r={R}
            fill="none"
            stroke={off ? "var(--sand)" : "rgb(232 211 173 / .22)"}
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeDasharray={off ? "2 6" : undefined}
          />
          {!off && !idle && (
            <circle
              cx="60"
              cy="60"
              r={R}
              fill="none"
              stroke="var(--sun)"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeDasharray={`${C * pct} ${C}`}
            />
          )}
        </svg>
        <div className="vp-plate">
          <div className="vp-label">
            {t?.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={t.cover} alt={t.album} />
            ) : (
              <span />
            )}
          </div>
        </div>
      </div>

      <div className="vp-meta">
        <div className="vp-title">{idle ? "مفيش حاجة شغّالة" : t!.title}</div>
        <div className="vp-sub">
          {off ? "مفيش ملف صوتي" : idle ? "اختار أغنية من الألبوم" : `${t!.album} · ${t!.year}`}
        </div>
      </div>

      {off || idle ? (
        <button className="vp-act" disabled aria-label={off ? "مفيش ملف صوتي" : "مفيش حاجة شغّالة"} />
      ) : (
        <button className="vp-act" onClick={toggle} aria-label={s.playing ? "وقف" : "شغّل"}>
          {s.playing ? (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
              <rect x="2" y="1.5" width="2.6" height="9" rx="1" fill="currentColor" />
              <rect x="7.4" y="1.5" width="2.6" height="9" rx="1" fill="currentColor" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
              <path d="M3 1.6 L10.2 6 L3 10.4Z" fill="currentColor" />
            </svg>
          )}
        </button>
      )}
    </div>
  );
}
