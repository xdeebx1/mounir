"use client";
import { useEffect, useRef, useState } from "react";
import { attach, getState, play, stop, subscribe, toggle, type Track } from "@/lib/player";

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
    // Only the hidden host owns the <audio>; the dock would otherwise attach
    // null and detach the element it is supposed to be driving.
    if (!dock) attach(ref.current);
    return subscribe(setS);
  }, [dock]);

  if (!dock) {
    // Hidden host in the layout: owns the <audio> so a song keeps playing
    // while he moves between pages.
    return <audio ref={ref} preload="none" />;
  }

  const t: Track | null = s.track;
  // Nothing has been chosen yet: no dock at all, rather than a dead bar that
  // says «مفيش حاجة شغّالة» on every page.
  if (!t) return null;
  const off = Boolean(s.failed);
  const blocked = Boolean(s.blocked && !s.failed);
  const idle = false;
  const pct = !off && !idle && s.duration > 0 ? Math.min(1, s.elapsed / s.duration) : 0;
  const R = 52;
  const C = 2 * Math.PI * R;
  const cls = off ? "vp--off" : "vp--on";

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
            {t.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={t.cover} alt={t.album} loading="lazy" decoding="async" />
            ) : (
              <span className="vp-label--none" />
            )}
          </div>
        </div>
      </div>

      <button className="vp-x" onClick={stop} aria-label="اقفل المشغّل" title="اقفل">
        <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden>
          <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>

      <div className="vp-meta">
        <div className="vp-title">{t.title}</div>
        <div className="vp-sub">
          {off
            ? "مفيش ملف صوتي"
            : blocked
              ? "المتصفح منع التشغيل — دوس تشغيل"
              : `${t.album} · ${t.year}`}
        </div>
      </div>

      {off ? (
        <button className="vp-act" disabled aria-label="مفيش ملف صوتي" />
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
